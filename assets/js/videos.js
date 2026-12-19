/*
 * Liste des vidéos du portfolio.
 * Pour ajouter une vidéo : mets <id>.prev.mp4 (extrait muet de ~8 s),
 * <id>.full.mp4 (vidéo complète avec le son) dans assets/videos/
 * et <id>.jpg (image d'aperçu) dans assets/posters/, puis ajoute une ligne ici.
 * L'ordre de cette liste est l'ordre d'affichage.
 */
window.VIDEOS = [
  { id: 'orange',  brand: 'Orange',  niches: ['Sport'],                platforms: ['Meta'],           hook: 'Tu payes 50€ pour ta box et t\u2019as même pas la Ligue 1',   format: 'Face caméra' },
  { id: 'deezer',  brand: 'Deezer',  niches: ['Lifestyle'],            platforms: ['Meta', 'TikTok'], hook: 'POV : tu gères le son à la soirée…',                        format: 'Trend' },
  { id: 'sumeria', brand: 'Sumeria', niches: ['Études', 'Lifestyle'],  platforms: ['Meta'],           hook: 'Être étudiant et avoir la carte Sumeria m\u2019a permis…',  format: 'Face caméra' },
  { id: 'youdji',  brand: 'Youdji',  niches: ['Business', 'Food'],     platforms: ['Meta'],           hook: 'Vous ne voyez pas les clients que vous perdez.',            format: 'Face caméra B2B' },
  { id: 'ulys',    brand: 'Ulys',    niches: ['Lifestyle'],            platforms: ['TikTok'],         hook: 'Conducteur ou passager ?',                                  format: 'Micro-trottoir' },
  { id: 'maaf',    brand: 'MAAF',    niches: ['Études', 'Lifestyle'],  platforms: ['Meta'],           hook: 'Comment la vie sonne quand je viens d\u2019emménager…',      format: 'Face caméra' },
  { id: 'gigamic', brand: 'Gigamic', niches: ['Gaming'],               platforms: ['Meta'],           hook: 'Si tu cherches des jeux funs et des grosses promos…',       format: 'Face caméra' },
  { id: 'emma',    brand: 'Emma',    niches: ['Formation', 'Études'],  platforms: ['Meta'],           hook: 'Tier list : apprendre l\u2019anglais',                       format: 'Tier list' },
  { id: 'mae',     brand: 'MAE',     niches: ['Études'],               platforms: ['Meta'],           hook: 'Je viens de prendre mon premier appartement',               format: 'Face caméra' },
  { id: 'livik',   brand: 'Livik',   niches: ['Fashion'],              platforms: ['Meta'],           hook: '[HOOK DE LA VIDÉO]',                                        format: 'Face caméra' },
  { id: 'yollty',  brand: 'Yollty',  niches: ['Business'],             platforms: [],                 hook: 'Astuce pour fidéliser ses clients en 5 minutes',            format: 'Face caméra' },
  { id: 'hz54',    brand: '54HZ',    niches: ['Fashion', 'Lifestyle'], platforms: [],                 hook: 'J\u2019ai enfin reçu mon colis 54HZ !',                      format: 'Unboxing' },
  { id: 'ulys2',   brand: 'Ulys',    niches: ['Lifestyle'],            platforms: ['TikTok'],         hook: 'Tu préfères faire 30 minutes de queue au péage ?',          format: 'Micro-trottoir' },
  { id: 'orange2', brand: 'Orange',  niches: ['Sport'],                platforms: ['Meta'],           hook: 'Payer 50 balles pour ma box et rater des matchs',           format: 'Face caméra' },
  { id: 'famille', brand: 'Vidéo en famille', niches: ['Lifestyle'],   platforms: [],                 hook: 'Tourner en duo avec ma mère ? C\u2019est possible.',         format: 'Duo mère-fils' }
];

/* Les niches, dans l'ordre des tuiles. "poster" = image de fond de la tuile. */
window.NICHES = [
  { label: 'Toutes',    emoji: '🎬', poster: 'maaf',    intro: 'Face caméra, trends, micro-trottoirs, tier lists : un aperçu de tout ce que je tourne pour les marques.' },
  { label: 'Lifestyle', emoji: '🌿', poster: 'ulys',    intro: 'Du quotidien qui sonne vrai : soirée, appart, déplacements. Le terrain naturel de l\u2019UGC.' },
  { label: 'Food',      emoji: '🍔', poster: 'youdji',  intro: 'Restaurants, cafés et produits food mis en scène pour donner envie dès la première seconde.' },
  { label: 'Sport',     emoji: '⚽', poster: 'orange',  intro: 'Foot, abonnements, équipements : des vidéos qui parlent aux passionnés.' },
  { label: 'Gaming',    emoji: '🎮', poster: 'gigamic', intro: 'Jeux de société et jeux vidéo, présentés avec énergie et des offres qui accrochent.' },
  { label: 'Fashion',   emoji: '👕', poster: 'hz54',    intro: 'Tenues, accessoires et marques de mode portés au quotidien.' },
  { label: 'Bricolage', emoji: '🔨', poster: null,      intro: 'Outils, déco et DIY : montrés en situation, sans jargon.' },
  { label: 'Business',  emoji: '💼', poster: 'yollty',  intro: 'Du B2B qui reste humain : SaaS, outils pour commerçants et entrepreneurs.' },
  { label: 'Études',    emoji: '🎓', poster: 'sumeria', intro: 'Banque, assurance, logement : je parle aux étudiants et jeunes actifs avec leurs mots.' },
  { label: 'Formation', emoji: '📚', poster: 'emma',    intro: 'Apps et formations présentées de façon ludique, comme la tier list.' }
];
