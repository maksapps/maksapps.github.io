/*
 * One Pointer Each - reminder notifications (@capacitor/local-notifications).
 *
 * Schedule (rebuilt every time the app goes to the background):
 *  - Today: only if the player has a streak and hasn't done today's daily puzzle.
 *  - Days 1, 2, 3 away: one notification a day, at the player's usual play time.
 *  - Then day 7 and day 14 only, then silence.
 * Rules:
 *  - Never more than one notification per day.
 *  - Only between 09:00 and 21:30, never within 4 hours of the last session.
 *  - Permission is asked once, after the player has enjoyed the game
 *    (first daily puzzle or third level), never on first launch.
 *  - Off switch in Settings ('remind').
 */
(function () {
  var cap = window.Capacitor;
  var native = !!(cap && cap.isNativePlatform && cap.isNativePlatform());
  var LN = native && cap.Plugins && cap.Plugins.LocalNotifications;
  var App = native && cap.Plugins && cap.Plugins.App;
  var IDS = [101, 102, 103, 104, 105, 106];
  var EARLIEST = 9 * 60, LATEST = 21 * 60 + 30, MIN_GAP_MS = 4 * 3600 * 1000, DEFAULT_MIN = 19 * 60;
  var TITLE = 'One Pointer Each';

  // Messages come from i18n.js (follows the game language).
  var MSG = {
    today: 'nToday', day1streak: 'nDay1Streak', day1: 'nDay1', day2streak: 'nDay2Streak',
    day2: 'nDay2', day3: 'nDay3', day7: 'nDay7', day14: 'nDay14'
  };

  function pick(k) { var a = _a(k); return a[Math.floor(Math.random() * a.length)]; }
  function fill(s, n) { return s.replace('{n}', n).replace('{m}', n + 1); }

  /* ---- Learn the player's usual play time (minutes after midnight) ---- */
  function rem() { return opeSave.get('ope-rem', { mins: [] }); }
  function recordSession() {
    var r = rem(), d = new Date(), m = d.getHours() * 60 + d.getMinutes();
    var last = r.mins[r.mins.length - 1];
    if (last == null || Math.abs(last - m) > 30 || Date.now() - (r.at || 0) > 3600 * 1000) {
      r.mins.push(m); if (r.mins.length > 12) r.mins.shift();
    }
    r.at = Date.now();
    opeSave.set('ope-rem', r);
  }
  function usualMinute() {
    var a = rem().mins.slice().sort(function (x, y) { return x - y; });
    var m = a.length ? a[Math.floor(a.length / 2)] : DEFAULT_MIN;   // median
    return Math.min(LATEST, Math.max(EARLIEST, m));
  }
  function atDay(days, minute) {
    var d = new Date(); d.setDate(d.getDate() + days);
    d.setHours(Math.floor(minute / 60), minute % 60, 0, 0); return d;
  }
  /* Usual time on that day, pushed at least 4h after now and kept inside the allowed window. */
  function slot(days) {
    var t = atDay(days, usualMinute()), earliest = new Date(Date.now() + MIN_GAP_MS);
    if (t < earliest) t = earliest;
    var dayStart = atDay(days, EARLIEST), dayEnd = atDay(days, LATEST);
    if (t < dayStart) t = dayStart;
    return t <= dayEnd ? t : null;
  }

  function granted() {
    return LN.checkPermissions().then(function (p) { return p.display === 'granted'; }, function () { return false; });
  }
  function cancelAll() {
    return LN.cancel({ notifications: IDS.map(function (i) { return { id: i }; }) }).catch(function () {});
  }

  function schedule() {
    if (!LN) return Promise.resolve();
    return cancelAll().then(function () {
      if (!opeFx.get('remind')) return;
      return granted().then(function (ok) {
        if (!ok) return;
        var g = window.opeGameState ? opeGameState() : { streak: 0, doneToday: false };
        var n = g.streak, list = [];
        function add(id, days, body) {
          var t = slot(days);
          // Inexact timing is fine. Without isExactNotification:false the plugin asks for the
          // exact-alarm permission and opens the phone's "Alarms & reminders" settings page.
          if (t) list.push({ id: id, title: TITLE, body: body, schedule: { at: t }, isExactNotification: false });
        }
        if (n > 0 && !g.doneToday) add(101, 0, fill(pick(MSG.today), n));
        add(102, 1, n > 0 && g.doneToday ? fill(pick(MSG.day1streak), n) : pick(MSG.day1));
        add(103, 2, n > 0 ? fill(pick(MSG.day2streak), n) : pick(MSG.day2));
        add(104, 3, pick(MSG.day3));
        add(105, 7, pick(MSG.day7));
        add(106, 14, pick(MSG.day14));
        if (list.length) return LN.schedule({ notifications: list });
      });
    }).catch(function () {});
  }

  window.opeRemind = {
    /* Ask for permission once, at a good moment. */
    askOnce: function () {
      if (!LN || !opeFx.get('remind')) return;
      var s = opeSave.get('ope-seen', {});
      if (s.remindAsked) return;
      s.remindAsked = 1; opeSave.set('ope-seen', s);
      LN.requestPermissions().then(schedule, function () {});
    },
    /* Turn reminders on from Settings: may prompt for permission. Resolves true if allowed. */
    enable: function () {
      if (!LN) return Promise.resolve(true);
      return LN.requestPermissions().then(function (p) { schedule(); return p.display === 'granted'; }, function () { return false; });
    },
    schedule: schedule
  };

  recordSession();
  if (App) {
    App.addListener('pause', schedule);
    App.addListener('resume', recordSession);
  }
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) schedule(); else recordSession();
  });
  setTimeout(schedule, 3000);
})();
