import "@johnmorrisdotca/hitotsu/element/define";
import { createElement } from "react";

export function Table() {
  return createElement("hitotsu-table", {
    rules: "classic",
    computers: "3",
    size: "medium",
    lang: "en",
  });
}
