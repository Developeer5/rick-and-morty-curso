<template>
  <div class="search">
    <input 
      type="text"
      placeholder="Search by name"
      v-model="name"
      @keyup="filter"
    >
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useStore } from 'vuex'

const store = useStore()
const name = ref('')

const filter = () => {
  store.dispatch('filterByName', name.value)
}
</script>

<style lang="scss" scoped>
.search {
  width: 400px;
  margin: 3rem auto 0;

  input {
    height: 53px;
    width: 100%;
    border: none;
    border-radius: 10px;
    padding: 0 0.8rem;
    font-size: 1rem;
    background-color: var(--background-card);
    color: var(--text);
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.18);
    transition: all 0.25s ease;

    &:focus {
      outline: none;
      box-shadow: 0 0 12px rgba(255, 152, 0, 0.45);
    }
  }
}
</style>
