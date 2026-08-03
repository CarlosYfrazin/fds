const modules = [
  {
    id: 0,
    title: "Outils mathématiques",
    short: "Conversions, puissances de dix et calcul littéral.",
    intro: "Avant de résoudre un problème d’électricité, il faut savoir manipuler les unités, les puissances de dix et les équations simples.",
    objectives: ["Convertir les unités électriques", "Utiliser la notation scientifique", "Isoler une inconnue", "Vérifier un ordre de grandeur"],
    content: `
      <h3>1. Les préfixes du Système international</h3>
      <p>Les grandeurs électriques sont souvent très grandes ou très petites. Les préfixes permettent d’éviter les longues suites de zéros.</p>
      <div class="info-box"><strong>À retenir :</strong> milli = 10<sup>-3</sup>, micro = 10<sup>-6</sup>, kilo = 10<sup>3</sup>, méga = 10<sup>6</sup>.</div>
      <h3>2. Méthode de conversion</h3>
      <p>Pour convertir 250 mA en ampères, on utilise 1 mA = 10<sup>-3</sup> A.</p>
      <div class="example-box"><strong>Exemple :</strong> 250 mA = 250 × 10<sup>-3</sup> A = 0,25 A.</div>
      <h3>3. Isoler une inconnue</h3>
      <p>À partir de U = RI, on obtient I = U/R et R = U/I. Une transformation correcte conserve l’égalité.</p>
      <div class="warning-box"><strong>Piège :</strong> ne mélangez jamais milliampères et ampères dans le même calcul sans conversion.</div>`,
    quiz: { q: "Convertissez 3,5 kΩ en ohms.", options: ["35 Ω", "350 Ω", "3 500 Ω", "35 000 Ω"], answer: 2, explanation: "Le préfixe kilo vaut 10³. Donc 3,5 kΩ = 3,5 × 1000 = 3500 Ω." }
  },
  {
    id: 1,
    title: "Introduction à l’électricité",
    short: "Charges, conducteurs, isolants et courant.",
    intro: "L’électricité résulte du comportement des charges électriques, principalement des électrons dans les conducteurs.",
    objectives: ["Identifier les charges électriques", "Distinguer conducteur et isolant", "Expliquer le sens du courant", "Reconnaître un circuit ouvert ou fermé"],
    content: `
      <h3>1. La charge électrique</h3><p>Le proton porte une charge positive, l’électron une charge négative et le neutron est électriquement neutre.</p>
      <div class="formula-box"><strong>Charge élémentaire :</strong> e = 1,602 × 10<sup>-19</sup> C.</div>
      <h3>2. Conducteurs et isolants</h3><p>Dans un conducteur métallique, certains électrons peuvent se déplacer facilement. Dans un isolant, ils restent fortement liés aux atomes.</p>
      <h3>3. Sens conventionnel du courant</h3><p>Le courant conventionnel circule du pôle positif vers le pôle négatif dans le circuit extérieur. Les électrons se déplacent en sens opposé.</p>
      <div class="warning-box"><strong>Piège :</strong> le sens conventionnel n’est pas le sens réel du déplacement des électrons.</div>`,
    quiz: { q: "Dans un fil métallique, quelles particules mobiles assurent principalement le courant ?", options: ["Les protons", "Les neutrons", "Les électrons", "Les noyaux"], answer: 2, explanation: "Dans les métaux, les électrons libres se déplacent sous l’action du champ électrique." }
  },
  {
    id: 2,
    title: "Loi de Coulomb",
    short: "Force électrique entre charges ponctuelles.",
    intro: "Deux charges exercent l’une sur l’autre une force attractive ou répulsive dont l’intensité dépend des charges et de leur distance.",
    objectives: ["Appliquer la loi de Coulomb", "Déterminer attraction ou répulsion", "Utiliser la superposition", "Interpréter la direction de la force"],
    content: `
      <h3>1. Expression de la force</h3>
      <div class="formula-box">\\[F = k\\frac{|q_1q_2|}{r^2}\\] avec k ≈ 9,0 × 10<sup>9</sup> N·m²/C².</div>
      <p>La force augmente avec la valeur des charges et diminue très rapidement lorsque la distance augmente.</p>
      <div class="example-box"><strong>Exemple :</strong> si la distance est doublée, la force est divisée par 4.</div>
      <h3>2. Sens de la force</h3><p>Des charges de même signe se repoussent. Des charges de signes opposés s’attirent.</p>
      <div class="warning-box"><strong>Méthode concours :</strong> calculez d’abord la valeur positive de F, puis déterminez séparément sa direction.</div>`,
    quiz: { q: "Si la distance entre deux charges est multipliée par 3, la force devient :", options: ["3 fois plus grande", "3 fois plus petite", "9 fois plus petite", "9 fois plus grande"], answer: 2, explanation: "La force varie comme 1/r². Multiplier r par 3 divise donc F par 9." }
  },
  {
    id: 3,
    title: "Champ électrique",
    short: "Champ créé par une charge et force exercée.",
    intro: "Le champ électrique décrit l’influence qu’une charge source exerce autour d’elle.",
    objectives: ["Définir le champ électrique", "Calculer E autour d’une charge", "Relier force et champ", "Tracer le sens des lignes de champ"],
    content: `
      <div class="formula-box">\\[E = \\frac{F}{q}\\qquad E = k\\frac{|Q|}{r^2}\\qquad F=qE\\]</div>
      <p>Le champ est dirigé vers l’extérieur d’une charge positive et vers une charge négative.</p>
      <div class="example-box"><strong>Exemple :</strong> une charge de 2 μC placée dans un champ de 3000 N/C subit une force F = qE = 0,006 N.</div>
      <div class="warning-box"><strong>Piège :</strong> le sens de la force est opposé au champ si la charge test est négative.</div>`,
    quiz: { q: "L’unité du champ électrique est :", options: ["C/N", "N/C", "J/C", "A/s"], answer: 1, explanation: "Comme E = F/q, son unité est le newton par coulomb (N/C)." }
  },
  {
    id: 4,
    title: "Potentiel et tension",
    short: "Énergie électrique par unité de charge.",
    intro: "La tension représente l’énergie transférée par unité de charge entre deux points.",
    objectives: ["Distinguer potentiel et tension", "Relier travail, charge et tension", "Utiliser le volt", "Interpréter une différence de potentiel"],
    content: `
      <div class="formula-box">\\[U = \\frac{W}{q}\\qquad W=qU\\]</div>
      <p>Une tension de 12 V signifie que 12 joules sont transférés pour chaque coulomb de charge.</p>
      <div class="example-box"><strong>Exemple :</strong> pour q = 3 C sous U = 6 V, l’énergie transférée vaut W = 18 J.</div>`,
    quiz: { q: "Une tension de 9 V correspond à :", options: ["9 C par joule", "9 J par coulomb", "9 A par seconde", "9 Ω par ampère"], answer: 1, explanation: "Le volt est équivalent au joule par coulomb." }
  },
  {
    id: 5,
    title: "Courant électrique",
    short: "Intensité, charge et durée.",
    intro: "L’intensité mesure le débit de charges électriques qui traverse une section du circuit.",
    objectives: ["Calculer une intensité", "Relier charge et durée", "Distinguer courant continu et alternatif", "Utiliser l’ampère"],
    content: `
      <div class="formula-box">\\[I = \\frac{Q}{t}\\]</div>
      <p>Un courant de 1 A correspond au passage de 1 C de charge par seconde.</p>
      <div class="example-box"><strong>Exemple :</strong> 12 C traversent un conducteur en 4 s. I = 12/4 = 3 A.</div>
      <div class="warning-box"><strong>Piège :</strong> convertissez les minutes en secondes avant d’utiliser la formule.</div>`,
    quiz: { q: "Une charge de 20 C passe en 5 s. Quelle est l’intensité ?", options: ["0,25 A", "4 A", "15 A", "100 A"], answer: 1, explanation: "I = Q/t = 20/5 = 4 A." }
  },
  {
    id: 6,
    title: "Résistance et loi d’Ohm",
    short: "Relation entre tension, courant et résistance.",
    intro: "La résistance traduit l’opposition d’un dipôle au passage du courant.",
    objectives: ["Appliquer la loi d’Ohm", "Calculer U, R ou I", "Lire une caractéristique", "Relier résistance, longueur et section"],
    content: `
      <div class="formula-box">\\[U=RI\\qquad R=\\rho\\frac{L}{S}\\]</div>
      <p>À résistance constante, plus la tension augmente, plus le courant augmente proportionnellement.</p>
      <div class="example-box"><strong>Exemple :</strong> R = 8 Ω et I = 2 A. Alors U = 8 × 2 = 16 V.</div>
      <div class="warning-box"><strong>Méthode concours :</strong> écrivez toujours la formule symbolique avant de remplacer les valeurs.</div>`,
    quiz: { q: "Une résistance de 6 Ω est traversée par 2 A. La tension vaut :", options: ["3 V", "8 V", "12 V", "36 V"], answer: 2, explanation: "U = RI = 6 × 2 = 12 V." }
  },
  {
    id: 7,
    title: "Associations de résistances",
    short: "Série, parallèle et circuits mixtes.",
    intro: "La résistance équivalente simplifie un ensemble de résistances en un seul dipôle équivalent.",
    objectives: ["Reconnaître série et parallèle", "Calculer une résistance équivalente", "Déterminer courant et tension", "Simplifier un circuit mixte"],
    content: `
      <div class="formula-box"><strong>Série :</strong> \\(R_{eq}=R_1+R_2+...\\)<br><strong>Parallèle :</strong> \\(\\frac1{R_{eq}}=\\frac1{R_1}+\\frac1{R_2}+...\\)</div>
      <p>En série, le courant est identique dans tous les dipôles. En parallèle, la tension est identique sur chaque branche.</p>
      <div class="example-box"><strong>Exemple :</strong> 3 Ω et 6 Ω en parallèle donnent Req = (3×6)/(3+6) = 2 Ω.</div>
      <div class="warning-box"><strong>Contrôle :</strong> en parallèle, la résistance équivalente est toujours plus petite que la plus petite résistance.</div>`,
    quiz: { q: "Deux résistances de 4 Ω en parallèle donnent :", options: ["8 Ω", "4 Ω", "2 Ω", "1 Ω"], answer: 2, explanation: "Deux résistances identiques R en parallèle donnent R/2, donc 2 Ω." }
  },
  {
    id: 8,
    title: "Lois de Kirchhoff",
    short: "Nœuds, mailles et circuits complexes.",
    intro: "Les lois de Kirchhoff généralisent la conservation de la charge et de l’énergie dans les circuits.",
    objectives: ["Appliquer la loi des nœuds", "Appliquer la loi des mailles", "Choisir des sens de courant", "Résoudre un système simple"],
    content: `
      <div class="formula-box">\\[\\sum I_{entrants}=\\sum I_{sortants}\\qquad \\sum U=0\\]</div>
      <p>À un nœud, aucun courant ne disparaît. Dans une maille fermée, la somme algébrique des tensions est nulle.</p>
      <div class="example-box"><strong>Exemple :</strong> si 5 A arrivent à un nœud et que 2 A repartent par une branche, 3 A repartent par l’autre.</div>
      <div class="warning-box"><strong>Piège :</strong> un résultat négatif ne signifie pas une erreur ; il indique que le sens réel est opposé au sens choisi.</div>`,
    quiz: { q: "4 A et 3 A entrent dans un nœud. Un courant de 2 A en sort. Quel autre courant sort ?", options: ["1 A", "5 A", "7 A", "9 A"], answer: 1, explanation: "Courants entrants = 7 A. Il reste 7 − 2 = 5 A à sortir." }
  },
  {
    id: 9,
    title: "Puissance et énergie",
    short: "Watt, joule, kilowattheure et rendement.",
    intro: "La puissance mesure la rapidité du transfert d’énergie. L’énergie dépend aussi de la durée de fonctionnement.",
    objectives: ["Calculer une puissance", "Calculer une énergie", "Convertir en kWh", "Évaluer un rendement"],
    content: `
      <div class="formula-box">\\[P=UI=RI^2=\\frac{U^2}{R}\\qquad E=Pt\\]</div>
      <p>Le kilowattheure est une unité d’énergie utilisée pour la consommation électrique.</p>
      <div class="example-box"><strong>Exemple :</strong> un appareil de 500 W utilisé pendant 4 h consomme 2 kWh.</div>
      <div class="warning-box"><strong>Piège :</strong> ne confondez pas le kilowatt (puissance) et le kilowattheure (énergie).</div>`,
    quiz: { q: "Un appareil de 1000 W fonctionne pendant 3 h. Il consomme :", options: ["0,333 kWh", "3 kWh", "3000 kW", "3000 J"], answer: 1, explanation: "1000 W = 1 kW. E = Pt = 1 × 3 = 3 kWh." }
  },
  { id: 10, title: "Générateurs et récepteurs", short: "FEM, résistance interne et moteurs.", intro: "Les générateurs fournissent de l’énergie électrique tandis que les récepteurs la transforment.", objectives: ["Distinguer générateur et récepteur", "Utiliser U = E − rI", "Interpréter la résistance interne", "Calculer un rendement"], content: `<div class="formula-box">\\[U=E-rI\\qquad U=E'+r'I\\]</div><p>La tension disponible aux bornes d’un générateur réel diminue quand le courant augmente à cause de sa résistance interne.</p><div class="example-box">Une batterie de FEM 12 V, de résistance interne 0,2 Ω, délivrant 5 A, fournit U = 11 V.</div>`, quiz: { q: "Pour un générateur réel qui débite, la tension U est généralement :", options: ["Supérieure à E", "Égale à zéro", "Inférieure à E", "Indépendante du courant"], answer: 2, explanation: "La chute interne rI réduit la tension disponible : U = E − rI." } },
  { id: 11, title: "Appareils de mesure", short: "Ampèremètre, voltmètre et multimètre.", intro: "Un appareil mal branché peut fausser la mesure ou endommager le circuit.", objectives: ["Brancher un ampèremètre", "Brancher un voltmètre", "Choisir un calibre", "Respecter les règles de sécurité"], content: `<h3>Ampèremètre</h3><p>Il se branche en série et possède une très faible résistance interne.</p><h3>Voltmètre</h3><p>Il se branche en parallèle et possède une très grande résistance interne.</p><div class="warning-box"><strong>Sécurité :</strong> ne jamais placer un ampèremètre directement aux bornes d’une source.</div>`, quiz: { q: "Un voltmètre se branche :", options: ["En série", "En parallèle", "À la terre seulement", "Sans circuit"], answer: 1, explanation: "Le voltmètre mesure une différence de potentiel entre deux points, donc il se branche en dérivation." } },
  { id: 12, title: "Condensateurs", short: "Capacité, charge et énergie stockée.", intro: "Le condensateur stocke temporairement de l’énergie dans un champ électrique.", objectives: ["Utiliser Q = CU", "Calculer l’énergie stockée", "Associer des condensateurs", "Comprendre la charge RC"], content: `<div class="formula-box">\\[Q=CU\\qquad E_c=\\frac12CU^2\\qquad \\tau=RC\\]</div><p>La capacité C s’exprime en farads. Un grand condensateur peut stocker davantage de charge pour une même tension.</p>`, quiz: { q: "Un condensateur de 2 μF sous 10 V porte une charge de :", options: ["0,2 μC", "5 μC", "20 μC", "200 μC"], answer: 2, explanation: "Q = CU = 2 μF × 10 V = 20 μC." } },
  { id: 13, title: "Magnétisme", short: "Champ magnétique et forces.", intro: "Les courants électriques créent des champs magnétiques et peuvent subir des forces dans un champ extérieur.", objectives: ["Décrire un champ magnétique", "Utiliser la règle de la main droite", "Calculer une force de Laplace", "Relier courant et magnétisme"], content: `<div class="formula-box">\\[F=BIL\\sin\\theta\\qquad F=qvB\\sin\\theta\\]</div><p>La force est maximale lorsque le conducteur ou la vitesse est perpendiculaire au champ.</p>`, quiz: { q: "La force magnétique est nulle lorsque le mouvement est :", options: ["Perpendiculaire au champ", "Parallèle au champ", "Circulaire", "Accéléré"], answer: 1, explanation: "Si θ = 0°, sin θ = 0, donc la force est nulle." } },
  { id: 14, title: "Induction électromagnétique", short: "Faraday, Lenz et transformateurs.", intro: "Une variation de flux magnétique produit une tension induite.", objectives: ["Calculer un flux", "Expliquer la loi de Faraday", "Utiliser la loi de Lenz", "Analyser un transformateur"], content: `<div class="formula-box">\\[\\Phi=BS\\cos\\theta\\qquad e=-\\frac{d\\Phi}{dt}\\qquad \\frac{U_2}{U_1}=\\frac{N_2}{N_1}\\]</div><p>Le signe négatif traduit l’opposition de l’effet induit à la variation qui le crée.</p>`, quiz: { q: "Un transformateur élévateur possède :", options: ["N₂ < N₁", "N₂ = 0", "N₂ > N₁", "Toujours U₂ = U₁"], answer: 2, explanation: "Pour augmenter la tension, le secondaire doit avoir davantage de spires." } },
  { id: 15, title: "Courant alternatif", short: "Période, fréquence et valeur efficace.", intro: "Le courant alternatif change périodiquement de sens et de valeur.", objectives: ["Relier période et fréquence", "Calculer une valeur efficace", "Lire une sinusoïde", "Comprendre le secteur alternatif"], content: `<div class="formula-box">\\[f=\\frac1T\\qquad U_{eff}=\\frac{U_{max}}{\\sqrt2}\\]</div><p>La valeur efficace produit le même effet thermique qu’une tension continue équivalente.</p>`, quiz: { q: "Une période de 0,02 s correspond à :", options: ["20 Hz", "50 Hz", "100 Hz", "0,5 Hz"], answer: 1, explanation: "f = 1/T = 1/0,02 = 50 Hz." } },
  { id: 16, title: "Sécurité électrique", short: "Protection, court-circuit et mise à la terre.", intro: "Comprendre l’électricité implique aussi de prévenir les accidents.", objectives: ["Identifier les risques", "Comprendre disjoncteur et fusible", "Expliquer la mise à la terre", "Adopter des gestes sûrs"], content: `<p>Un court-circuit provoque un courant très élevé. Le fusible ou le disjoncteur coupe le circuit pour limiter les dommages.</p><div class="warning-box"><strong>Règle absolue :</strong> ne travaillez jamais sur une installation sous tension sans qualification, équipement et procédure adaptés.</div>`, quiz: { q: "La mise à la terre sert principalement à :", options: ["Augmenter la tension", "Évacuer un courant de défaut", "Remplacer le neutre", "Produire de l’énergie"], answer: 1, explanation: "Elle offre un chemin de faible résistance au courant de défaut afin de favoriser la coupure de protection." } },
  { id: 17, title: "Applications en Haïti", short: "Solaire, batteries, inverters et génératrices.", intro: "Les systèmes autonomes exigent une bonne compréhension de l’énergie, de la puissance et du stockage.", objectives: ["Dimensionner une consommation simple", "Relier batterie et autonomie", "Comprendre un inverter", "Identifier les pertes"], content: `<h3>Autonomie d’une batterie</h3><p>Une estimation énergétique simple utilise E ≈ U × capacité en Ah, puis tient compte du rendement et de la profondeur de décharge.</p><div class="example-box">Une batterie 12 V–100 Ah contient théoriquement environ 1200 Wh. L’énergie réellement utilisable est plus faible.</div><div class="warning-box">Le dimensionnement réel doit tenir compte du type de batterie, du courant, de la température, du rendement et des recommandations du fabricant.</div>`, quiz: { q: "Une batterie 12 V–100 Ah contient théoriquement environ :", options: ["12 Wh", "100 Wh", "1200 Wh", "12 000 Wh"], answer: 2, explanation: "Énergie approximative = 12 × 100 = 1200 Wh." } },
  { id: 18, title: "Méthodes de concours", short: "Stratégies, unités et gestion du temps.", intro: "La réussite dépend autant de la méthode que de la connaissance des formules.", objectives: ["Analyser rapidement un énoncé", "Éliminer les distracteurs", "Vérifier les dimensions", "Gérer le temps"], content: `<ol><li>Lire la question finale.</li><li>Écrire les données et l’inconnue.</li><li>Convertir les unités.</li><li>Choisir la loi.</li><li>Calculer.</li><li>Vérifier l’unité et l’ordre de grandeur.</li></ol><div class="warning-box"><strong>Astuce QCM :</strong> éliminez d’abord les réponses dont l’unité ou l’ordre de grandeur est impossible.</div>`, quiz: { q: "Avant de remplacer les valeurs numériques, il est préférable de :", options: ["Deviner la réponse", "Écrire la formule symbolique", "Arrondir toutes les données", "Ignorer les unités"], answer: 1, explanation: "La formule symbolique réduit les erreurs et clarifie la méthode." } },
  { id: 19, title: "Révision générale", short: "Formulaire, synthèse et préparation finale.", intro: "Ce dernier module consolide les lois essentielles avant les examens blancs.", objectives: ["Relier les grandes lois", "Choisir rapidement une formule", "Identifier ses lacunes", "Préparer un plan de révision"], content: `<p>Révisez par familles : électrostatique, courant continu, circuits, énergie, magnétisme et courant alternatif.</p><div class="info-box"><strong>Plan conseillé :</strong> 30 minutes de cours, 45 minutes d’exercices, 15 minutes de correction et une fiche d’erreurs.</div>`, quiz: { q: "Quelle formule calcule directement la puissance à partir de U et I ?", options: ["P = UI", "E = Pt", "U = RI", "Q = CU"], answer: 0, explanation: "La puissance électrique reçue ou fournie est P = UI." } }
];

