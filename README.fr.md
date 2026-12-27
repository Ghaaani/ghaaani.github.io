# Ghani · Software portfolio

[**Ouvrir la démo**](https://ghaaani.github.io/) · [English](README.md) · [Code](./app.js) · [Test](tests/smoke.py)

Un portfolio bilingue présentant sept projets de création, d’éducation, de gestion et d’e-commerce. Six fiches ouvrent une démo interactive. Chaque fiche donne accès au code source et à une étude de cas accompagnée d’un exercice.

![Ghani · Software portfolio — aperçu sur ordinateur](preview.webp)

## Prise en main rapide

1. Parcourez la version [française](https://ghaaani.github.io/?lang=fr) ou [anglaise](https://ghaaani.github.io/?lang=en). Les flèches permettent de faire défiler les sept aperçus.
2. Filtrez par création, automatisation, éducation ou e-commerce. Ouvrez **Étude de cas** pour découvrir le problème, la solution et un essai rapide. Appuyez sur Échap pour revenir.
3. Comparez [CreatorFlow](https://ghaaani.github.io/creatorflow/) et [VisionForge](https://ghaaani.github.io/visionforge-ai/) pour la création. Explorez [Course Automation](https://ghaaani.github.io/epg-course-automation/) et [OmniDesk](https://ghaaani.github.io/omnidesk-ai/) pour les contrôles. Testez [EduCore](https://ghaaani.github.io/educore-lms/) et [CampusOS](https://ghaaani.github.io/campus-os/) pour le suivi scolaire. La [boutique Laravel](https://github.com/Ghaaani/siteweb-ecommerce) demande PHP et une base de données : sa fiche ouvre le code source et le guide d’installation, en anglais.

## Fonctionnement

- Le HTML contient la navigation, l’introduction, le projet à la une et le profil. Le CSS adapte les fiches à la taille de l’écran et respecte les préférences de réduction des animations. La boîte de dialogue se ferme au clavier.
- Chaque entrée de `app.js` indique le dépôt, la catégorie, les technologies, la couleur et quatre textes par langue. Le premier décrit le projet. Les trois suivants forment l’étude de cas.
- Pour ajouter un projet, ajoutez une entrée, copiez une capture approuvée dans `images/<nom-du-dépôt>.webp` et contrôlez les liens de la démo et des guides. Ajoutez `codeOnly: true` si le projet n’a pas de démo en ligne. Le dépôt de Course Automation utilise le français par défaut. Mettez à jour le nombre de fiches attendu dans le test.
- La langue est inscrite dans l’URL. Les captures sont locales. Le site fonctionne sans authentification, outil de suivi ni police externe.

## Exécution locale

Clonez le dépôt et servez les fichiers statiques avec Python 3. L’application web ne nécessite ni compilation ni clé API.

```sh
git clone https://github.com/Ghaaani/ghaaani.github.io.git
cd ghaaani.github.io
python -m http.server 8080 --bind 127.0.0.1 --directory .
```

Ouvrez [localhost:8080](http://127.0.0.1:8080/). GitHub Pages utilise `main` → `/`.

## Vérification

Le test vérifie le chargement des images, le carrousel, les sept études de cas, les filtres, le lien du guide français, la conservation de la langue et la largeur sur mobile. Il fonctionne en local sans suivre les liens externes.

Depuis la racine du dépôt, lancez le test dans un second terminal en laissant le serveur actif.

```sh
python -m pip install playwright
python -m playwright install chromium
python tests/smoke.py
```

## Périmètre et limites

Les démonstrations fonctionnent dans le navigateur. Le périmètre varie selon le projet. Aucun identifiant de production ni dossier étudiant réel n’est requis. Consultez les guides pour les composants serveur ou de bureau facultatifs. Renouvelez les captures statiques lors des évolutions des applications.

## Référence de conception

[GitHub · Profile and résumé](https://docs.github.com/en/account-and-profile/tutorials/using-your-github-profile-to-enhance-your-resume) — chaque projet présente un problème concret et une vérification rapide.
