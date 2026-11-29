/*
 * One Pointer Each - sound effects, vibration and player settings.
 * Sounds are synthesized with Web Audio (no audio files to ship).
 * Settings live in 'ope-set': { sound, haptics, remind }.
 */
(function () {
  var DEF = { sound: true, haptics: true, remind: true };
  var set = Object.assign({}, DEF, opeSave.get('ope-set', {}));
  var cap = window.Capacitor;
  var native = !!(cap && cap.isNativePlatform && cap.isNativePlatform());
  var Haptics = native && cap.Plugins && cap.Plugins.Haptics;
  var ac = null;

  function ctx() {
    if (!ac) {
      var A = window.AudioContext || window.webkitAudioContext;
      if (!A) return null;
      ac = new A();
    }
    if (ac.state === 'suspended') ac.resume();
    return ac;
  }

  // One short tone: frequency glide f0 -> f1, starting `at` seconds from now.
  function tone(f0, f1, dur, vol, type, at) {
    var a = ctx(); if (!a) return;
    var t = a.currentTime + (at || 0), o = a.createOscillator(), g = a.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(a.destination);
    o.start(t); o.stop(t + dur + 0.02);
  }

  var SOUNDS = {
    tap:  function () { tone(620, 420, 0.06, 0.07, 'triangle'); },
    back: function () { tone(420, 300, 0.06, 0.06, 'triangle'); },
    lock: function () { tone(170, 120, 0.09, 0.08, 'square'); },
    hint: function () { tone(880, 880, 0.12, 0.06); tone(1320, 1320, 0.16, 0.06, 'sine', 0.09); },
    coin: function () { tone(988, 988, 0.08, 0.07); tone(1568, 1568, 0.2, 0.07, 'sine', 0.07); },
    win:  function () {
      [523, 659, 784, 1047].forEach(function (f, i) {
        tone(f, f, 0.22, 0.09, 'sine', i * 0.09);
        tone(f * 2, f * 2, 0.12, 0.02, 'triangle', i * 0.09);
      });
    }
  };
  // Vibration lengths in ms. Uses the vibration motor directly, so it works even when
  // the phone's system 'touch vibration' setting is off (common on Xiaomi).
  var BUZZ = { tap: [12], back: [12], lock: [35], hint: [20], coin: [25], win: [30, 90, 45] };

  function buzz(k) {
    var s = BUZZ[k]; if (!s) return;
    if (Haptics) {
      // s = [on, off, on, ...]
      var t = 0;
      s.forEach(function (ms, i) {
        if (i % 2 === 0) setTimeout(function () { Haptics.vibrate({ duration: ms }).catch(function () {}); }, t);
        t += ms;
      });
    } else if (navigator.vibrate) {
      navigator.vibrate(s);
    }
  }

  window.opeFx = {
    play: function (k) {
      try { if (set.sound && SOUNDS[k]) SOUNDS[k](); } catch (e) {}
      try { if (set.haptics) buzz(k); } catch (e) {}
    },
    get: function (k) { return set[k]; },
    set: function (k, v) {
      set[k] = v; opeSave.set('ope-set', set);
      if (k === 'sound' && window.opeAds) window.opeAds.muted(!v);
    },
    all: function () { return set; }
  };
})();
