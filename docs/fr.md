# Zappiti

Suivez et pilotez vos lecteurs Zappiti depuis Gladys, sur votre réseau local (sans cloud).

## Installation

1. Dans Gladys, ouvrez **Intégrations**, puis le store des intégrations externes.
2. Cherchez **Zappiti** et cliquez sur **Installer**.
3. Attendez le démarrage du conteneur : l'intégration apparaît dans la liste.

## Configuration

Ouvrez l'onglet **Configuration** et renseignez : l'**adresse** du lecteur (IP ou nom d'hôte), le **port** de son service HTTP (8990 par défaut), la **clé d'API** si le lecteur en demande une, et l'**intervalle de rafraîchissement**. Le bouton **Tester la connexion** permet de vérifier.

## Utilisation

L'intégration crée un appareil **Lecteur Zappiti** avec trois fonctionnalités : **En ligne**, **En lecture** et **Dernier média** (titre, avec saison et épisode pour une série). Ajoutez-les à vos tableaux de bord et utilisez-les dans vos scènes.

## Scènes et tableaux de bord

- **Déclencheurs** : _Lecture démarrée_ et _Lecture arrêtée_ (variable `title`), _Lecteur hors ligne_.
- **Actions** : _Reprendre le dernier média_ (sorties `started`, `title`) et _Rafraîchir le lecteur_ (sorties `online`, `playing`).
- **Widget** _Lecteur Zappiti_ : connexion, lecture, dernier média et un bouton pour reprendre la lecture.

## Aide

Une question ou un problème ? Demandez sur le [forum de la communauté Gladys](https://community.gladysassistant.com) ou ouvrez une issue sur le [dépôt GitHub](https://github.com/gboulvin/gladys-zappiti/issues).
