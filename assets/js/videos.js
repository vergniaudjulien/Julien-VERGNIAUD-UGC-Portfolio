/*
 * Liste des vidéos du portfolio.
 * Pour ajouter une vidéo : mets <id>.prev.mp4 (extrait muet de ~8 s),
 * <id>.full.mp4 (vidéo complète avec le son) dans assets/videos/
 * et <id>.jpg (image d'aperçu) dans assets/posters/, puis ajoute une ligne ici.
 *
 * hook  : la vraie phrase d'accroche de la vidéo (affichée entre « »).
 * angle : à utiliser à la place de hook quand on n'a pas la phrase exacte.
 * top   : true = la vidéo apparaît dans la sélection de la page d'accueil.
 * stat  : un vrai résultat à afficher sur la carte (laisser vide sinon).
 * L'ordre de cette liste est l'ordre d'affichage.
 */
window.VIDEOS = [
  { id: 'maafsante', brand: 'MAAF',        niche: 'Assurance & Santé', format: 'Face caméra', top: true, hook: 'Santé mentale : 4 signes qu\u2019on confond tous avec de la fatigue' },
  { id: 'emma',      brand: 'Emma',        niche: 'Formation',         format: 'Tier list',   top: true, hook: 'Tier list : apprendre l\u2019anglais', stat: '+600K vues en ads' },
  { id: 'uranus',    brand: 'Uranus',      niche: 'Tech & Apps',       format: 'Review produit', top: true, hook: 'Je voulais vous donner mon avis sur le Pocket', stat: '+200K vues · +7 % d\u2019engagement' },
  { id: 'orange',    brand: 'Orange',      niche: 'Sport & Gaming',    format: 'Face caméra', top: true, hook: 'Tu payes 50 € pour ta box et t\u2019as même pas la Ligue 1' },
  { id: 'deezer',    brand: 'Deezer',      niche: 'Tech & Apps',       format: 'Trend',       top: true, hook: 'POV : tu gères le son à la soirée…', stat: 'Meilleure créa de la campagne' },
  { id: 'appyglass', brand: 'Appy Glass',  niche: 'Auto & Mobilité',   format: 'Tourné en voiture', top: true, hook: 'Quand tu vois 300 € offerts pour un pare-brise' },
  { id: 'hz54',      brand: '54HZ',        niche: 'Mode',              format: 'Unboxing',    top: true, hook: 'J\u2019ai enfin reçu mon colis 54HZ !', stat: '+20K vues organiques · Meilleure créa' },
  { id: 'coucou',    brand: 'Coucou',      niche: 'Tech & Apps',       format: 'Explication concept', top: true, hook: 'L\u2019application de rencontre pour les Lyonnais !' },

  { id: 'maaf',      brand: 'MAAF',        niche: 'Assurance & Santé', format: 'Face caméra', hook: 'Comment la vie sonne quand je viens d\u2019emménager…' },
  { id: 'mae',       brand: 'MAE',         niche: 'Assurance & Santé', format: 'Face caméra', hook: 'Je viens de prendre mon premier appartement' },
  { id: 'appyglass2',brand: 'Appy Glass',  niche: 'Auto & Mobilité',   format: 'Face caméra', hook: 'Pare-brise fissuré, assurance…' },
  { id: 'ulys',      brand: 'Ulys',        niche: 'Auto & Mobilité',   format: 'Micro-trottoir', hook: 'Conducteur ou passager ?' },
  { id: 'ulys2',     brand: 'Ulys',        niche: 'Auto & Mobilité',   format: 'Micro-trottoir', hook: 'Tu préfères faire 30 minutes de queue au péage ?' },
  { id: 'sumeria',   brand: 'Sumeria',     niche: 'Banque & Finance',  format: 'Face caméra', hook: 'Être étudiant et avoir la carte Sumeria m\u2019a permis…' },
  { id: 'sumeria2',  brand: 'Sumeria',     niche: 'Banque & Finance',  format: 'Face caméra', angle: 'Deuxième version du script, autre mise en scène' },
  { id: 'emma2',     brand: 'Emma',        niche: 'Formation',         format: 'Réponse à un commentaire', hook: 'Ouais mais apprendre l\u2019anglais, ça coûte une blinde' },
  { id: 'emma3',     brand: 'Emma',        niche: 'Formation',         format: 'POV',         hook: 'POV : t\u2019as utilisé l\u2019app Emma pour ton entretien en anglais' },
  { id: 'deezer2',   brand: 'Deezer',      niche: 'Tech & Apps',       format: 'Trend',       hook: 'T\u2019arrives à la soirée, c\u2019est toi le DJ…' },
  { id: 'beventup',  brand: 'Beventup',    niche: 'Tech & Apps',       format: 'Face caméra', angle: 'Présentation de l\u2019app, tournée en extérieur' },
  { id: 'youdji',    brand: 'Youdji',      niche: 'B2B & Emploi',      format: 'Face caméra B2B', hook: 'Vous ne voyez pas les clients que vous perdez.' },
  { id: 'yollty',    brand: 'Yollty',      niche: 'B2B & Emploi',      format: 'Face caméra B2B', hook: 'Astuce pour fidéliser ses clients en 5 minutes' },
  { id: 'yollty2',   brand: 'Yollty',      niche: 'B2B & Emploi',      format: 'Face caméra B2B', hook: 'Imaginez-vous ouvrez Google et vous voyez ça ?' },
  { id: 'fastt',     brand: 'FASTT',       niche: 'B2B & Emploi',      format: 'Face caméra', hook: 'Écoute ça si tu fais de l\u2019intérim !' },
  { id: 'livik',     brand: 'Livik',       niche: 'Mode',              format: 'Face caméra', angle: 'Mise en situation produit, en intérieur' },
  { id: 'livik2',    brand: 'Livik',       niche: 'Mode',              format: 'Try-on',      angle: 'Essayage et présentation de la tenue' },
  { id: 'livik3',    brand: 'Livik',       niche: 'Mode',              format: 'Try-on',      angle: 'Essayage, version tenue claire' },
  { id: 'atlas',     brand: 'Atlas for Men', niche: 'Mode',            format: 'GRWM',        hook: 'GRWM pour un week-end champêtre' },
  { id: 'orange2',   brand: 'Orange',      niche: 'Sport & Gaming',    format: 'Face caméra', hook: 'Payer 50 balles pour ma box et rater des matchs' },
  { id: 'gigamic',   brand: 'Gigamic',     niche: 'Sport & Gaming',    format: 'Face caméra', hook: 'Si tu cherches des jeux funs et des grosses promos…' },
  { id: 'ramassage', brand: 'Nettoyons le Sud', niche: 'Lifestyle & Engagement', format: 'Concept décalé', hook: 'Il y en a marre des déchets dans le Sud…' },
  { id: 'famille',   brand: 'Vidéo en famille', niche: 'Lifestyle & Engagement', format: 'Duo mère-fils', hook: 'Tourner en duo avec ma mère ? C\u2019est possible.' }
];

