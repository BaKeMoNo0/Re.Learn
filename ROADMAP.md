# Feuille de route

## Phases

| Phase | Objectif | État |
| --- | --- | --- |
| 1. Rangement des cours | Séparer le contenu de l'interface et pouvoir ajouter des cours | Validée |
| 2. Carte en serpentin | Calculer le chemin pour n'importe quel nombre d'étapes | Validée |
| 3. Sauvegarde de Folio | Retrouver ses pages et leur apparence après un rechargement | Validée |
| 4. Supprimer et réinitialiser dans Folio | Pouvoir retirer une page et revenir à l'apparence d'origine | Proposée |
| 5. Pages de Folio dans un cours | Joindre des pages à une étape et les y lire | Proposée |
| 6. Aller-retour | Ouvrir une page dans Folio depuis un cours, la modifier, revenir | Proposée |

## Décisions

### Le contenu des cours vit dans `content/` (phase 1)

- **Pourquoi :** les textes étaient mélangés aux composants. Ils sont maintenant au même endroit et ne dépendent plus de l'interface.
- **Limite :** ajouter un cours demande de toucher à deux dossiers, `content/` et `app/course/_courses/`.
- **Alternative écartée :** garder les textes à côté des composants de chaque cours. C'est plus simple avec un seul cours, moins avec plusieurs.

### Une seule route pour tous les cours (phase 1)

- **Pourquoi :** `/course/[course]` évite de recopier les mêmes pages à chaque nouveau cours.
- **Limite :** tous les cours partagent la même forme, une carte d'étapes. Un cours différent peut garder sa propre page.
- **Alternative écartée :** un dossier de pages par cours, plus libre mais dupliqué.

### Folio est sauvegardé dans `localStorage` (phase 3)

- **Pourquoi :** c'est simple, déjà utilisé pour la progression, et suffisant pour du texte. La sauvegarde est la source unique, ce qui évite que deux onglets s'écrasent.
- **Limite :** les pages restent dans un seul navigateur, et l'espace est d'environ 5 Mo.
- **Alternative écartée :** IndexedDB, plus adapté aux images mais plus complexe. À revoir si Folio en accepte.
