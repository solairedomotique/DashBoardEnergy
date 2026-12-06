# Solaire Domotique – Energy Dashboard

Carte Lovelace personnalisée pour Home Assistant. Le projet vise à présenter, sur une seule vue, les données du tableau de bord Énergie natif.

## Fonctionnalités prévues

- Détection automatique des sources via le WebSocket natif `energy/get_prefs`.
- Répartition solaire / réseau lorsque les statistiques configurées permettent un calcul fiable.
- Répartition des appareils individuels configurés dans le tableau de bord Énergie.
- Affichage conditionnel des sources disponibles (gaz, batterie, solaire, réseau).
- Mise en page responsive pour ordinateur et tablette.
- Aucune dépendance à ARSUN et aucune saisie manuelle des entités.

## Installation HACS

Le dépôt sera proposé comme **Dashboard** (frontend) dans HACS une fois la première version testée et publiée.

1. Ajouter ce dépôt comme dépôt personnalisé HACS.
2. Catégorie : **Dashboard**.
3. Installer la carte.
4. Ajouter la carte Lovelace avec le type `custom:solaire-energy-dashboard`.

## État du projet

Développement initial. Les calculs énergétiques doivent être validés sur plusieurs configurations Home Assistant avant toute publication stable.

## Licence

MIT – voir [LICENSE](LICENSE).
