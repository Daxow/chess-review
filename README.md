# Chess Review

Analyse tes parties d'échecs gratuitement, coup par coup, avec Stockfish 19 et un coach qui explique tes meilleurs coups et tes erreurs. En français et en anglais : **https://daxow.github.io/chess-review/**

[![Un coup brillant expliqué par le coach dans Chess Review](assets/icons/preview.png)](https://daxow.github.io/chess-review/)

## Fonctionnement

- Parties : un seul champ de recherche pour les pseudos Chess.com et Lichess, grâce à leurs API publiques. Un PGN, une position FEN ou le lien d'une partie Lichess marchent aussi.
- Analyse : Stockfish 19 tourne dans le navigateur. Une version légère démarre tout de suite, pendant que la version complète (99 Mo) se télécharge une seule fois.
- Bilan : précision, niveau estimé de la partie et classement de chaque coup, de Brillant à Gaffe.
- Coach : chaque coup est expliqué par une phrase, et la suite prévue peut se dérouler sur l'échiquier.
- Vie privée : pas d'inscription ni de serveur. Les parties analysées et les réglages restent dans le navigateur.

## Utilisation

- **Analyser** : cherche un pseudo ou colle un PGN, puis choisis une partie.
- **Jouer** : échiquier libre, éditeur de position et parties contre l'ordinateur, de 400 à 3000 Elo.
- **S'entraîner** : puzzles tirés de tes propres erreurs, qui reviennent après quelques jours, et 21 finales expliquées étape par étape, à jouer ensuite contre l'ordinateur.
- **Profil** : statistiques sur toutes tes parties analysées, erreurs les plus fréquentes, export et import d'une sauvegarde.
- Installable comme une app : sur téléphone, « Ajouter à l'écran d'accueil ».

## Structure

- `index.html` : la page du site.
- `sw.js` : service worker, qui isole la page pour le moteur et le garde en mémoire.
- `assets/js/` : le site (`app.js`), les règles du jeu (`chess.js`), les ouvertures et la version anglaise.
- `assets/engine/` : Stockfish 19, en version complète et légère, et Stockfish 17.1 et 10 pour les positions hors normes.
- `assets/css/`, `assets/fonts/`, `assets/icons/`, `assets/flags/`, `assets/pieces/` : l'apparence.
- `assets/licenses/` : les licences des éléments utilisés.
- `.github/workflows/cleanup.yml` : ne garde que le dernier déploiement. Le dépôt ne garde qu'un seul commit.

## En local

```sh
git clone https://github.com/Daxow/chess-review.git
python3 -m http.server -d chess-review
```

Ouvre ensuite http://localhost:8000. Il n'y a rien à compiler. Le dépôt pèse environ 200 Mo, à cause du moteur.

## Licences

- Moteur : [Stockfish 19](https://github.com/official-stockfish/Stockfish) et [stockfish.js](https://github.com/nmrugg/stockfish.js/tree/v19.0.1), GPLv3. [Stockfish 17.1](https://github.com/nmrugg/stockfish.js/tree/v17.1.0) et [Stockfish 10](https://github.com/nmrugg/stockfish.js/tree/v10.0.2) analysent ensemble les parties aux positions de départ hors normes.
- Pièces : Merida, par Armando Hernandez Marroquin, GPLv2 ou version ultérieure.
- Règles du jeu : [chess.js](https://github.com/jhlywa/chess.js), BSD-2.
- Liste de base des ouvertures : [chess-openings](https://github.com/lichess-org/chess-openings), CC0.
- Police Inter : OFL. Drapeaux [flag-icons](https://github.com/lipis/flag-icons) et coi-serviceworker : MIT.

Chess Review est un site indépendant, sans lien avec Chess.com ni Lichess.
