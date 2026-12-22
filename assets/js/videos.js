/*
 * Liste des vidéos du portfolio.
 * Pour ajouter une vidéo : mets <id>.prev.mp4 (extrait muet de ~8 s),
 * <id>.full.mp4 (vidéo complète avec le son) dans assets/videos/
 * et <id>.jpg (image d'aperçu) dans assets/posters/, puis ajoute une ligne ici.
 *
 * hook  : la vraie phrase d'accroche de la vidéo (affichée entre « »).
 * angle : à utiliser à la place de hook quand on n'a pas la phrase exacte.
 * stat  : un vrai résultat à afficher sur la carte (laisser vide sinon).
 * L'ordre de cette liste est l'ordre d'affichage (on alterne les décors).
 * La sélection de l'accueil est dans window.FEATURED, plus bas.
 */
window.VIDEOS = [
  { id: 'yollty',    brand: 'Yollty',      niche: 'B2B & Emploi',      format: 'Face caméra B2B', hook: 'Astuce pour fidéliser ses clients en 5 minutes' },
  { id: 'youdji',    brand: 'Youdji',      niche: 'B2B & Emploi',      format: 'Face caméra B2B', hook: 'Vous ne voyez pas les clients que vous perdez.' },
  { id: 'fastt',     brand: 'FASTT',       niche: 'B2B & Emploi',      format: 'Face caméra', hook: 'Écoute ça si tu fais de l\u2019intérim !' },
  { id: 'ulys',      brand: 'Ulys',        niche: 'Micro-trottoir',    format: 'Interview de passants', hook: 'Conducteur ou passager ?' },
  { id: 'ulys2',     brand: 'Ulys',        niche: 'Micro-trottoir',    format: 'Question « tu préfères »', hook: 'Devoir chanter pour que la voiture avance' },
  { id: 'appyglass', brand: 'Appy Glass',  niche: 'Auto & Mobilité',   format: 'Tourné en voiture', hook: 'Quand tu vois 300 € offerts pour un pare-brise' },
  { id: 'appyglass2',brand: 'Appy Glass',  niche: 'Auto & Mobilité',   format: 'Face caméra', hook: 'Pare-brise fissuré, assurance…' },
  { id: 'orange',    brand: 'Orange',      niche: 'Sport & Gaming',    format: 'Face caméra', hook: 'Tu payes 50 € pour ta box et t\u2019as même pas la Ligue 1' },
  { id: 'orange2',   brand: 'Orange',      niche: 'Sport & Gaming',    format: 'Face caméra', hook: 'Payer 50 balles pour ma box et rater des matchs' },
  { id: 'gigamic',   brand: 'Gigamic',     niche: 'Sport & Gaming',    format: 'Face caméra', hook: 'Si tu cherches des jeux funs et des grosses promos…' },
  { id: 'ramassage', brand: 'Nettoyons le Sud', niche: 'Lifestyle & Engagement', format: 'Concept décalé', hook: 'Il y en a marre des déchets dans le Sud…' },
  { id: 'famille',   brand: 'Vidéo en famille', niche: 'Lifestyle & Engagement', format: 'Duo mère-fils', hook: 'Tourner en duo avec ma mère ? C\u2019est possible.' },
  { id: 'maaf',      brand: 'MAAF',        niche: 'Assurance & Santé', format: 'Face caméra', hook: 'Comment la vie sonne quand je viens d\u2019emménager…' },
  { id: 'maafsante', brand: 'MAAF',        niche: 'Assurance & Santé', format: 'Face caméra', hook: 'Santé mentale : 4 signes qu\u2019on confond tous avec de la fatigue' },
  { id: 'mae',       brand: 'MAE',         niche: 'Assurance & Santé', format: 'Face caméra', hook: 'Je viens de prendre mon premier appartement' },
  { id: 'hz54',      brand: '54HZ',        niche: 'Mode',              format: 'Unboxing',    hook: 'J\u2019ai enfin reçu mon colis 54HZ !', stat: '+20K vues organiques · Meilleure créa' },
  { id: 'atlas',     brand: 'Atlas for Men', niche: 'Mode',            format: 'GRWM',        hook: 'GRWM pour un week-end champêtre' },
  { id: 'livik',     brand: 'Livik',       niche: 'Mode',              format: 'Face caméra', angle: 'Mise en situation produit, en intérieur' },
  { id: 'livik2',    brand: 'Livik',       niche: 'Mode',              format: 'Face caméra', angle: 'Présentation de la tenue face caméra' },
  { id: 'livik3',    brand: 'Livik',       niche: 'Mode',              format: 'Face caméra', angle: 'Présentation face caméra, version tenue claire' },
  { id: 'formation1', brand: 'Formation',   niche: 'Formation',         format: 'Témoignage face caméra', angle: 'Témoignage face caméra pour une formation' },
  { id: 'formation2', brand: 'Formation',   niche: 'Formation',         format: 'Témoignage face caméra', angle: 'Témoignage face caméra, format court' },
  { id: 'beventup',  brand: 'Beventup',    niche: 'Tech & Apps',       format: 'Face caméra', angle: 'Présentation de l\u2019app, tournée en extérieur' },
  { id: 'coucou',    brand: 'Coucou',      niche: 'Tech & Apps',       format: 'Explication concept', hook: 'L\u2019application de rencontre pour les Lyonnais !' },
  { id: 'uranus',    brand: 'Uranus',      niche: 'Tech & Apps',       format: 'Review produit', hook: 'Je voulais vous donner mon avis sur le Pocket', stat: '+200K vues · +7 % d\u2019engagement' },
  { id: 'emma',      brand: 'Emma',        niche: 'Tech & Apps',       format: 'Tier list',   hook: 'Tier list : apprendre l\u2019anglais', stat: '+600K vues en ads' },
  { id: 'deezer',    brand: 'Deezer',      niche: 'Tech & Apps',       format: 'Trend',       hook: 'POV : tu gères le son à la soirée…', stat: 'Meilleure créa de la campagne' },
  { id: 'emma2',     brand: 'Emma',        niche: 'Tech & Apps',       format: 'Réponse à un commentaire', hook: 'Ouais mais apprendre l\u2019anglais, ça coûte une blinde' },
  { id: 'deezer2',   brand: 'Deezer',      niche: 'Tech & Apps',       format: 'Trend',       hook: 'T\u2019arrives à la soirée, c\u2019est toi le DJ…' },
  { id: 'emma3',     brand: 'Emma',        niche: 'Tech & Apps',       format: 'POV',         hook: 'POV : t\u2019as utilisé l\u2019app Emma pour ton entretien en anglais' },
  { id: 'sumeria',   brand: 'Sumeria',     niche: 'Banque & Finance',  format: 'Face caméra', hook: 'Être étudiant et avoir la carte Sumeria m\u2019a permis…' },
  { id: 'sumeria2',  brand: 'Sumeria',     niche: 'Banque & Finance',  format: 'Face caméra', angle: 'Deuxième version du script, autre mise en scène' }
];

