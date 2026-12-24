import { Component, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import "@johnmorrisdotca/hitotsu/element/define";

@Component({
  selector: "app-table",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<hitotsu-table
    [attr.rules]="table['rules']"
    [attr.computers]="table['computers']"
    [attr.size]="table['size']"
    [attr.lang]="table['lang']"
  ></hitotsu-table>`,
})
export class TableComponent {
  table = {
    rules: "classic",
    computers: "3",
    size: "medium",
    lang: "en",
  };
}