const formulas = [
  ["Loi de Coulomb", "F = k|q₁q₂|/r²", "Force entre deux charges ponctuelles."],
  ["Champ électrique", "E = F/q = k|Q|/r²", "Champ et force électrique."],
  ["Tension", "U = W/q", "Énergie transférée par unité de charge."],
  ["Intensité", "I = Q/t", "Débit de charge électrique."],
  ["Loi d’Ohm", "U = RI", "Relation tension-courant-résistance."],
  ["Résistance d’un fil", "R = ρL/S", "Influence du matériau et de la géométrie."],
  ["Résistances en série", "Req = R₁ + R₂ + …", "Même courant dans chaque résistance."],
  ["Résistances en parallèle", "1/Req = 1/R₁ + 1/R₂ + …", "Même tension sur chaque branche."],
  ["Puissance", "P = UI = RI² = U²/R", "Vitesse de transfert d’énergie."],
  ["Énergie", "E = Pt", "Énergie consommée ou fournie."],
  ["Condensateur", "Q = CU", "Charge stockée par un condensateur."],
  ["Énergie du condensateur", "Ec = ½CU²", "Énergie emmagasinée dans le champ."],
  ["Force de Laplace", "F = BIL sin θ", "Force sur un conducteur parcouru par un courant."],
  ["Flux magnétique", "Φ = BS cos θ", "Flux d’un champ à travers une surface."],
  ["Transformateur", "U₂/U₁ = N₂/N₁", "Rapport idéal des tensions et des spires."],
  ["Fréquence", "f = 1/T", "Relation entre fréquence et période."]
];

