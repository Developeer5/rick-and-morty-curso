<template>
  <div class="filter">
    <div class="item" @click="filter('')">All</div>
    <div class="item" @click="filter('Alive')">Alive</div>
    <div class="item" @click="filter('Dead')">Dead</div>
    <div class="item" @click="filter('unknown')">Unknown</div>
  </div>
</template>

<script setup>
import { useStore } from 'vuex'

const store = useStore()

const filter = (status) => {
  store.dispatch('filterByStatus', status)
}
</script>

<style lang="scss" scoped>
.filter {
  width: 400px;
  margin: 2rem auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-radius: 12px;
  overflow: hidden;
  background-color: var(--background-card);
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.25);
  
  .item {
    padding: 0.8rem 0.5rem;
    text-align: center;
    cursor: pointer;
    transition: all 0.25s ease;

    &:hover {
      background-color: rgba(255, 152, 0, 0.12);
      color: var(--text-orange);
    }

    &:active {
      transform: scale(0.96);
    }
  }
}
</style>