/* Sélection de la page d'accueil (dans cet ordre) : décors variés. */
window.FEATURED = ['orange', 'maaf', 'ramassage', 'yollty', 'ulys', 'emma', 'appyglass', 'hz54'];

/* Les secteurs, dans l'ordre des onglets. */
window.NICHES = [
  { label: 'Toutes',                 intro: 'Toutes mes vidéos, classées par secteur. Cliquez sur une vidéo pour la regarder avec le son.' },
  { label: 'Assurance & Santé',      intro: 'Assurance habitation, santé mentale, logement : des sujets sérieux, expliqués simplement et sur un ton qui rassure.' },
  { label: 'B2B & Emploi',           intro: 'Outils pour commerçants, avis Google, intérim : du B2B qui garde un ton humain et concret.' },
  { label: 'Micro-trottoir',         intro: 'Micro en main, je pars dans la rue recueillir les vraies réactions des passants.' },
  { label: 'Auto & Mobilité',        intro: 'Des vidéos tournées en voiture, en situation réelle : pare-brise, assurance auto, conduite.' },
  { label: 'Sport & Gaming',         intro: 'Football, box TV, jeux de société : des vidéos qui parlent directement aux passionnés.' },
  { label: 'Lifestyle & Engagement', intro: 'Concepts originaux, causes locales et tournages en famille.' },
  { label: 'Mode',                   intro: 'Vêtements et accessoires présentés au quotidien : unboxing, face caméra, GRWM.' },
  { label: 'Formation',              intro: 'Témoignages face caméra pour des organismes de formation : sincères et crédibles.' },
  { label: 'Tech & Apps',            intro: 'Applications et produits tech montrés en situation : tier list, POV, réponse à un commentaire.' },
  { label: 'Banque & Finance',       intro: 'Banque en ligne et carte étudiante, expliquées avec les mots des jeunes actifs.' }
];
