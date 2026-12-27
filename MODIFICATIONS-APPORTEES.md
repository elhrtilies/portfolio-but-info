# Modifications apportées au portfolio

## Modifications intégrées

- Ajout d'une page Contact indépendante (`/contact/`) avec e-mail, CV, LinkedIn et GitHub.
- Ajout du lien Contact dans la navigation principale.
- Complément des apprentissages de Maison Sillage et de la plateforme CTF.
- Développement des apprentissages de SWELL et de la controverse environnementale.
- Ajout de légendes explicatives aux captures de projets.
- Ajout de deux schémas de synthèse pour Blackjack et l'analyse de la réussite étudiante. Ils sont explicitement présentés comme des schémas explicatifs, pas comme des captures réelles de code ou de livrables.
- Ajout d'une seconde preuve SQL au projet de base de données du club de plongée.
- Harmonisation de la durée du stage à 8–12 semaines sur le site et le CV.
- Correction de la formulation du CV : « habitué au rythme professionnel ».
- Conservation de la couche texte du CV PDF ; le texte reste sélectionnable et extractible.
- Conservation de la configuration d'export statique pour GitHub Pages ; le dossier `out/` sera régénéré par `npm run build`.

## Éléments à compléter avec tes informations réelles

- Préciser tes tâches exactes sur SWELL, la plateforme CTF et la controverse environnementale. Les formulations actuelles restent volontairement générales pour ne pas t'attribuer le travail d'un coéquipier.
- Ajouter deux activités réelles sur LinkedIn pendant le semestre : par exemple un post sur un projet et un commentaire ou une réaction pertinente.
- Vérifier que ton profil LinkedIn est complet.
- Ajouter des dépôts GitHub publics et documentés lorsque les règles de tes projets l'autorisent.
- Remplacer les schémas explicatifs de Blackjack et de la réussite étudiante par de vraies captures de code, du MCD ou des vues SQL dès que tu les as.
- Tester les liens externes et l'affichage sur téléphone avant le dépôt.

Une liste de contrôle plus détaillée est disponible dans `CHECKLIST-AVANT-DEPOT.md`.

## Lancer le projet

```bash
npm ci
npm run dev
```

Pour générer l'export statique utilisé par GitHub Pages :

```bash
npm run build
```

Le site exporté est généré dans `out/`. Le dossier `out/` et `node_modules/` ne sont pas inclus dans l'archive source : ils sont régénérés localement.
