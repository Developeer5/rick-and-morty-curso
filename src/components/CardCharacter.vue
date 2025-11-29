<template>
    <div class="character">
        <img :src="character.image" :alt="character.name" />

        <div class="character__info">
            <h3>{{ character.name }}</h3>

            <div class="status">
                <span
                    :class="{
                        alive: character.status === 'Alive',
                        dead: character.status === 'Dead',
                        default: character.status !== 'Alive' && character.status !== 'Dead'
                    }"
                ></span>

                <span>{{ character.status }} - {{ character.species }}</span>
            </div>

            <div class="origin">
                <span>
                    Origin: {{ character.origin.name }}
                </span>
            </div>

            <div class="location">
                Location: {{ character.location.name }}
            </div>
        </div>
    </div>
</template>

<script setup>
const { character } = defineProps({
    character: {
        type: Object,
        required: true,
    }
})
</script>

<style lang="scss" scoped>
.character {
  background: linear-gradient(145deg, #3d3f47, #2e3138);
  border-radius: 20px;
  padding-bottom: 1rem;
  box-shadow: 0 10px 20px rgba(0,0,0,0.35);
  overflow: hidden;
  cursor: pointer;
  height: 100%;
  transition: all 0.25s ease;
  border: 1px solid rgba(255,255,255,0.05);

  &:hover {
    transform: translateY(-7px) scale(1.03);
    box-shadow: 0 20px 25px rgba(0,0,0,0.45);

    h3 {
      color: var(--text-orange);
      letter-spacing: 1px;
    }
  }

  img {
    width: 100%;
    display: block;
    object-fit: cover;
    height: 260px;
    border-bottom: 2px solid rgba(255,255,255,0.1);
  }

  &__info {
    padding: 1.5rem;

    h3 {
      font-size: 1.4rem;
      font-weight: 700;
      color: white;
      margin-bottom: 0.7rem;
      transition: 0.3s ease;
    }

    .status {
      display: flex;
      align-items: center;
      margin-bottom: 0.7rem;
      font-size: 0.95rem;
      color: #cfcfcf;

      span {
        display: flex;
        align-items: center;

        &:first-child {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          margin-right: 0.5rem;
        }
      }

      .alive {
        background-color: #4caf50;
        box-shadow: 0 0 8px #4caf50;
      }

      .dead {
        background-color: #ff4b4b;
        box-shadow: 0 0 8px #ff4b4b;
      }

      .default {
        background-color: gray;
        box-shadow: 0 0 8px gray;
      }
    }

    .origin,
    .location {
      margin-bottom: 0.4rem;
      color: #d0d0d0;
      font-size: 0.95rem;

      span {
        color: #e0e0e0;
      }
    }
  }
}
</style>
