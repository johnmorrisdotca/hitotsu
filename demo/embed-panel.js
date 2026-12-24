// The demo's "Put it in your page": Kazoku UI's embed panel, filled with this table's choices and code.
import "@johnmorrisdotca/kazoku-ui/embed-panel/define";
import "./dist/element-define.js";
import { embedAddress, snippet, tableAttributes, USUAL, WIDTHS } from "./snippets.js";

const panel = document.getElementById("embed-panel");
const options = document.getElementById("embed-options");
const lang = () => (document.documentElement.lang === "ja" ? "ja" : "en");
const choices = { ...USUAL };

const now = () => ({ ...choices, lang: lang() });

function refresh() {
  panel.setAttribute("lang", lang());
  for (const group of options.querySelectorAll("[data-choice]"))
    for (const button of group.querySelectorAll("button"))
      button.setAttribute("aria-pressed", String(button.dataset.value === String(choices[group.dataset.choice])));
  panel.openHref = embedAddress(now(), "");
  panel.update();
}

for (const group of options.querySelectorAll("[data-choice]"))
  for (const button of group.querySelectorAll("button"))
    button.addEventListener("click", () => {
      const name = group.dataset.choice;
      choices[name] = name === "computers" ? Number(button.dataset.value) : button.dataset.value;
      refresh();
    });

panel.generate = ({ kind, preview }) => snippet(kind, now(), preview ? "" : undefined);
/** The picture the code makes: the table itself, on the same deal each time. */
panel.preview = ({ kind }) => {
  if (kind === "iframe") return undefined;
  const table = document.createElement("hitotsu-table");
  for (const [name, value] of Object.entries({ ...tableAttributes(now()), seed: "42" }))
    table.setAttribute(name, value);
  table.style.width = `${WIDTHS[choices.size]}px`;
  return table;
};
panel.credits = () =>
  lang() === "ja" ? "Hitotsu は MIT ライセンスのオープンソースです。" : "Hitotsu is open source under the MIT licence.";
new MutationObserver(refresh).observe(document.documentElement, { attributeFilter: ["lang"] });
refresh();
