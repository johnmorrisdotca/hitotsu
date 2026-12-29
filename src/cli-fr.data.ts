/** The command line's words in French: the same names as `CLI_STRINGS.en` in `cli.ts`. */
export const CLI_FR: Record<string, string> = {
  unknown: "option inconnue {part}",
  needs: "{part} exige une valeur",
  tryHelp: "Essayez `hitotsu --help`.",
  langBad: "--lang attend en, ja ou fr",
  seedBad: "--seed attend un nombre entier de 1 à {most}",
  playersBad: "--players attend un nombre entier de 2 à 8",
  sizeBad: "--size attend 1 (une seule manche), 200 ou 500",
  rulesBad: "--rules attend classic ou party",
  modeBad: "--mode attend classic, all-wild, launcher, ruthless ou flip",
  noCommand: "«\u00a0{part}\u00a0» n'est pas une commande",
  noSave: "aucune partie enregistrée à vérifier",
  notSaved: "ce n'est pas une partie enregistrée : les règles ne peuvent pas la rejouer",
  seatName: "Siège {n}",
  fresh: "graine {seed} (ajoutez --seed {seed} pour refaire cette donne)",
  hand: "{name} : {cards}",
  top: "Sur la défausse : {card}",
  played: "Hitotsu à {n}, règles {rules}, graine {seed} : {moves} coups. Victoire : {winners}.",
  scores: "Points : {scores}",
  savedOver: "Hitotsu à {n}, graine {seed}, {moves} coups. Partie terminée. Victoire : {winners}.",
  savedGoing: "Hitotsu à {n}, graine {seed}, {moves} coups. À jouer : {player}.",
  rulesClassic: "classiques",
  rulesParty: "festives",
  usage: `Utilisation : hitotsu <commande> [options]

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
`,
};
