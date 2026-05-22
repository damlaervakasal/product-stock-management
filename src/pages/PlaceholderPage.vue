<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const title = computed(() => route.meta.title || 'Page')
</script>

<template>
  <div class="page-content">
    <div class="state-panel placeholder-page">
      <div class="state-panel__icon state-panel__icon--empty">
        <i class="bi bi-cone-striped" />
      </div>
      <h1 class="state-panel__title">{{ title }}</h1>
      <p class="state-panel__text">
        This section is not part of the stock management case scope. Use
        <router-link to="/inventory" class="placeholder-page__link">Inventory</router-link>
        to manage product stock.
      </p>
    </div>
  </div>
</template>

<style scoped lang="scss">
.placeholder-page {
  margin-top: 2rem;
}

.placeholder-page__link {
  font-weight: 600;
  color: var(--bs-primary, #4f46e5);
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
}
</style>
