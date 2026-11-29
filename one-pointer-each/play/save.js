/*
 * One Pointer Each - save layer.
 *
 * All game persistence goes through opeSave.get / opeSave.set.
 * - localStorage is a fast synchronous cache (the game reads it at startup).
 * - On native (Capacitor), every write is mirrored to @capacitor/preferences,
 *   which iOS/Android never purge. On launch, if the WebView cache was wiped,
 *   data is restored from Preferences and the page reloads once.
 * - SCHEMA_VERSION + migrate() let future versions upgrade old saves.
 * - A random player id is created on first launch; v1 anonymous accounts
 *   (Supabase) will link to it.
 */
(function () {
  var SCHEMA_VERSION = 1;
  var SCHEMA_KEY = 'ope-schema';
  var PID_KEY = 'ope-pid';
  var KEYS = ['ope-done', 'ope-stars', 'ope-daily', 'ope-best', 'ope-seen', 'ope-bt', 'ope-eco', 'ope-ads', 'ope-set', 'ope-rem'];
  var ALL = KEYS.concat([SCHEMA_KEY, PID_KEY]);

  var cap = window.Capacitor;
  var prefs = cap && cap.isNativePlatform && cap.isNativePlatform() && cap.Plugins && cap.Plugins.Preferences;

  function rawGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function rawSet(k, s) {
    try { localStorage.setItem(k, s); } catch (e) {}
    if (prefs) prefs.set({ key: k, value: s }).catch(function () {});
  }

  function uuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      var r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16);
    });
  }

  // Upgrade saves from older schema versions. Add a case per future bump.
  function migrate(from) {
    // from 0 (pre-app web version, same keys) -> 1: nothing to transform.
    rawSet(SCHEMA_KEY, String(SCHEMA_VERSION));
  }

  var v = parseInt(rawGet(SCHEMA_KEY), 10) || 0;
  if (v < SCHEMA_VERSION) migrate(v);
  if (!rawGet(PID_KEY)) rawSet(PID_KEY, uuid());

  window.opeSave = {
    get: function (k, def) { try { return JSON.parse(rawGet(k)) || def; } catch (e) { return def; } },
    set: function (k, val) { rawSet(k, JSON.stringify(val)); },
    playerId: function () { return rawGet(PID_KEY); },
    /* Erase everything this app stored on the device ("Delete my data"). */
    wipe: function () {
      ALL.forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} });
      try { sessionStorage.clear(); } catch (e) {}
      if (!prefs) return Promise.resolve();
      return Promise.all(ALL.map(function (k) { return prefs.remove({ key: k }).catch(function () {}); }));
    },
    keys: KEYS
  };

  // Native: reconcile localStorage <-> Preferences.
  if (prefs) {
    Promise.all(ALL.map(function (k) {
      return prefs.get({ key: k }).then(function (r) { return [k, r && r.value]; });
    })).then(function (pairs) {
      var restored = false;
      pairs.forEach(function (p) {
        var k = p[0], stored = p[1], local = rawGet(k);
        if (k === PID_KEY && stored != null && local !== stored) {
          // A fresh id may have been generated before the restore: keep the original.
          try { localStorage.setItem(k, stored); } catch (e) {}
        } else if (local == null && stored != null) { // WebView wiped: restore
          try { localStorage.setItem(k, stored); restored = true; } catch (e) {}
        } else if (local != null && stored == null) { // first run of app build: back up
          prefs.set({ key: k, value: local }).catch(function () {});
        }
      });
      var gameData = pairs.some(function (p) { return KEYS.indexOf(p[0]) >= 0 && p[1] != null; });
      if (restored && gameData && !sessionStorage.getItem('ope-restored')) {
        sessionStorage.setItem('ope-restored', '1');
        location.reload();
      }
    }).catch(function () {});
  }
})();
