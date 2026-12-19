# Portfolio UGC · Julien Vergniaud

Site statique (HTML, CSS, JavaScript), sans outil de build : on peut l'héberger tel quel sur Vercel, Netlify ou GitHub Pages.

## Pages
- `index.html` : accueil (haut de page avec la vidéo MAAF, chiffres, logos, portfolio filtrable, formats, agences, avis, contact)
- `portfolio.html` : toutes les vidéos, filtrables par niche. Lien direct vers une niche : `portfolio.html#Sport`

## Ajouter ou modifier une vidéo
1. Mets les fichiers dans le dossier `assets/` :
   - `assets/videos/<id>.prev.mp4` : extrait muet d'environ 8 s, qui tourne en boucle dans la carte
   - `assets/videos/<id>.full.mp4` : la vidéo complète avec le son, ouverte au clic
   - `assets/posters/<id>.jpg` : l'image affichée avant le chargement
2. Ajoute une ligne dans `assets/js/videos.js` (marque, niches, plateformes, hook, format).

Les compteurs des niches se mettent à jour tout seuls.

## Voir le site en local
```bash
python3 -m http.server 8000
```
Puis ouvre http://localhost:8000

## À compléter
- Vrais chiffres de vues dans le haut de l'accueil (`index.html`, repère `TODO`)
- Hook de la vidéo Livik (`assets/js/videos.js`)

## Formulaire de contact (contact.html)

Les briefs sont envoyés par FormSubmit vers julienve.ugc@gmail.com, sans compte ni serveur.
**À faire une seule fois :** au tout premier envoi, FormSubmit envoie un e-mail « Confirm your email » à cette adresse.
Clique sur le lien de confirmation : ensuite chaque brief arrive directement dans ta boîte mail
(pense à vérifier les spams la première fois). « Répondre » répond directement au client.
Pour changer l'adresse, modifie l'attribut `action` du formulaire dans contact.html.
