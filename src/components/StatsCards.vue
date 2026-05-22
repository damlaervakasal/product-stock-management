<script setup>
defineProps({
  stats: {
    type: Object,
    required: true,
    default: () => ({
      totalProducts: 0,
      activeProducts: 0,
      outOfStock: 0,
      lowStock: 0,
    }),
  },
  loading: { type: Boolean, default: false },
})
</script>

<template>
  <div class="stats-grid" role="group" aria-label="Inventory statistics">
    <article class="stat-card">
      <div class="stat-card__icon stat-card__icon--primary" aria-hidden="true">
        <i class="bi bi-box-seam" />
      </div>
      <div>
        <p class="stat-card__label">Total Products</p>
        <p class="stat-card__value">
          <span v-if="loading" class="placeholder-glow">
            <span class="placeholder col-4" />
          </span>
          <span v-else>{{ stats.totalProducts }}</span>
        </p>
      </div>
    </article>

    <article class="stat-card">
      <div class="stat-card__icon stat-card__icon--success" aria-hidden="true">
        <i class="bi bi-check-circle" />
      </div>
      <div>
        <p class="stat-card__label">Active Products</p>
        <p class="stat-card__value">
          <span v-if="loading" class="placeholder-glow">
            <span class="placeholder col-4" />
          </span>
          <span v-else>{{ stats.activeProducts }}</span>
        </p>
      </div>
    </article>

    <article class="stat-card">
      <div class="stat-card__icon stat-card__icon--danger" aria-hidden="true">
        <i class="bi bi-exclamation-octagon" />
      </div>
      <div>
        <p class="stat-card__label">Out of Stock</p>
        <p class="stat-card__value">
          <span v-if="loading" class="placeholder-glow">
            <span class="placeholder col-4" />
          </span>
          <span v-else>{{ stats.outOfStock }}</span>
        </p>
      </div>
    </article>

    <article class="stat-card">
      <div class="stat-card__icon stat-card__icon--warning" aria-hidden="true">
        <i class="bi bi-exclamation-triangle" />
      </div>
      <div>
        <p class="stat-card__label">Low Stock</p>
        <p class="stat-card__value">
          <span v-if="loading" class="placeholder-glow">
            <span class="placeholder col-4" />
          </span>
          <span v-else>{{ stats.lowStock }}</span>
        </p>
      </div>
    </article>
  </div>
</template>
