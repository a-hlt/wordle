# Wordle - Projet d'Évaluation Test Unitaire

Ce projet est une implémentation du jeu Wordle, développée dans le cadre d'un module sur les **Tests Unitaires** et la **Modélisation du Domaine**. L'accent a été mis sur la séparation stricte entre la logique métier et l'interface utilisateur.

## 🚀 Fonctionnalités

- **Logique Métier Isolée** : Le domaine est totalement indépendant de l'interface utilisateur et de l'infrastructure.
- **Modélisation Expressive** : Utilisation de types TypeScript robustes pour garantir la validité des concepts métier (Word, Feedback, etc.).
- **Règle des Lettres Multiples** : Implémentation rigoureuse de la règle de feedback pour les lettres répétées (cas complexe du Wordle).
- **Interface Minimaliste** : Design sobre, carré et moderne construit avec React et Vanilla CSS.
- **Dictionnaire Intégré** : Accès à la liste des mots via un bouton dédié dans l'interface.
- **Localisation** : Application intégralement traduite en français.

## 🛠️ Installation

1. Assurez-vous d'avoir [Node.js](https://nodejs.org/) (v18+) installé.
2. Clonez le dépôt et installez les dépendances :
   ```bash
   npm install
   ```

## 🧪 Tests

La suite de tests utilise **Vitest**. Elle suit la structure **Given / When / Then** pour servir de documentation vivante du comportement métier.

Pour lancer les tests unitaires :
```bash
npm test
```

Les tests couvrent :
- La logique de calcul du feedback (incluant les edge cases de lettres multiples).
- Les transitions d'état du jeu (Victoire, Défaite, En cours).
- Les validations métier (longueur du mot, mot absent du dictionnaire).

## 🎮 Lancer l'Application

Pour démarrer le serveur de développement :
```bash
npm run dev
```

L'application sera disponible par défaut sur `http://localhost:5173`.

## 🏗️ Architecture

Le projet suit une architecture propre (Clean Architecture) simplifiée :

- **`src/domain`** : Le "Cœur" de l'application. Contient la logique métier pure, les entités et les définitions de types. Aucune dépendance technique.
- **`src/infra`** : Implémentations concrètes des services externes (ex: `LocalDictionary` pour la gestion des mots).
- **`src/ui`** : La couche de présentation (React). Elle consomme le domaine via des hooks personnalisés.
- **`src/test`** : Configuration globale de l'environnement de test.

## 📝 Choix de Conception

- **Injection de Dépendances** : Le dictionnaire est injecté dans la classe de jeu pour permettre un test déterministe via des doublures (Mocks).
- **Erreurs Typées** : Utilisation de classes d'erreurs dédiées (`InvalidWordError`, `WrongLengthError`) pour un test précis des cas limites.
- **Domaine Pur** : La logique de jeu ne contient aucun `console.log` ou appel API direct, facilitant sa testabilité.