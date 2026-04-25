# Visualisation des Fuites de Données (Cybersécurité)

**Auteurs :** Dwyane DUFRENOT, Thierry HUANG, Alban DU COUEDIC DE KERGOALER et Arthur LACAMPAGNE
**Option choisie :** Option 1 (D3.js)

## Description du projet
Ce projet a été réalisé dans le cadre de notre évaluation finale. Il s'agit d'une visualisation de données interactive développée exclusivement avec la librairie D3.js. 

Le thème abordé est la cybersécurité, et plus précisément les fuites de données (Data breaches). Le graphique représente le nombre d'incidents de cybersécurité recensés par secteur d'activité, permettant d'identifier rapidement les domaines les plus vulnérables.

## Données utilisées
Les données sont stockées dans le fichier `data.csv`. Elles recensent le nombre de fuites de données majeures réparties dans 7 secteurs différents (Technologie, Santé, Retail, Finance, Gouvernement, Education, Industrie).

## Fonctionnalités
- Graphique en barres généré dynamiquement à partir d'un fichier CSV via D3.js (v7).
- Interactivité : Survol des barres (hover) modifiant la couleur de l'élément.
- Tooltip dynamique : Affichage de la valeur exacte du nombre de fuites de données au passage de la souris.