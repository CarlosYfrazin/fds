# Électricité Concours Haïti

Plateforme éducative interactive destinée aux candidats aux concours d’entrée des facultés de génie, écoles d’ingénieurs et de l’École normale supérieure en Haïti.

## Fonctionnalités

- 20 modules de cours
- Explications, formules, exemples et mini-quiz
- Progression sauvegardée avec `localStorage`
- Mode sombre
- Recherche de chapitres
- Formulaire imprimable
- Examens blancs chronométrés
- Design responsive pour ordinateur, tablette et téléphone

## Structure

```text
cours-electricite-haiti/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── documents/
    ├── icons/
    └── images/
```

## Ouvrir le cours

1. Ouvrez le dossier dans Visual Studio Code.
2. Installez l’extension **Live Server**.
3. Cliquez avec le bouton droit sur `index.html`.
4. Choisissez **Open with Live Server**.

Le cours peut aussi être ouvert directement en double-cliquant sur `index.html`. MathJax et Google Fonts nécessitent toutefois une connexion Internet. Le reste du site fonctionne localement.

## Publier sur GitHub Pages

1. Créez un dépôt GitHub.
2. Ajoutez tous les fichiers du projet.
3. Envoyez les modifications sur GitHub.
4. Dans le dépôt, ouvrez **Settings > Pages**.
5. Choisissez la branche principale et le dossier racine.
6. Enregistrez pour obtenir l’adresse publique du cours.

## Personnalisation

- Modifiez le contenu des modules dans le tableau `modules` de `script.js`.
- Modifiez les couleurs dans les variables CSS situées au début de `style.css`.
- Ajoutez vos images dans `assets/images/`.
- Ajoutez des documents PDF dans `assets/documents/`.

## Avertissement de sécurité

Ce cours est un support théorique. Toute manipulation réelle d’une installation électrique doit être effectuée hors tension et sous la supervision d’une personne qualifiée.
