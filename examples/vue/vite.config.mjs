import vue from "@vitejs/plugin-vue";

// `hitotsu-table` is the package's element, not a Vue component.
export default {
  plugins: [vue({ template: { compilerOptions: { isCustomElement: (tag) => tag === "hitotsu-table" } } })],
};
