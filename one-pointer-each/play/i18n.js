/*
 * One Pointer Each - translations.
 * _t(key, {var: value}) returns a string; _a(key) returns an array of strings.
 * Language: Settings choice ('auto' | 'en' | 'fr'), 'auto' follows the phone.
 * To add a language: copy the `fr` block, translate, add it to LANGS and to the Settings list.
 */
(function () {
  var D = {
    en: {
      tag: 'Think straight. Point right.',
      classic: 'Classic mode', challenge: 'Challenge mode', timeAttack: 'Time attack', daily: 'Daily puzzle',
      howTo: 'How to play', menu: 'Menu', settings: 'Settings',
      undo: 'Undo', reset: 'Reset', hint: 'Hint', solution: 'Solution', nextLevel: 'Next level', backMenu: 'Back to menu',
      share: 'Share result', review: 'Review board', gotIt: 'Got it', noThanks: 'No thanks', done: 'Done',
      prevLevels: 'Previous levels', nextLevels: 'Next levels', level: 'Level {n}', levels: 'Levels {a}–{b}',
      cell: 'Cell', lockedCell: 'Locked cell',
      sound: 'Sound', vibration: 'Vibration', reminders: 'Daily reminders', language: 'Language', langAuto: 'Automatic',
      privacyAds: 'Privacy & ad choices', deleteData: 'Delete my data',
      ruleC: 'Tap a cell to turn its arrow, hold it to turn it the other way. A cell turns green when exactly one arrow points at it, and the small number counts them. Cells with a padlock are locked. Every level has one solution.',
      ruleT: 'New rule: each cell shows arrows pointing at it / the target. Make every cell match its target. Hold a cell to turn it the other way. Cells with a padlock are locked. Every level has one solution.',
      easy: 'Easy', medium: 'Medium', hard: 'Hard', veryHard: 'Very hard',
      hDaily: 'Daily · {d}', hChallenge: 'Challenge · ', hTime: 'Time · ', newRule: 'New rule',
      leftTime: 'Time {t}', leftTaps: 'Taps {a}/{b}', leftFix: '{n} to fix', allSet: 'All set', taps: '{n} taps',
      solvedNice: 'Solved. Nice work.', solvedStreak: ' Streak {n}. Come back tomorrow.',
      solvedTime: 'Solved in {t}', best: 'Best {t}',
      perfectMin: 'Perfect! The minimum, {n} taps.', solvedTaps: 'Solved in {t} taps. Minimum is {m}.', bestTaps: ' Best: {n}.',
      solShown: 'Solution shown. Reset to solve it yourself.', clockStarts: 'The clock starts on your first tap.',
      outOfTaps: 'Out of taps. Reset to try again.', chalMin: 'Challenge: the minimum is {n} taps.',
      diffLocked: 'Today’s difficulty is locked in.', pickDiff: 'Pick a difficulty. It locks in on your first move.',
      noHint: 'No hint needed here.', free: 'free',
      continueAt: 'Continue · level {n}', startAt1: 'Start at level 1',
      chalSub: 'Fewest taps wins · {x}', timeSub: 'Beat the clock · {x}', contLow: 'continue at level {n}', startLow: 'start at level 1',
      streakLost: 'Streak lost yesterday · tap to save your {n} days', streakN: 'Streak {n}', doneToday: ' · done today', newEveryDay: ' · new puzzle every day',
      rulesTime: '★★★ under {a} · ★★ under {b} · ★ slower', rulesChal: 'Perfect: {p} taps · Limit: {l} taps',
      shareDaily: 'Daily · {d} · {date}', shareChal: 'Challenge · ', shareTime: 'Time attack · ', shareTaps: '{t} taps (minimum {m})',
      copyBelow: 'Copy the text below', copied: 'Copied!',
      perfect: 'Perfect!', wellDone: 'Well done!',
      tipLevel: '{k} puzzle · {n} arrows to figure out', warmUp: 'Warm-up', moderate: 'Moderate', tough: 'Tough', veryTough: 'Very tough',
      solAskT: 'See the solution?', solAskB: 'Watch a short video to reveal the solution. You can still reset and solve it yourself afterwards.', solAskY: 'Show solution ▶',
      hintAskT: 'Need a hint?', hintAskB: 'You’ve used this level’s free hint. Watch a short video to get 3 hints.', hintAskY: 'Get 3 hints ▶',
      saveT: 'Save your streak?', saveAd: 'You missed yesterday’s puzzle. Watch a short video to keep your {n}-day streak.',
      saveFree: 'You missed yesterday’s puzzle. You can save your {n}-day streak once a week.', saveY: 'Save my streak',
      watchAll: 'Watch the whole video to get the reward.',
      notifBlocked: 'Notifications are blocked. Allow them for One Pointer in your phone’s settings.',
      delT: 'Delete all your data?', delB: 'This erases your progress, stars, streak and hints on this device. It can’t be undone.', delY: 'Delete everything',
      popIntroT: 'How to play',
      popIntroB: '<ul><li>Tap a cell to turn its arrow. Hold a cell to turn it the other way (right-click on a computer).</li><li>A cell turns green when exactly one arrow points at it. The small number counts them.</li><li>Padlock cells are locked. Use them as clues.</li><li>Make every cell green. Each level has one solution.</li></ul>',
      popTT: 'New rule',
      popTB: '<ul><li>Each cell now shows two numbers: arrows pointing at it, and the target it needs.</li><li>1/2 means one arrow points here but two are needed.</li><li>Make every cell match its target.</li><li>Hold a cell to turn it the other way.</li></ul>',
      popTmT: 'Time attack',
      popTmB: '<ul><li>Solve each level against the clock. Levels unlock one by one.</li><li>The clock starts on your first tap.</li><li>Faster means more stars. Hints are off.</li><li>Hold a cell to turn it the other way. It can save time.</li></ul>',
      popChT: 'Challenge mode',
      popChB: '<ul><li>Solve each level in as few taps as you can. Levels unlock one by one.</li><li>Your taps are limited and hints are off.</li><li>The minimum counts turning both ways, so hold a cell to turn it backwards when that saves a tap. Match it for a perfect score.</li></ul>',
      TM: ['Solved in {t}. Fast hands, sharp mind.', '{t} on the clock. Can you beat it?', 'Speedy! That took {t}.', '{t}. Quick thinking pays off.'],
      CL: ['You’re getting smarter with every level.', 'Your brain just leveled up.', 'Sharp thinking. You spotted the pattern.', 'That was clean. Nothing slips past you.', 'Your logic muscles are getting stronger.', 'You’re on a roll. Keep it going.', 'Patience and focus paid off.', 'That was a smart move. Then another one.', 'Each puzzle makes you faster. You can feel it.', 'You cracked it. Ready for the next challenge?', 'Your pattern recognition is leveling up.', 'Calm, careful, correct. Great solve.', 'You make it look easy.', 'That’s how a puzzle master thinks.', 'Brilliant. Your focus is paying off.', 'Another one down. You’re building real skill.', 'You just gave your problem-solving brain a workout.', 'Solid reasoning from start to finish.', 'You’re getting sharper by the minute.', 'Look at you, thinking several moves ahead.', 'Smooth solve. The next one is waiting.', 'Every level you solve makes the next one clearer.', 'Genius move. Keep going.', 'Nothing can stop you now.'],
      DL: ['Daily puzzle done. See you tomorrow!', 'Another day, another puzzle cracked.', 'Your daily brain workout is complete.', 'Streak growing. Come back tomorrow for more.', 'That’s today’s puzzle solved. Well played.', 'Nice daily solve. Tomorrow brings a new one.'],
      PF: ['Perfect efficiency. You found the minimum.', 'Not a single wasted tap. Brilliant.', 'Flawless. That is exactly the fewest taps possible.', 'Laser focus. You solved it the shortest way.'],
      OK2: ['Solved in {t} taps. The minimum is {m}. Can you get closer?', 'Nice! {t} taps used. Try again to reach {m}.', '{t} taps down, and {m} is the record to chase.', 'Good solve. Shave it down to {m} taps next time.'],
      nToday: ['Your {n}-day streak is waiting. Today’s puzzle takes two minutes.', 'Don’t break your {n}-day streak! Today’s puzzle is ready.'],
      nDay1Streak: ['Day {m} of your streak starts now. A fresh puzzle is ready.', 'New daily puzzle! Keep your {n}-day streak going.'],
      nDay1: ['Today’s puzzle is ready. Can you solve it?', 'A fresh daily puzzle just dropped.'],
      nDay2Streak: ['Your {n}-day streak is slipping away. One puzzle brings it back.'],
      nDay2: ['Your daily puzzle is waiting for you.'],
      nDay3: ['A quick level takes two minutes. Your brain will thank you.'],
      nDay7: ['It’s been a week. A puzzle a day keeps you sharp.'],
      nDay14: ['Still got it? Prove it with one level.']
    },
    fr: {
      tag: 'Pense droit. Vise juste.',
      classic: 'Mode classique', challenge: 'Mode défi', timeAttack: 'Contre la montre', daily: 'Puzzle du jour',
      howTo: 'Comment jouer', menu: 'Menu', settings: 'Réglages',
      undo: 'Annuler', reset: 'Recommencer', hint: 'Indice', solution: 'Solution', nextLevel: 'Niveau suivant', backMenu: 'Retour au menu',
      share: 'Partager le résultat', review: 'Revoir la grille', gotIt: 'Compris', noThanks: 'Non merci', done: 'OK',
      prevLevels: 'Niveaux précédents', nextLevels: 'Niveaux suivants', level: 'Niveau {n}', levels: 'Niveaux {a}–{b}',
      cell: 'Case', lockedCell: 'Case verrouillée',
      sound: 'Son', vibration: 'Vibration', reminders: 'Rappels quotidiens', language: 'Langue', langAuto: 'Automatique',
      privacyAds: 'Confidentialité et publicité', deleteData: 'Supprimer mes données',
      ruleC: 'Touche une case pour tourner sa flèche, maintiens-la pour tourner dans l’autre sens. Une case devient verte quand exactement une flèche pointe vers elle ; le petit chiffre les compte. Les cases avec un cadenas sont verrouillées. Chaque niveau a une seule solution.',
      ruleT: 'Nouvelle règle : chaque case affiche les flèches qui pointent vers elle / l’objectif. Fais correspondre chaque case à son objectif. Maintiens une case pour tourner dans l’autre sens. Les cases avec un cadenas sont verrouillées. Chaque niveau a une seule solution.',
      easy: 'Facile', medium: 'Moyen', hard: 'Difficile', veryHard: 'Très dur',
      hDaily: 'Jour · {d}', hChallenge: 'Défi · ', hTime: 'Chrono · ', newRule: 'Nouvelle règle',
      leftTime: 'Temps {t}', leftTaps: 'Coups {a}/{b}', leftFix: '{n} à corriger', allSet: 'Tout est bon', taps: '{n} coups',
      solvedNice: 'Résolu. Bien joué.', solvedStreak: ' Série {n}. Reviens demain.',
      solvedTime: 'Résolu en {t}', best: 'Record {t}',
      perfectMin: 'Parfait ! Le minimum : {n} coups.', solvedTaps: 'Résolu en {t} coups. Le minimum est {m}.', bestTaps: ' Record : {n}.',
      solShown: 'Solution affichée. Recommence pour la résoudre toi-même.', clockStarts: 'Le chrono démarre à ton premier coup.',
      outOfTaps: 'Plus de coups. Recommence pour réessayer.', chalMin: 'Défi : le minimum est de {n} coups.',
      diffLocked: 'La difficulté du jour est verrouillée.', pickDiff: 'Choisis une difficulté. Elle se verrouille au premier coup.',
      noHint: 'Pas besoin d’indice ici.', free: 'gratuit',
      continueAt: 'Continuer · niveau {n}', startAt1: 'Commencer au niveau 1',
      chalSub: 'Le moins de coups gagne · {x}', timeSub: 'Bats le chrono · {x}', contLow: 'continuer au niveau {n}', startLow: 'commencer au niveau 1',
      streakLost: 'Série perdue hier · touche pour sauver tes {n} jours', streakN: 'Série {n}', doneToday: ' · fait aujourd’hui', newEveryDay: ' · un nouveau puzzle chaque jour',
      rulesTime: '★★★ sous {a} · ★★ sous {b} · ★ au-delà', rulesChal: 'Parfait : {p} coups · Limite : {l} coups',
      shareDaily: 'Puzzle du jour · {d} · {date}', shareChal: 'Défi · ', shareTime: 'Contre la montre · ', shareTaps: '{t} coups (minimum {m})',
      copyBelow: 'Copie le texte ci-dessous', copied: 'Copié !',
      perfect: 'Parfait !', wellDone: 'Bravo !',
      tipLevel: 'Puzzle {k} · {n} flèches à trouver', warmUp: 'échauffement', moderate: 'moyen', tough: 'corsé', veryTough: 'très corsé',
      solAskT: 'Voir la solution ?', solAskB: 'Regarde une courte vidéo pour voir la solution. Tu pourras ensuite recommencer et la résoudre toi-même.', solAskY: 'Voir la solution ▶',
      hintAskT: 'Besoin d’un indice ?', hintAskB: 'Tu as utilisé l’indice gratuit de ce niveau. Regarde une courte vidéo pour obtenir 3 indices.', hintAskY: 'Obtenir 3 indices ▶',
      saveT: 'Sauver ta série ?', saveAd: 'Tu as manqué le puzzle d’hier. Regarde une courte vidéo pour garder ta série de {n} jours.',
      saveFree: 'Tu as manqué le puzzle d’hier. Tu peux sauver ta série de {n} jours une fois par semaine.', saveY: 'Sauver ma série',
      watchAll: 'Regarde la vidéo en entier pour obtenir la récompense.',
      notifBlocked: 'Les notifications sont bloquées. Autorise-les pour One Pointer dans les réglages du téléphone.',
      delT: 'Supprimer toutes tes données ?', delB: 'Cela efface ta progression, tes étoiles, ta série et tes indices sur cet appareil. C’est irréversible.', delY: 'Tout supprimer',
      popIntroT: 'Comment jouer',
      popIntroB: '<ul><li>Touche une case pour tourner sa flèche. Maintiens une case pour la tourner dans l’autre sens (clic droit sur ordinateur).</li><li>Une case devient verte quand exactement une flèche pointe vers elle. Le petit chiffre les compte.</li><li>Les cases avec un cadenas sont verrouillées. Sers-t’en comme indices.</li><li>Rends toutes les cases vertes. Chaque niveau a une seule solution.</li></ul>',
      popTT: 'Nouvelle règle',
      popTB: '<ul><li>Chaque case affiche maintenant deux nombres : les flèches qui pointent vers elle et l’objectif à atteindre.</li><li>1/2 veut dire qu’une flèche pointe ici mais qu’il en faut deux.</li><li>Fais correspondre chaque case à son objectif.</li><li>Maintiens une case pour la tourner dans l’autre sens.</li></ul>',
      popTmT: 'Contre la montre',
      popTmB: '<ul><li>Résous chaque niveau contre le chrono. Les niveaux se débloquent un par un.</li><li>Le chrono démarre à ton premier coup.</li><li>Plus tu es rapide, plus tu gagnes d’étoiles. Pas d’indices.</li><li>Maintiens une case pour la tourner dans l’autre sens. Ça fait gagner du temps.</li></ul>',
      popChT: 'Mode défi',
      popChB: '<ul><li>Résous chaque niveau en un minimum de coups. Les niveaux se débloquent un par un.</li><li>Tes coups sont limités et il n’y a pas d’indices.</li><li>Le minimum compte les deux sens de rotation : maintiens une case pour la tourner à l’envers quand ça économise un coup. Atteins-le pour un score parfait.</li></ul>',
      TM: ['Résolu en {t}. Mains rapides, esprit vif.', '{t} au chrono. Tu peux faire mieux ?', 'Rapide ! Il t’a fallu {t}.', '{t}. La vivacité paie.'],
      CL: ['Tu deviens plus malin à chaque niveau.', 'Ton cerveau vient de monter de niveau.', 'Bien vu. Tu as repéré la logique.', 'Propre. Rien ne t’échappe.', 'Tes muscles de logique se renforcent.', 'Tu es lancé. Continue comme ça.', 'Patience et concentration ont payé.', 'Un coup malin. Puis un autre.', 'Chaque puzzle te rend plus rapide. Tu le sens.', 'Tu l’as craqué. Prêt pour le prochain défi ?', 'Ton sens de la logique progresse.', 'Calme, précis, juste. Belle résolution.', 'Tu fais paraître ça facile.', 'C’est comme ça que pense un maître du puzzle.', 'Brillant. Ta concentration paie.', 'Encore un de réglé. Tu progresses vraiment.', 'Tu viens d’entraîner ton cerveau.', 'Un raisonnement solide du début à la fin.', 'Tu deviens plus affûté à chaque minute.', 'Regarde-toi, avec plusieurs coups d’avance.', 'Résolu en douceur. Le suivant t’attend.', 'Chaque niveau résolu rend le suivant plus clair.', 'Coup de génie. Continue.', 'Plus rien ne peut t’arrêter.'],
      DL: ['Puzzle du jour terminé. À demain !', 'Un jour de plus, un puzzle de plus.', 'Ton entraînement cérébral du jour est fait.', 'Ta série grandit. Reviens demain.', 'Le puzzle du jour est résolu. Bien joué.', 'Belle résolution. Demain, un nouveau puzzle.'],
      PF: ['Efficacité parfaite. Tu as trouvé le minimum.', 'Pas un seul coup de trop. Brillant.', 'Sans faute. C’est exactement le minimum de coups.', 'Concentration totale. Tu as pris le chemin le plus court.'],
      OK2: ['Résolu en {t} coups. Le minimum est {m}. Tu peux t’en approcher ?', 'Bien ! {t} coups utilisés. Réessaie pour atteindre {m}.', '{t} coups, et {m} est le record à battre.', 'Bien joué. Descends à {m} coups la prochaine fois.'],
      nToday: ['Ta série de {n} jours t’attend. Le puzzle du jour prend deux minutes.', 'Ne casse pas ta série de {n} jours ! Le puzzle du jour est prêt.'],
      nDay1Streak: ['Jour {m} de ta série : un nouveau puzzle est prêt.', 'Nouveau puzzle du jour ! Garde ta série de {n} jours.'],
      nDay1: ['Le puzzle du jour est prêt. Sauras-tu le résoudre ?', 'Un nouveau puzzle du jour vient d’arriver.'],
      nDay2Streak: ['Ta série de {n} jours t’échappe. Un puzzle suffit pour la sauver.'],
      nDay2: ['Ton puzzle du jour t’attend.'],
      nDay3: ['Un niveau rapide prend deux minutes. Ton cerveau te remerciera.'],
      nDay7: ['Ça fait une semaine. Un puzzle par jour garde l’esprit vif.'],
      nDay14: ['Toujours en forme ? Prouve-le avec un niveau.']
    }
  };
  var LANGS = ['en', 'fr'];

  function pickLang() {
    var s = (window.opeSave && opeSave.get('ope-set', {}).lang) || 'auto';
    if (LANGS.indexOf(s) >= 0) return s;
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
    var two = nav.slice(0, 2).toLowerCase();
    return LANGS.indexOf(two) >= 0 ? two : 'en';
  }
  var lang = pickLang(), dict = D[lang];
  document.documentElement.lang = lang;

  window._t = function (k, v) {
    var s = dict[k] != null ? dict[k] : D.en[k];
    if (s == null) return k;
    if (v) for (var x in v) s = s.split('{' + x + '}').join(v[x]);
    return s;
  };
  window._a = function (k) { return dict[k] || D.en[k] || []; };
  window.opeLang = lang;

  /* Static HTML: data-i18n="key" sets text, data-i18n-aria="key" sets aria-label. */
  window.opeApplyI18n = function (root) {
    (root || document).querySelectorAll('[data-i18n]').forEach(function (e) { e.textContent = _t(e.getAttribute('data-i18n')); });
    (root || document).querySelectorAll('[data-i18n-aria]').forEach(function (e) { e.setAttribute('aria-label', _t(e.getAttribute('data-i18n-aria'))); });
  };
})();
