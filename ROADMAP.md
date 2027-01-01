# Feuille de route

## Phases

| Phase | Objectif | État |
| --- | --- | --- |
| 1. Rangement des cours | Séparer le contenu de l'interface et pouvoir ajouter des cours | Validée |

## Décisions

### Le contenu des cours vit dans `content/` (phase 1)

- **Pourquoi :** les textes étaient mélangés aux composants. Ils sont maintenant au même endroit et ne dépendent plus de l'interface.
- **Limite :** ajouter un cours demande de toucher à deux dossiers, `content/` et `app/course/_courses/`.
- **Alternative écartée :** garder les textes à côté des composants de chaque cours. C'est plus simple avec un seul cours, moins avec plusieurs.

### Une seule route pour tous les cours (phase 1)

- **Pourquoi :** `/course/[course]` évite de recopier les mêmes pages à chaque nouveau cours.
- **Limite :** tous les cours partagent la même forme, une carte d'étapes. Un cours différent peut garder sa propre page.
- **Alternative écartée :** un dossier de pages par cours, plus libre mais dupliqué.
