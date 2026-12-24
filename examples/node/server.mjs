// A server runs a game for people on their own phones, and takes a move only if the rules allow it. No DOM, no browser globals.
import { HITOTSU_PARTY, playHitotsu, readTableMove, readTableSetUp, startTable, tableToPlay } from "@johnmorrisdotca/hitotsu";

const setUp = readTableSetUp({ seed: 5, options: HITOTSU_PARTY });
const game = startTable(1, 3, setUp);
// A message that is not a move reads as null; a move is played only if the rules allow it.
const move = readTableMove({ draw: true });
console.log(tableToPlay(game), readTableMove("junk"), playHitotsu(game, move) !== null);