const examQuestions = [
  { q: "Une résistance de 10 Ω est traversée par 0,5 A. Quelle est la tension ?", o: ["5 V", "10 V", "20 V", "0,05 V"], a: 0 },
  { q: "Deux résistances de 3 Ω et 6 Ω en série donnent :", o: ["2 Ω", "3 Ω", "9 Ω", "18 Ω"], a: 2 },
  { q: "Une puissance de 200 W utilisée pendant 5 h correspond à :", o: ["1 kWh", "40 kWh", "1000 kW", "0,04 kWh"], a: 0 },
  { q: "La loi des nœuds traduit la conservation :", o: ["De la masse", "De la charge", "Du volume", "De la température"], a: 1 },
  { q: "L’unité de la résistance électrique est :", o: ["Le volt", "Le watt", "L’ohm", "Le coulomb"], a: 2 },
  { q: "Si une charge négative est placée dans un champ électrique, sa force est :", o: ["Dans le sens du champ", "Opposée au champ", "Toujours nulle", "Sans direction"], a: 1 },
  { q: "Un ampèremètre se branche :", o: ["En parallèle", "En série", "Aux bornes du générateur", "Comme un fusible uniquement"], a: 1 },
  { q: "Pour T = 0,01 s, la fréquence vaut :", o: ["10 Hz", "50 Hz", "100 Hz", "1000 Hz"], a: 2 },
  { q: "L’énergie théorique d’une batterie 24 V–50 Ah est :", o: ["74 Wh", "1200 Wh", "2400 Wh", "12 Wh"], a: 1 },
  { q: "En parallèle, la résistance équivalente est :", o: ["Plus grande que toutes", "Égale à la somme", "Plus petite que la plus petite", "Toujours nulle"], a: 2 }
];

