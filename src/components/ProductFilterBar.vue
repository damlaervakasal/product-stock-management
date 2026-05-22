<script setup>
defineProps({
  search: { type: String, default: '' },
  status: { type: String, default: '' },
  stock: { type: String, default: '' },
  statusOptions: { type: Array, required: true },
  stockOptions: { type: Array, required: true },
})

const emit = defineEmits(['update:search', 'update:status', 'update:stock', 'reset'])
</script>

<template>
  <section class="filter-bar" aria-label="Product filters">
    <div class="filter-bar__row">
      <div class="filter-bar__field">
        <label class="filter-bar__label" for="filter-search">Search</label>
        <input
          id="filter-search"
          class="filter-bar__input"
          type="search"
          placeholder="Product name or SKU"
          autocomplete="off"
          :value="search"
          @input="emit('update:search', $event.target.value)"
        />
      </div>

      <div class="filter-bar__field filter-bar__field--sm">
        <label class="filter-bar__label" for="filter-status">Status</label>
        <select
          id="filter-status"
          class="filter-bar__select"
          :value="status"
          @change="emit('update:status', $event.target.value)"
        >
          <option v-for="opt in statusOptions" :key="opt.value" :value="opt.value">
            {{ opt.label }}
          </option>
        </select>
      </div>

      <div class="filter-bar__field filter-bar__field--sm">
        <label class="filter-bar__label" for="filter-stock">Stock</label>
        <select
          id="filter-stock"
          class="filter-bar__select"
          :value="stock"
          @change="emit('update:stock', $event.target.value)"
        >
          <option v-for="opt in stockOptions" :key="opt.value" :value="opt.value">
            {{ opt.label }}
          </option>
        </select>
      </div>

      <button type="button" class="btn-outline-brand" @click="emit('reset')">
        <i class="bi bi-arrow-counterclockwise me-1" />
        Reset filters
      </button>
    </div>
  </section>
</template>
