/*
 * One Pointer Each - ads (AdMob via @capacitor-community/admob).
 *
 * Launch policy (see docs/PROJECT_LOG.md):
 *  - Rewarded ads only where the player asks for something (hints, solution, streak saver).
 *  - One gentle interstitial: at most every 5 completed levels AND 5 minutes,
 *    never in the first session, never before 10 completed levels.
 *  - In a browser there are no ads: rewards are granted directly.
 *
 * Before release: set TESTING = false and fill in the real ad unit IDs.
 */
(function () {
  // Master switch. false = no ads at all: no SDK start, no consent form,
  // hints and solutions are free. (v1.0 launches without ads; see docs/PROJECT_LOG.md.)
  // To turn ads on: set true, `npm install @capacitor-community/admob@^8.5.0`, `npx cap sync`,
  // switch the Play Console to trader + "Contains ads", update Data safety and the privacy policy.
  var ADS_ENABLED = false;

  // true = Google test ads (keep for development, never tap real ads on your own phone).
  // Set to false only for the release build uploaded to the stores.
  var TESTING = true;
  var IDS = {
    // AdMob app "One Pointer Each" (Android): ca-app-pub-7734913488575413~2783837085
    android: { reward: 'ca-app-pub-7734913488575413/9483162716', inter: 'ca-app-pub-7734913488575413/5109124230' },
    // iOS: Google's test ad units until the iOS app is created in AdMob.
    ios:     { reward: 'ca-app-pub-3940256099942544/1712485313', inter: 'ca-app-pub-3940256099942544/4411468910' }
  };
  var INTER_EVERY_LEVELS = 5, INTER_MIN_GAP_MS = 5 * 60 * 1000, INTER_MIN_LEVELS = 10, INTER_MIN_SESSIONS = 2;

  var cap = window.Capacitor;
  var native = !!(cap && cap.isNativePlatform && cap.isNativePlatform());
  var AdMob = ADS_ENABLED && native && cap.Plugins && cap.Plugins.AdMob;
  var plat = cap && cap.getPlatform ? cap.getPlatform() : 'web';
  var id = IDS[plat] || IDS.android;

  var st = Object.assign({ sessions: 0, levels: 0, since: 0, last: 0 }, opeSave.get('ope-ads', {}));
  st.sessions++; save();
  function save() { opeSave.set('ope-ads', st); }

  var canAds = false, privacyRequired = false, busy = false;
  var loaded = { reward: false, inter: false }, loading = { reward: null, inter: null };

  function prepare(kind) {
    if (!AdMob || !canAds) return Promise.resolve(false);
    if (loaded[kind]) return Promise.resolve(true);
    if (loading[kind]) return loading[kind];
    var opts = { adId: id[kind], isTesting: TESTING };
    var p = (kind === 'reward' ? AdMob.prepareRewardVideoAd(opts) : AdMob.prepareInterstitial(opts));
    loading[kind] = p.then(function () { loaded[kind] = true; return true; },
                           function () { return false; })
      .then(function (ok) { loading[kind] = null; return ok; });
    return loading[kind];
  }

  function init() {
    if (!AdMob) return;
    AdMob.requestConsentInfo()
      .then(function (info) {
        if (info.status === 'REQUIRED' && info.isConsentFormAvailable) return AdMob.showConsentForm();
        return info;
      })
      .then(function (info) {
        canAds = !!(info && info.canRequestAds);
        privacyRequired = !!(info && info.privacyOptionsRequirementStatus === 'REQUIRED');
        if (plat === 'ios') return AdMob.requestTrackingAuthorization().catch(function () {});
      })
      .catch(function () { canAds = true; }) // consent service unreachable: non-EEA default
      .then(function () { return AdMob.initialize({ initializeForTesting: TESTING }); })
      .then(function () {
        if (window.opeFx && !opeFx.get('sound')) AdMob.setApplicationMuted({ muted: true }).catch(function () {});
        prepare('reward'); prepare('inter');
      })
      .catch(function () {});
  }

  window.opeAds = {
    enabled: function () { return !!ADS_ENABLED; },
    /* Shows a rewarded ad. Resolves true if the reward should be given:
       the ad was watched, or no ad could be loaded (don't punish the player).
       Resolves false if the player closed the ad early. */
    reward: function () {
      if (!AdMob || !canAds) return Promise.resolve(true);
      if (busy) return Promise.resolve(false);
      busy = true;
      return prepare('reward').then(function (ok) {
        if (!ok) return true;
        loaded.reward = false;
        return AdMob.showRewardVideoAd().then(function () { return true; },
          function (e) { return !(e && /CANCELLED/.test(e.code || e.message || '')); });
      }).then(function (r) { busy = false; prepare('reward'); return r; });
    },

    /* Call when a level (or the daily) is completed. */
    levelDone: function () { st.levels++; st.since++; save(); },

    /* Shows an interstitial if the pacing rules allow it. Always resolves. */
    maybeInterstitial: function () {
      var now = Date.now();
      if (!AdMob || !canAds || busy || !loaded.inter) return Promise.resolve();
      if (st.sessions < INTER_MIN_SESSIONS || st.levels < INTER_MIN_LEVELS) return Promise.resolve();
      if (st.since < INTER_EVERY_LEVELS || now - st.last < INTER_MIN_GAP_MS) return Promise.resolve();
      busy = true; loaded.inter = false;
      return AdMob.showInterstitial().then(function () {
        st.since = 0; st.last = Date.now(); save();
      }, function () {}).then(function () { busy = false; prepare('inter'); });
    },

    privacyRequired: function () { return privacyRequired; },
    showPrivacyOptions: function () { return AdMob ? AdMob.showPrivacyOptionsForm().catch(function () {}) : Promise.resolve(); },
    muted: function (m) { if (AdMob) AdMob.setApplicationMuted({ muted: !!m }).catch(function () {}); }
  };

  init();
})();
