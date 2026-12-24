# AR Production Website

Version autonome du site AR Production, reconstruite en React et Vite à partir de l’ancien site Webstudio.

## Développement local

```bash
npm install
npm run dev
```

Le serveur Vite indique l’URL locale à ouvrir. Les modifications React et CSS sont actualisées automatiquement.

## Vérifications et production

```bash
npm run lint
npm run build
npm run preview
```

La commande `npm run build` génère le site statique dans `dist/`. Chaque URL possède sa propre entrée HTML et ses métadonnées :

- `/`
- `/viewer`
- `/configurator`
- `/ar`
- `/pricing`
- `/partnership`
- `/demo`
- `/legal`
- `/privacy`

## Où modifier le site

- `src/content/siteContent.ts` : textes communs et accueil, en français et en anglais.
- `src/content/pageContent.ts` : contenus des solutions, tarifs, partenariat et démos.
- `src/pages/` : structure et comportement de chaque page.
- `src/components/` : navigation, pied de page, boutons et logos partenaires.
- `src/styles/` et les fichiers CSS associés aux composants/pages : apparence responsive.
- `public/assets/` : images, vidéos, polices et brochures PDF.

Le formulaire de contact est archivé dans Formspree (`mjkedoyv`) via le service AR Analytics, qui peut également envoyer une notification Discord. Les modèles 3D et les textures restent hébergés à leurs adresses d’origine.

## Galerie bilingue

La liste `translations` dans `src/content/mediaData.ts` indique les langues à adapter pour chaque démo. Les autres langues utilisent l’adresse d’origine. La galerie conserve la démo lors du changement de langue et recharge sa scène.

Le site prépare les pages de présentation dans `scripts/gallery.ts` à partir des entrées HTML publiques vérifiées. `scripts/gallery-language.js` traduit les textes et libellés, y compris les options mises à jour après un clic. Les identifiants des commandes et les projets externes restent inchangés. Calisson conserve le paramètre `hideprice`.

Si une entrée change ou devient indisponible pendant la compilation, un avertissement `[gallery]` signale le retour à l’adresse d’origine. Avant de mettre à jour l’empreinte de cette entrée, vérifier son HTML, les ressources chargées et les libellés. Tester les deux langues, la sélection des matières et des couleurs, le plein écran et la réalité augmentée sur téléphone.
