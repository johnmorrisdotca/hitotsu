import type { HitotsuStrings } from "./strings.ts";

const YOU = "Vous";
/** "Vous avez pioché" or "Ordinateur 2 a pioché": the person at this screen takes the plural verb. */
const did = (who: string, done: string) => (who === YOU ? `Vous avez ${done}` : `${who} a ${done}`);
const named = (who: string) => (who === YOU ? "vous" : who);

/** The table's words in French, Canadian where the wording differs. The person at this screen is "Vous", and the lines that name a seat agree with it.
 *
 * @example
 * ```ts
 * import { HITOTSU_STRINGS_FR } from "@johnmorrisdotca/hitotsu";
 *
 * console.log(HITOTSU_STRINGS_FR.yourTurn);
 * ```
 */
export const HITOTSU_STRINGS_FR: Required<HitotsuStrings> = {
  embedError: "La table n'a pas pu être affichée. Vérifiez ses réglages.",
  you: YOU,
  computer: (n) => `Ordinateur ${n}`,
  yourTurn: "À vous",
  toPlay: (who) => `À jouer : ${who}`,
  follow: (colour) => `Jouez du ${colour}, le même chiffre ou symbole, ou un joker.`,
  facing: (who, count) =>
    `${who === YOU ? "Vous devez" : `${who} doit`} piocher ${count} cartes, ou empiler une carte qui fait piocher.`,
  drew: (who) => `${did(who, "pioché")} : jouer cette carte, ou la garder.`,
  challengeOpen: (who, by) =>
    `${who === YOU ? "Vous pouvez" : `${who} peut`} contester le joker +4 joué par ${named(by)}, ou piocher.`,
  cards: (count) => (count <= 1 ? `${count} carte` : `${count} cartes`),
  points: (count) => `${count} pts`,
  draw: "Piocher",
  keep: "La garder",
  take: (count) => `Piocher ${count}`,
  challenge: "Contester",
  call: "Crier Hitotsu!",
  called: "Hitotsu! crié",
  pickColour: "Choisissez une couleur",
  swapWith: (who) => `Échanger avec ${named(who)}`,
  jumpIn: "Intervenir!",
  won: (who) => `${did(who, "gagné")}.`,
  again: "Rejouer",
  stock: (count) => `Pioche : ${count}`,
  inPlay: "En jeu",
  colour: { R: "rouge", Y: "jaune", G: "vert", B: "bleu", P: "rose", O: "orange", T: "turquoise", V: "violet" },
  mustPlay: (who) => `${who === YOU ? "Vous devez" : `${who} doit`} jouer la carte qui vient d’être piochée.`,
  takeColour: "Piocher jusqu’à la couleur choisie",
  challengeDraw: (who, by) =>
    `${who === YOU ? "Vous pouvez" : `${who} peut`} contester le joker joué par ${named(by)}, ou piocher.`,
  eliminated: "Éliminé",
  news: {
    flipped: "Toutes les cartes sont retournées.",
    eliminated: (who) =>
      `${did(who, "atteint")} 25 cartes. ${who === YOU ? "Vous quittez" : `${who} quitte`} la manche.`,
    caught: (who) => `${did(who, "oublié")} de crier Hitotsu! Deux cartes de pénalité.`,
    took: (who, count) => `${did(who, "pioché")} ${count} cartes.`,
    challenge: (who, by, guilty, flip) =>
      `${did(who, "contesté")} le joker${flip ? "" : " +4"} joué par ${named(by)} : ${guilty ? "il y avait une carte" : "il n'y avait pas de carte"} de la couleur dans ${by === YOU ? "votre" : "sa"} main.`,
    swap: (who, other) => `${did(who, "échangé")} ${who === YOU ? "votre" : "sa"} main avec ${named(other)}.`,
    rotate: "Les mains ont toutes changé de place.",
    jump: (who) => `${who === YOU ? "Vous intervenez" : `${who} intervient`}!`,
    skipped: (who, you) => (you ? "Vous passez votre tour." : `${who} passe son tour.`),
    reversed: "Le sens du jeu change.",
    drew: (who, count) => `${did(who, "pioché")} ${count === 1 ? "une carte" : `${count} cartes`}.`,
  },
};