/* Les secteurs, dans l'ordre des onglets. */
window.NICHES = [
  { label: 'Toutes',                 intro: 'Face caméra, trends, micro-trottoirs, tier lists, GRWM : tout ce que je tourne pour les marques.' },
  { label: 'Assurance & Santé',      intro: 'Des sujets sérieux expliqués simplement, avec un ton qui rassure : assurance habitation, santé mentale, logement.' },
  { label: 'Tech & Apps',            intro: 'Apps et produits tech montrés en situation : on comprend le concept et on a envie de télécharger.' },
  { label: 'Formation',              intro: 'Formations et apps d\u2019apprentissage présentées de façon ludique : tier list, POV, réponse à un commentaire.' },
  { label: 'Auto & Mobilité',        intro: 'Tournages en voiture et micro-trottoirs : péage, pare-brise, covoiturage.' },
  { label: 'Mode',                   intro: 'Tenues et accessoires portés au quotidien : unboxing, try-on, GRWM.' },
  { label: 'B2B & Emploi',           intro: 'Du B2B qui reste humain : outils pour commerçants, avis Google, intérim.' },
  { label: 'Banque & Finance',       intro: 'Banque et carte étudiante, expliquées avec les mots des jeunes actifs.' },
  { label: 'Sport & Gaming',         intro: 'Foot, box TV et jeux de société : des vidéos qui parlent aux passionnés.' },
  { label: 'Lifestyle & Engagement', intro: 'Concepts décalés, causes locales et tournages en famille.' }
];
