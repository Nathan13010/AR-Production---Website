// Runs inside the gallery only. Keep the original IDs, values and event listeners.
(() => {
  const en = {
    'Configurer': 'Configure', 'Masquer': 'Hide', 'Couleur :': 'Color:',
    'Vison': 'Mink', 'Marron': 'Brown', 'Jaune': 'Yellow', 'Vert': 'Green',
    'Assise': 'Seat', 'Pivotante': 'Swivel', 'Fixe': 'Fixed', 'Piètement': 'Legs',
    'Métal noir': 'Black metal', 'Métal bois': 'Wood-effect metal',
    'Activer le mode nuit': 'Switch to night mode', 'Activer le mode jour': 'Switch to day mode',
    'Fermer': 'Close', '↻ Recentrer': '↻ Recenter', 'Réglages image': 'Image settings',
    'Exposition': 'Exposure', 'Contraste': 'Contrast', "Valeur d'exposition": 'Exposure value',
    'Valeur de contraste': 'Contrast value', 'Réinitialiser': 'Reset',
    'Temporal AA : désactivé': 'Temporal AA off', 'Temporal AA : activé': 'Temporal AA on',
    'Paramètres de capture': 'Capture settings', 'Résolution (pixels)': 'Resolution (pixels)',
    '2048x2048 (Haute qualité)': '2048x2048 (High quality)', 'Pixel Ratio (Netteté)': 'Pixel ratio (sharpness)',
    'Prendre la photo': 'Take photo', 'Voir en réalité augmentée': 'View in AR',
    'Scannez ce QR code avec votre iPhone ou votre téléphone Android.': 'Scan this QR code with your iPhone or Android phone.',
    'Diagnostic viewer': 'Viewer diagnostics', 'Chargement du diagnostic…': 'Loading diagnostics…',
    'Copier les logs': 'Copy logs', 'Actualiser': 'Refresh',
    'Configurateur 3D joaillerie': '3D jewelry configurator', 'Configurateur': 'Configurator',
    'Catégories du configurateur': 'Configurator categories', 'Rendu prêt.': 'Render ready.',
    'Ring': 'Metal', 'Diamant': 'Diamond', 'Or blanc': 'White gold', 'Or jaune': 'Yellow gold',
    'Or rose': 'Rose gold', 'Diamant blanc': 'White diamond', 'Diamant bleu': 'Blue diamond',
    'Diamant jaune': 'Yellow diamond', 'Diamant vert': 'Green diamond', 'Diamant rouge': 'Red diamond',
    'Sac Birkin 30': 'Birkin 30 bag', 'Couleur': 'Color', 'Finition': 'Finish',
    'Cuir': 'Leather', 'Serpent': 'Snakeskin', 'Bijouterie': 'Hardware',
    'Or Jaune': 'Yellow gold', 'Or Blanc': 'White gold', 'Miel': 'Honey',
    'Jaune Poussin': 'Chick yellow', 'Blanc Acier': 'Steel white', 'Fauve': 'Fawn',
    'Rose Azalée': 'Azalea pink', 'Gris Asphalt': 'Asphalt gray', 'Rouge Sellier': 'Sellier red',
    'AJOUTER AU PANIER': 'ADD TO CART',
    'Sac à main emblématique Hermès en cuir de veau Togo.': 'The iconic Hermès handbag in Togo calfskin.',
    'Créé en 1984 et inspiré de Jane Birkin, ce modèle incarne l’élégance intemporelle et le savoir-faire artisanal de la Maison.': 'Created in 1984 and inspired by Jane Birkin, this design showcases the timeless elegance and craftsmanship of Hermès.',
    '- Fermoir à languette': '- Strap closure',
    '- Cadenas avec clé dissimulée dans le clochette': '- Padlock with key concealed in the clochette',
    '- Doubles anses roulées pour un porté main': '- Two rolled handles for carrying by hand',
    '- Intérieur doublé en chèvre avec poche plaquée et poche zippée': '- Goatskin lining with a slip pocket and a zip pocket',
    '- Base rigide à quatre clous de fond': '- Rigid base with four protective feet',
    'Fabriqué à la main en France': 'Handmade in France',
    'Finition métallique : Palladié ou Doré': 'Hardware finish – Palladium or gold',
    'Dimensions : L 30 × H 22 × P 16 cm | Hauteur des anses : 10 cm': 'Dimensions – W 30 × H 22 × D 16 cm | Handle drop 10 cm',
    'Longueur de la bandoulière : 100 cm': 'Shoulder strap length – 100 cm',
    'Lancement de la Réalité Augmentée...': 'Starting augmented reality…',
    'Mode Réalité Augmentée': 'Augmented reality',
    'Scannez pour voir le modèle chez vous.': 'Scan to see the sofa in your space.',
    'Appuyez pour lancer la Réalité Augmentée': 'Tap to start augmented reality',
    'Détection du modèle 3D...': 'Detecting the 3D model…',
    'Why Choose the FIRENZE?': 'Why choose the FIRENZE ?',
  };
  const fr = {
    'Ring': 'Métal', 'Colors': 'Couleurs', 'Light Grey': 'Gris clair', 'Forest Green': 'Vert forêt',
    'Navy Blue': 'Bleu marine', 'Mustard Yellow': 'Jaune moutarde', 'Charcoal Grey': 'Gris anthracite',
    'FIRENZE Sofa | Contemporary Design & Ultimate Comfort': 'Canapé FIRENZE | Design contemporain et confort',
    'The': 'Le canapé', 'sofa perfectly balances modern aesthetics with advanced comfort engineering. Its unique bi-material design and floating silhouette make it a centerpiece for any sophisticated interior.': 'associe lignes contemporaines et confort. Son design bimatière et sa silhouette aérienne en font la pièce maîtresse du salon.',
    'Key Features:': 'Caractéristiques', 'Exclusive Bi-material Finish:': 'Finition bimatière',
    'An elegant contrast between premium textured fabric and a sleek nubuck/suede base for a rich, tactile experience.': 'Le tissu texturé contraste avec le toucher velouté de la base en finition nubuck.',
    'Smart Modularity:': 'Accoudoirs réglables',
    'Equipped with adjustable, tilting armrests to adapt to your relaxation needs.': 'Inclinez les accoudoirs pour trouver la position qui vous convient.',
    'Ergonomic Comfort:': 'Confort ergonomique',
    'High backrests with integrated lumbar support and deep seating for an enveloping feel.': 'Les dossiers hauts avec soutien lombaire et les assises profondes procurent un confort enveloppant.',
    'Architectural Base:': 'Piétement',
    'Minimalist black metal legs providing a lightweight "floating" look and easy floor maintenance.': 'Les pieds fins en métal noir allègent la silhouette et facilitent le nettoyage du sol.',
    'Why Choose the FIRENZE?': 'Pourquoi choisir le FIRENZE ?',
    'This model stands out through its superior craftsmanship: precision stitching, durable high-end materials, and a versatile silhouette that fits both modern lofts and classic living rooms.': 'Ses coutures précises, ses matériaux durables et ses lignes sobres s’intègrent aussi bien dans un loft moderne que dans un salon classique.',
    'View in AR': 'Voir en réalité augmentée', 'View in your space': 'Voir chez vous',
    'Scan this QR code with your phone camera to see the Cloudflyer 4 in Augmented Reality.': 'Scannez ce QR code avec votre téléphone pour voir la Cloudflyer 4 en réalité augmentée.',
    'Close': 'Fermer', 'AR QR Code': 'QR code pour la réalité augmentée', 'AR Prompt': 'Aperçu en réalité augmentée',
    'High Quality Render': 'Haute qualité', 'Low Quality Render': 'Basse qualité', 'Frame': 'Cadrer',
    'Reset': 'Réinitialiser', 'Desktop': 'Ordinateur', 'Touch': 'Tactile', 'Orbit Mode': 'Mode orbite',
    'Orbit': 'Rotation', 'Left Mouse': 'Clic gauche', 'Pan': 'Déplacer', 'Right Mouse': 'Clic droit',
    'Mouse Wheel': 'Molette', 'Set Focus': 'Cibler', 'Double Click': 'Double clic', 'Fly Mode': 'Mode libre',
    'Look Around': 'Regarder', 'Fly': 'Se déplacer', 'Frame Scene': 'Cadrer la scène',
    'Reset Camera': 'Réinitialiser la caméra', 'One Finger Drag': 'Glisser à un doigt',
    'Two Finger Drag': 'Glisser à deux doigts', 'Pinch': 'Pincer', 'Double Tap': 'Toucher deux fois',
    'Touch on Right': 'Toucher à droite', 'Touch on Left': 'Toucher à gauche',
  };

  // Webstudio preserves indentation in its static markup, including around prices.
  const panel = document.getElementById('iframe');
  if (panel) {
    const texts = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (texts.nextNode()) {
      const text = texts.currentNode;
      if (text.parentElement.closest('script,style,svg,iframe')) continue;
      if (text.data.includes('\n')) {
        const value = text.data.replace(/\s+/g, ' ').trim();
        const before = text.previousSibling?.nodeName === 'B' ? ' ' : '';
        const after = text.nextSibling?.nodeName === 'B' ? ' ' : '';
        text.data = before + value + after;
      }
    }
  }

  const english = document.documentElement.lang === 'en';
  const labels = new Map(Object.entries(english ? en : fr));
  const attrs = ['title', 'aria-label', 'alt', 'placeholder'];
  const translate = value => labels.get(value.replace(/\s+/g, ' ').trim());
  function localize(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const label = translate(node.data);
      if (label) node.data = node.data.replace(/\S[\s\S]*\S|\S/, () => label);
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE || node.matches('script,style,svg,textarea,code')) return;
    for (const attr of attrs) {
      const label = translate(node.getAttribute(attr) || '');
      if (label) node.setAttribute(attr, label);
    }
    for (const child of node.childNodes) localize(child);
  }
  for (const button of document.querySelectorAll('.color-options button[id]')) {
    button.setAttribute('aria-label', labels.get(button.id) || button.id);
  }
  localize(document.body);
  new MutationObserver(changes => {
    for (const change of changes) {
      if (change.type === 'childList') change.addedNodes.forEach(localize);
      else localize(change.target);
    }
  }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: attrs });
})();
