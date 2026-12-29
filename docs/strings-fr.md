# Hitotsu's words, in English and French

Made from `src/ui/strings.ts` and `src/cli.ts` by `pnpm docs:make`; a test fails if the two differ, so this list is never out of date.

**The French has not yet been reviewed by a native reader.** If a line reads wrongly or unnaturally, please
open a *Fix a translation* issue with the string's name. `{who}`, `{count}` and the other braces are filled in when shown.

## The table

| Name | English | French |
| --- | --- | --- |
| `embedError` | The table could not be shown. Check its settings. | La table n'a pas pu être affichée. Vérifiez ses réglages. |
| `you` | You | Vous |
| `computer` | Computer {n} | Ordinateur {n} |
| `yourTurn` | Your turn | À vous |
| `toPlay` | {who} to play | À jouer : {who} |
| `follow` | Play {colour}, the same number or symbol, or a wild. | Jouez du {colour}, le même chiffre ou symbole, ou un joker. |
| `facing` | {who} must take {count}, or stack a draw card. | {who} doit piocher {count} cartes, ou empiler une carte qui fait piocher. |
| `drew` | {who} drew: play that card, or keep it. | {who} a pioché : jouer cette carte, ou la garder. |
| `challengeOpen` | {who} may challenge {by}'s Wild Draw Four, or take it. | {who} peut contester le joker +4 joué par {by}, ou piocher. |
| `cards` | {count} cards | {count} cartes |
| `points` | {count} pts | {count} pts |
| `draw` | Draw | Piocher |
| `keep` | Keep it | La garder |
| `take` | Take {count} | Piocher {count} |
| `challenge` | Challenge | Contester |
| `call` | Call Hitotsu! | Crier Hitotsu! |
| `called` | Hitotsu! called | Hitotsu! crié |
| `pickColour` | Choose a colour | Choisissez une couleur |
| `swapWith` | Swap with {who} | Échanger avec {who} |
| `jumpIn` | Jump in! | Intervenir! |
| `won` | {who} won. | {who} a gagné. |
| `again` | Play again | Rejouer |
| `stock` | {count} left to draw | Pioche : {count} |
| `inPlay` | In play | En jeu |
| `colour.R` | red | rouge |
| `colour.Y` | yellow | jaune |
| `colour.G` | green | vert |
| `colour.B` | blue | bleu |
| `colour.P` | pink | rose |
| `colour.O` | orange | orange |
| `colour.T` | teal | turquoise |
| `colour.V` | violet | violet |
| `mustPlay` | {who} must play the card just drawn. | {who} doit jouer la carte qui vient d’être piochée. |
| `takeColour` | Draw to the chosen colour | Piocher jusqu’à la couleur choisie |
| `challengeDraw` | {who} may challenge {by}'s wild draw, or take it. | {who} peut contester le joker joué par {by}, ou piocher. |
| `eliminated` | Out | Éliminé |
| `news.flipped` | Every card turns over. | Toutes les cartes sont retournées. |
| `news.eliminated` | {who} reached 25 cards and is out. | {who} a atteint 25 cartes. {who} quitte la manche. |
| `news.caught` | {who} forgot to call Hitotsu!: two cards. | {who} a oublié de crier Hitotsu! Deux cartes de pénalité. |
| `news.took` | {who} took {count}. | {who} a pioché {count} cartes. |
| `news.challenge (found guilty)` | {who} challenged {by}, who had the colour. | {who} a contesté le joker +4 joué par {by} : il y avait une carte de la couleur dans sa main. |
| `news.challenge (not guilty)` | {who} challenged {by}, who did not have the colour. | {who} a contesté le joker +4 joué par {by} : il n'y avait pas de carte de la couleur dans sa main. |
| `news.swap` | {who} swapped hands with {other}. | {who} a échangé sa main avec {other}. |
| `news.rotate` | Every hand passed on. | Les mains ont toutes changé de place. |
| `news.jump` | {who} jumped in! | {who} intervient! |
| `news.skipped` | {who} is skipped. | {who} passe son tour. |
| `news.reversed` | Play turns round. | Le sens du jeu change. |
| `news.drew` | {who} drew {count} cards. | {who} a pioché {count} cartes. |

## The command line

Names are the keys of `CLI_STRINGS`. `{n}`, `{seed}` and the other braces are filled in when shown.

