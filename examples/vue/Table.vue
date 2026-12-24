<script setup lang="ts">
import "@johnmorrisdotca/hitotsu/element/define";

const table = {
  rules: "classic",
  computers: "3",
  size: "medium",
  lang: "en",
};
</script>

<template>
  <hitotsu-table v-bind="table"></hitotsu-table>
</template>
