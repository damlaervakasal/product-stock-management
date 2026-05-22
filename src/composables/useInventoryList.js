import { computed, watch, onMounted } from 'vue'
import { useProductStore } from '../stores/product.store'
import { useDebounce } from './useDebounce'
import { DEBOUNCE_MS } from '../constants/product'

export function useInventoryList() {
  const store = useProductStore()

  const searchModel = computed({
    get: () => store.filters.search,
    set: (value) => store.setSearch(value),
  })

  const debouncedSearchInput = useDebounce(searchModel, DEBOUNCE_MS)

  watch(debouncedSearchInput, (query) => {
    store.setDebouncedSearch(String(query).trim())
    store.setPage(1)
    store.loadProducts()
  })

  watch(
    () => [store.filters.status, store.filters.stock],
    () => {
      store.setPage(1)
      store.loadProducts()
    },
  )

  watch(
    () => store.page,
    () => store.loadProducts(),
  )

  function resetFiltersAndReload() {
    store.resetFilters()
    store.setPage(1)
    store.loadProducts()
  }

  onMounted(() => {
    store.loadProducts()
  })

  return {
    store,
    resetFiltersAndReload,
  }
}