const state = {
  completed: JSON.parse(localStorage.getItem("electriciteCompleted") || "[]"),
  scores: JSON.parse(localStorage.getItem("electriciteScores") || "{}"),
  current: Number(localStorage.getItem("electriciteCurrent") || 0)
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function saveState() {
  localStorage.setItem("electriciteCompleted", JSON.stringify(state.completed));
  localStorage.setItem("electriciteScores", JSON.stringify(state.scores));
  localStorage.setItem("electriciteCurrent", state.current);
}

function renderProgram() {
  $("#programGrid").innerHTML = modules.map(m => `
    <article class="program-card" data-module="${m.id}">
      <span>MODULE ${m.id}</span><h3>${m.title}</h3><p>${m.short}</p>
    </article>`).join("");
  $$(".program-card").forEach(card => card.addEventListener("click", () => {
    openModule(Number(card.dataset.module));
    location.hash = "cours";
  }));
}

function renderModuleList(filter = "") {
  const normalized = filter.toLowerCase();
  const visible = modules.filter(m => `${m.title} ${m.short}`.toLowerCase().includes(normalized));
  $("#moduleList").innerHTML = visible.map(m => `
    <button class="module-btn ${m.id === state.current ? "active" : ""}" data-id="${m.id}">
      Module ${m.id} — ${m.title}<small>${state.completed.includes(m.id) ? "✓ Terminé" : m.short}</small>
    </button>`).join("") || "<p>Aucun module trouvé.</p>";
  $$(".module-btn").forEach(btn => btn.addEventListener("click", () => openModule(Number(btn.dataset.id))));
}

function openModule(id) {
  state.current = id;
  saveState();
  const m = modules.find(item => item.id === id);
  const done = state.completed.includes(id);
  $("#lessonPanel").innerHTML = `
    <header class="lesson-header">
      <span class="eyebrow">Module ${m.id}</span>
      <h2>${m.title}</h2>
      <p>${m.intro}</p>
    </header>
    <h3>Objectifs pédagogiques</h3>
    <ul class="objectives">${m.objectives.map(o => `<li>✓ ${o}</li>`).join("")}</ul>
    ${m.content}
    <h3>Mini-quiz</h3>
    <div class="quiz-card" data-module="${m.id}">
      <strong>${m.quiz.q}</strong>
      <div class="quiz-options">${m.quiz.options.map((o, i) => `<label class="quiz-option"><input type="radio" name="quiz-${m.id}" value="${i}"> <span>${o}</span></label>`).join("")}</div>
      <button class="btn secondary check-quiz">Vérifier ma réponse</button>
      <div class="quiz-feedback" aria-live="polite"></div>
    </div>
    <div class="lesson-actions">
      <button class="btn secondary" id="prevModule" ${id === 0 ? "disabled" : ""}>← Module précédent</button>
      <button class="btn primary complete-btn ${done ? "done" : ""}" id="completeModule">${done ? "✓ Chapitre terminé" : "Marquer comme terminé"}</button>
      <button class="btn secondary" id="nextModule" ${id === modules.length - 1 ? "disabled" : ""}>Module suivant →</button>
    </div>`;

  $(".check-quiz").addEventListener("click", () => checkQuiz(m));
  $("#completeModule").addEventListener("click", () => toggleComplete(m.id));
  $("#prevModule").addEventListener("click", () => id > 0 && openModule(id - 1));
  $("#nextModule").addEventListener("click", () => id < modules.length - 1 && openModule(id + 1));
  renderModuleList($("#courseSearch").value);
  if (window.MathJax?.typesetPromise) MathJax.typesetPromise();
}

function checkQuiz(module) {
  const selected = document.querySelector(`input[name="quiz-${module.id}"]:checked`);
  const feedback = $(".quiz-feedback");
  if (!selected) {
    feedback.className = "quiz-feedback incorrect";
    feedback.textContent = "Choisissez une réponse avant de vérifier.";
    return;
  }
  const correct = Number(selected.value) === module.quiz.answer;
  state.scores[module.id] = correct ? 100 : 0;
  saveState();
  feedback.className = `quiz-feedback ${correct ? "correct" : "incorrect"}`;
  feedback.textContent = `${correct ? "Bonne réponse. " : "Réponse incorrecte. "}${module.quiz.explanation}`;
  updateDashboard();
}

function toggleComplete(id) {
  if (state.completed.includes(id)) state.completed = state.completed.filter(x => x !== id);
  else state.completed.push(id);
  saveState();
  openModule(id);
  updateDashboard();
}

function updateDashboard() {
  const pct = Math.round((state.completed.length / modules.length) * 100);
  const scores = Object.values(state.scores);
  const average = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
  $("#progressPercent").textContent = `${pct} %`;
  $("#progressBar").style.width = `${pct}%`;
  $("#completedCount").textContent = `${state.completed.length} / ${modules.length}`;
  $("#averageScore").textContent = `${average} %`;
  $("#quizCount").textContent = scores.length;
  $("#progressMessage").textContent = pct === 100 ? "Félicitations : tous les modules sont terminés." : pct >= 50 ? "Vous avez franchi la moitié du parcours. Continuez avec régularité." : "Progressez module par module et notez vos erreurs fréquentes.";
}

function renderFormulas() {
  $("#formulaGrid").innerHTML = formulas.map(f => `<article class="formula-card"><h3>${f[0]}</h3><code>${f[1]}</code><p>${f[2]}</p></article>`).join("");
}

function renderExams() {
  const exams = [
    ["Examen blanc 1", "Fondamental", 20, 30],
    ["Examen blanc 2", "Intermédiaire", 25, 40],
    ["Examen blanc 3", "Niveau concours", 30, 45]
  ];
  $("#examGrid").innerHTML = exams.map((e, i) => `<article class="exam-card"><span class="level">${e[1]}</span><h3>${e[0]}</h3><p>Questions de calcul, compréhension, unités et circuits.</p><div class="exam-meta"><span>${e[2]} questions prévues</span><span>${e[3]} min</span></div><button class="btn primary start-exam" data-level="${i}">Commencer</button></article>`).join("");
  $$(".start-exam").forEach(btn => btn.addEventListener("click", () => startExam(Number(btn.dataset.level))));
}

let examTimer;
function startExam(level) {
  clearInterval(examTimer);
  const runner = $("#examRunner");
  const duration = [30, 40, 45][level] * 60;
  runner.classList.remove("hidden");
  runner.innerHTML = `<div class="progress-topline"><h3>Examen blanc ${level + 1}</h3><span class="timer" id="timer"></span></div>
    <form id="examForm">${examQuestions.map((q, qi) => `<div class="quiz-card"><strong>${qi + 1}. ${q.q}</strong><div class="quiz-options">${q.o.map((o, oi) => `<label class="quiz-option"><input type="radio" name="exam-${qi}" value="${oi}"> ${o}</label>`).join("")}</div></div>`).join("")}<button class="btn primary" type="submit">Terminer l’examen</button></form><div id="examResult"></div>`;
  let remaining = duration;
  const timerEl = $("#timer");
  const tick = () => {
    const min = String(Math.floor(remaining / 60)).padStart(2, "0");
    const sec = String(remaining % 60).padStart(2, "0");
    timerEl.textContent = `${min}:${sec}`;
    if (remaining-- <= 0) { clearInterval(examTimer); gradeExam(); }
  };
  tick(); examTimer = setInterval(tick, 1000);
  $("#examForm").addEventListener("submit", e => { e.preventDefault(); clearInterval(examTimer); gradeExam(); });
  runner.scrollIntoView({ behavior: "smooth" });
}

function gradeExam() {
  let correct = 0;
  examQuestions.forEach((q, i) => {
    const selected = document.querySelector(`input[name="exam-${i}"]:checked`);
    if (selected && Number(selected.value) === q.a) correct++;
  });
  const score = Math.round(correct / examQuestions.length * 100);
  const message = score < 50 ? "Notions à reprendre." : score < 70 ? "Niveau en progression." : score < 85 ? "Bon niveau." : "Très bonne préparation.";
  $("#examResult").innerHTML = `<div class="example-box"><h3>Résultat : ${score}/100</h3><p>${correct} bonnes réponses sur ${examQuestions.length}. ${message}</p></div>`;
  $("#examResult").scrollIntoView({ behavior: "smooth", block: "center" });
}

function setupUI() {
  const savedTheme = localStorage.getItem("electriciteTheme");
  if (savedTheme === "dark") document.body.classList.add("dark");
  $("#themeToggle").textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
  $("#themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const dark = document.body.classList.contains("dark");
    $("#themeToggle").textContent = dark ? "☀️" : "🌙";
    localStorage.setItem("electriciteTheme", dark ? "dark" : "light");
  });
  $("#menuToggle").addEventListener("click", () => {
    const nav = $("#mobileNav");
    nav.classList.toggle("open");
    $("#menuToggle").setAttribute("aria-expanded", nav.classList.contains("open"));
  });
  $$("#mobileNav a").forEach(a => a.addEventListener("click", () => $("#mobileNav").classList.remove("open")));
  $("#courseSearch").addEventListener("input", e => renderModuleList(e.target.value));
  $("#continueBtn").addEventListener("click", () => { openModule(state.current); location.hash = "cours"; });
  $("#resetProgress").addEventListener("click", () => {
    state.completed = []; state.scores = {}; state.current = 0; saveState(); updateDashboard(); openModule(0);
  });
  window.addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    $("#readingProgress").style.width = `${max > 0 ? scrollY / max * 100 : 0}%`;
    $("#backToTop").classList.toggle("show", scrollY > 600);
  });
  $("#backToTop").addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
}

renderProgram();
renderFormulas();
renderExams();
renderModuleList();
openModule(state.current);
updateDashboard();
setupUI();
