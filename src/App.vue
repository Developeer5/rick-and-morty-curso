<script setup>
import FilterByName from './components/FilterByName.vue';
import FilterByStatus from './components/FilterByStatus.vue';
import ListCharacters from './components/ListCharacters.vue';
</script>

<template>
  <div class="container">
    <h1>Rick And Morty</h1>
    <FilterByStatus />
    <FilterByName />
    <ListCharacters />
  </div>
</template>

<style lang="scss" scoped>
:root {
  --background-body: #24282f;
  --background-card: #3c3e44;
  --text-white: #ffffff;   /* ← CORREGIDO */
  --text-orange: #ff9800;
}

* {
  box-sizing: border-box;
  color: var(--text-white);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

h1 {
  margin-bottom: 3rem;
  text-align: center;
}

.container {
  width: 980px;
  max-width: 90%;
  margin: 5rem auto;
}

img {
  width: 100%;
}
</style>
