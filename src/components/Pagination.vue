<script setup>
import { computed } from 'vue'

const props = defineProps({
  page: { type: Number, required: true },
  totalPages: { type: Number, required: true },
  total: { type: Number, required: true },
  pageSize: { type: Number, required: true },
  disabled: { type: Boolean, default: false },
})

const emit = defineEmits(['update:page'])

const rangeStart = computed(() => {
  if (props.total === 0) return 0
  return (props.page - 1) * props.pageSize + 1
})

const rangeEnd = computed(() => Math.min(props.page * props.pageSize, props.total))

const visiblePages = computed(() => {
  const pages = []
  const max = 5
  let start = Math.max(1, props.page - 2)
  let end = Math.min(props.totalPages, start + max - 1)
  start = Math.max(1, end - max + 1)
  for (let i = start; i <= end; i++) pages.push(i)
  return pages
})

function goTo(p) {
  if (props.disabled || p < 1 || p > props.totalPages || p === props.page) return
  emit('update:page', p)
}
</script>

<template>
  <nav class="table-pagination" aria-label="Pagination">
    <p class="table-pagination__info">
      <template v-if="total > 0">
        Showing <strong>{{ rangeStart }}–{{ rangeEnd }}</strong> of
        <strong>{{ total }}</strong>
      </template>
      <template v-else>No results</template>
    </p>

    <div class="table-pagination__controls">
      <button
        type="button"
        class="table-pagination__btn"
        :disabled="disabled || page <= 1"
        aria-label="Previous page"
        @click="goTo(page - 1)"
      >
        <i class="bi bi-chevron-left" />
      </button>

      <button
        v-for="p in visiblePages"
        :key="p"
        type="button"
        class="table-pagination__btn"
        :class="{ 'table-pagination__btn--active': p === page }"
        :aria-current="p === page ? 'page' : undefined"
        :disabled="disabled"
        @click="goTo(p)"
      >
        {{ p }}
      </button>

      <button
        type="button"
        class="table-pagination__btn"
        :disabled="disabled || page >= totalPages"
        aria-label="Next page"
        @click="goTo(page + 1)"
      >
        <i class="bi bi-chevron-right" />
      </button>
    </div>
  </nav>
</template>
