# Solaire Domotique – Energy Dashboard

Carte Lovelace personnalisée pour Home Assistant. Le projet vise à présenter, sur une seule vue, les données du tableau de bord Énergie natif.

## Fonctionnalités prévues

- Détection des sources configurées via le WebSocket natif `energy/get_prefs`.
- Répartition solaire / réseau lorsque les statistiques permettent un calcul fiable.
- Répartition des appareils individuels configurés dans le tableau de bord Énergie.
- Affichage conditionnel du gaz, de la batterie, du solaire et du réseau.
- Mise en page responsive pour ordinateur et tablette.
- Aucune dépendance à ARSUN et aucune saisie manuelle des entités.

## Test manuel (version développeur)

Ajouter la ressource JavaScript :
```yaml
url: /local/solaire-energy-dashboard.js
type: module
```

Puis ajouter une carte manuelle :
```yaml
type: custom:solaire-energy-dashboard
```

Pour ce test, copier `src/solaire-energy-dashboard.js` dans le dossier `www` de Home Assistant sous le nom `solaire-energy-dashboard.js`.

## Installation HACS

Le dépôt sera proposé comme **Dashboard** (frontend) dans HACS après validation de la première version et publication d'une release.

1. Ajouter ce dépôt comme dépôt personnalisé HACS.
2. Catégorie : **Dashboard**.
3. Installer la carte.
4. Ajouter la carte Lovelace avec le type `custom:solaire-energy-dashboard`.

## État du projet

Développement initial. La version 0.1.0 valide la lecture de la configuration native. Les graphiques et calculs énergétiques doivent être validés sur plusieurs configurations avant publication stable.

## Licence

MIT – voir [LICENSE](LICENSE).
