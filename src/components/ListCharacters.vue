<template>
    <section>
        <div class="characters">
            <div class="characters__item" v-for="character in characters" :key="character.id">
                <CardCharacter :character="character"/>
            </div>
        </div>
    </section>
</template>

<script setup>
import { onMounted, computed } from 'vue'
import { useStore } from 'vuex'
import CardCharacter from '../components/CardCharacter.vue'



const store = useStore()

const characters = computed(() => store.state.charactersFilter)

onMounted(() => {
    store.dispatch('getCharacters')
})
</script>

<style lang="scss" scoped>
.characters {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 2rem;
  margin: 2rem 0;
}

.characters__item {
  animation: fade 0.3s ease;
}

@keyframes fade {
  from {
    opacity: 0;
    transform: scale(0.97);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>

