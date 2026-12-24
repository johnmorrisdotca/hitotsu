import "@johnmorrisdotca/hitotsu/element/define";

const table = document.createElement("hitotsu-table");
for (const [name, value] of Object.entries({
  rules: "classic",
  computers: "3",
  size: "medium",
  lang: "en",
}))
  table.setAttribute(name, value);
document.querySelector("#hitotsu")!.append(table);
