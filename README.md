# GbairaiZone

GbairaiZone est un prototype React en français consacré aux discussions communautaires et aux sujets viraux en Afrique. Cette version est volontairement statique : les publications de démonstration sont définies dans le composant React et les likes sont conservés uniquement dans l’état local du navigateur.

## État actuel

Le prototype fournit un fil de trois publications, une présentation responsive de base et une interaction locale sur le compteur de likes. Les commentaires, le partage, les comptes utilisateurs, la modération et la persistance ne sont pas encore implémentés.

Le projet n’utilise actuellement ni Supabase, ni API externe, ni stockage local. Toute évolution vers une plateforme réelle devra d’abord définir les règles de modération, les signalements, la protection des utilisateurs et le modèle de données.

## Prérequis

- Node.js 20.x
- npm 10 ou version compatible inférieure à 12

## Installation locale

```bash
npm ci
npm start
```

L’application est ensuite disponible à l’adresse `http://localhost:3000`.

## Vérification de production

```bash
npm run build
```

Le build doit réussir sans variable de contournement ESLint. Le dossier `build/` est généré localement et n’est pas versionné.

## Scripts disponibles

- `npm start` : lance le serveur de développement.
- `npm run build` : crée le bundle de production.
- `npm test` : lance la suite de tests Create React App lorsqu’elle sera ajoutée.
- `npm run eject` : opération irréversible, à éviter sauf décision explicite de migration de l’outillage.

## Structure

```text
public/              Document HTML et favicon
src/index.js         Point d’entrée React
src/gbairai-zone.jsx Composant principal et données de démonstration
package.json         Scripts, dépendances et versions de runtime
```

## Déploiement

Le projet est prévu pour un déploiement statique compatible avec Create React App. Avant toute mise en production, il faut vérifier que le projet Vercel utilise le dépôt `arthilio/gbairai-zone`, la branche `main`, Node.js 20.x et la commande `npm run build`.

Le premier déploiement après cette normalisation doit être réalisé en prévisualisation. La production ne doit être publiée qu’après vérification de l’URL, des logs de build et du rendu visuel.

## Feuille de route

1. Stabiliser le build et le déploiement de prévisualisation.
2. Remplacer les données codées en dur par une source contrôlée.
3. Définir l’authentification, les profils et les règles de modération.
4. Concevoir le modèle de publications, commentaires, réactions et signalements.
5. Ajouter les tests et la documentation produit avant l’ouverture publique.

## Sécurité et modération

GbairaiZone traite potentiellement des contenus sensibles, des rumeurs et des affirmations concernant des personnes ou des organisations. Une version publique devra intégrer une politique de contenu, un mécanisme de signalement, des contrôles de publication, une procédure de retrait et une protection contre l’usurpation, le harcèlement et la diffusion d’informations non vérifiées.