| Name | English | French |
| --- | --- | --- |
| `unknown` | unknown option {part} | option inconnue {part} |
| `needs` | {part} needs a value | {part} exige une valeur |
| `tryHelp` | Try `hitotsu --help`. | Essayez `hitotsu --help`. |
| `langBad` | --lang takes en, ja or fr | --lang attend en, ja ou fr |
| `seedBad` | --seed takes a whole number from 1 to {most} | --seed attend un nombre entier de 1 à {most} |
| `playersBad` | --players takes a whole number from 2 to 8 | --players attend un nombre entier de 2 à 8 |
| `sizeBad` | --size takes 1 (one hand), 200 or 500 | --size attend 1 (une seule manche), 200 ou 500 |
| `rulesBad` | --rules takes classic or party | --rules attend classic ou party |
| `modeBad` | --mode takes classic, all-wild, launcher, ruthless or flip | --mode attend classic, all-wild, launcher, ruthless ou flip |
| `noCommand` | “{part}” is not a command | « {part} » n'est pas une commande |
| `noSave` | there is no saved game to check | aucune partie enregistrée à vérifier |
| `notSaved` | that is not a saved game: the rules cannot play it out | ce n'est pas une partie enregistrée : les règles ne peuvent pas la rejouer |
| `seatName` | Seat {n} | Siège {n} |
| `fresh` | seed {seed} (pass --seed {seed} to repeat this) | graine {seed} (ajoutez --seed {seed} pour refaire cette donne) |
| `hand` | {name}: {cards} | {name} : {cards} |
| `top` | On the pile: {card} | Sur la défausse : {card} |
| `played` | Hitotsu for {n}, {rules} rules, seed {seed}: {moves} moves. Won by {winners}. | Hitotsu à {n}, règles {rules}, graine {seed} : {moves} coups. Victoire : {winners}. |
| `scores` | Scores: {scores} | Points : {scores} |
| `savedOver` | Hitotsu for {n}, seed {seed}, {moves} moves. Over: won by {winners}. | Hitotsu à {n}, graine {seed}, {moves} coups. Partie terminée. Victoire : {winners}. |
| `savedGoing` | Hitotsu for {n}, seed {seed}, {moves} moves. {player} to play. | Hitotsu à {n}, graine {seed}, {moves} coups. À jouer : {player}. |
| `rulesClassic` | classic | classiques |
| `rulesParty` | party | festives |

### The help

`usage`, in English:

```
Usage: hitotsu <command> [options]

Hitotsu, the colour-card game: deal it, or let computers play it out.

Commands:
  deal              the hands of a new game and the card to start the pile
  play              computers play a whole game, and say who won
  check <file>      read a saved game back through the rules (or --stdin)

Options:
  -s, --seed N      the number the deals are shuffled from (a fresh one is named if not given)
  -p, --players N   how many play, 2 to 8 (4 if not given)
      --rules R     classic (the default) or party
      --mode M      classic (the default), all-wild, launcher, ruthless or flip
      --size N      1 for a single hand (the default), 200 or 500 points
      --saved       play: print the saved game, ready for check, and nothing else
  -j, --json        print JSON
      --stdin       check: read the saved game from standard input
      --lang L      en, ja or fr (the environment's language if not given)
  -h, --help        this help
  -v, --version     the version

Examples:
  hitotsu deal --seed 42
  hitotsu play --seed 42 --players 3 --rules party
  hitotsu play --seed 42 --saved > game.json && hitotsu check game.json
```

and in French:

```
Utilisation : hitotsu <commande> [options]

Hitotsu, le jeu de cartes de couleur : distribuer une donne, ou laisser
l'ordinateur jouer une partie entière.

Commandes :
  deal              les mains d'une nouvelle partie et la première carte
  play              l'ordinateur joue une partie entière, et dit qui a gagné
  check <fichier>   vérifier une partie enregistrée en la rejouant selon les règles (ou --stdin)

Options :
  -s, --seed N      la graine du mélange (sinon, une nouvelle graine est tirée et affichée)
  -p, --players N   le nombre de joueurs, de 2 à 8 (4 par défaut)
      --rules R     classic (par défaut) ou party
      --mode M      classic (par défaut), all-wild, launcher, ruthless ou flip
      --size N      1 pour une seule manche (par défaut), 200 ou 500 points
      --saved       play : afficher seulement la partie enregistrée, prête pour check
  -j, --json        afficher en JSON
      --stdin       check : lire la partie enregistrée sur l'entrée standard
      --lang L      en, ja ou fr (par défaut : la langue de l'environnement)
  -h, --help        cette aide
  -v, --version     la version

Exemples :
  hitotsu deal --seed 42
  hitotsu play --seed 42 --players 3 --rules party
  hitotsu play --seed 42 --saved > game.json && hitotsu check game.json
```
