import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import {
  fetchProducts,
  searchProductMatches,
  updateProductStock,
} from '../api/products'
import { DEFAULT_PAGE_SIZE } from '../constants/product'

export const useProductStore = defineStore('products', () => {
  const items = ref([])
  const total = ref(0)
  const page = ref(1)
  const pageSize = ref(DEFAULT_PAGE_SIZE)
  const totalPages = ref(1)

  const stats = ref({
    totalProducts: 0,
    activeProducts: 0,
    outOfStock: 0,
    lowStock: 0,
  })

  const filters = ref({
    search: '',
    status: '',
    stock: '',
  })

  const debouncedSearch = ref('')

  const loading = ref(false)
  const error = ref(null)
  const saving = ref(false)
  const saveError = ref(null)

  const catalogMatches = ref([])
  const catalogSearchLoading = ref(false)

  let listAbortController = null
  let saveAbortController = null
  let catalogAbortController = null
  let requestSeq = 0
  let catalogSeq = 0

  const hasActiveFilters = computed(() =>
    Boolean(
      debouncedSearch.value || filters.value.status || filters.value.stock,
    ),
  )

  const isEmpty = computed(
    () => !loading.value && !error.value && items.value.length === 0,
  )

  function setDebouncedSearch(value) {
    debouncedSearch.value = value
  }

  function setFilter(key, value) {
    filters.value = { ...filters.value, [key]: value }
  }

  function setSearch(value) {
    filters.value = { ...filters.value, search: value }
  }

  function setPage(newPage) {
    page.value = newPage
  }

  function resetFilters() {
    filters.value = { search: '', status: '', stock: '' }
    debouncedSearch.value = ''
  }

  function applyProductUpdate(updated) {
    const index = items.value.findIndex((p) => p.id === updated.id)
    if (index !== -1) {
      const next = [...items.value]
      next[index] = updated
      items.value = next
    }
  }

  async function loadProducts() {
    const seq = ++requestSeq

    if (listAbortController) listAbortController.abort()
    listAbortController = new AbortController()

    loading.value = true
    error.value = null

    try {
      const result = await fetchProducts(
        {
          page: page.value,
          pageSize: pageSize.value,
          search: debouncedSearch.value,
          status: filters.value.status,
          stock: filters.value.stock,
        },
        listAbortController.signal,
      )

      if (seq !== requestSeq) return

      items.value = result.items
      total.value = result.total
      totalPages.value = result.totalPages
      if (result.stats) stats.value = result.stats
      if (result.page) page.value = result.page
    } catch (err) {
      if (err.name === 'CanceledError' || err.code === 'ERR_CANCELED') return
      if (seq !== requestSeq) return
      error.value = err.message || 'Failed to load products'
      items.value = []
    } finally {
      if (seq === requestSeq) loading.value = false
    }
  }

  async function searchCatalog(query) {
    const q = query.trim()
    if (!q) {
      catalogMatches.value = []
      catalogSearchLoading.value = false
      return []
    }

    const seq = ++catalogSeq
    if (catalogAbortController) catalogAbortController.abort()
    catalogAbortController = new AbortController()

    catalogSearchLoading.value = true

    try {
      const matches = await searchProductMatches(q, catalogAbortController.signal)
      if (seq !== catalogSeq) return matches
      catalogMatches.value = matches
      return matches
    } catch (err) {
      if (err.name === 'CanceledError' || err.code === 'ERR_CANCELED') return []
      if (seq !== catalogSeq) return []
      catalogMatches.value = []
      return []
    } finally {
      if (seq === catalogSeq) catalogSearchLoading.value = false
    }
  }

  function clearCatalogMatches() {
    catalogMatches.value = []
    if (catalogAbortController) catalogAbortController.abort()
  }

  async function saveStock(productId, stockQuantity) {
    if (saving.value) return null

    if (saveAbortController) saveAbortController.abort()
    saveAbortController = new AbortController()

    saving.value = true
    saveError.value = null

    try {
      const updated = await updateProductStock(
        productId,
        stockQuantity,
        saveAbortController.signal,
      )
      applyProductUpdate(updated)
      await loadProducts()
      return updated
    } catch (err) {
      if (err.name === 'CanceledError' || err.code === 'ERR_CANCELED') return null
      saveError.value = err.message || 'Failed to update stock'
      return null
    } finally {
      saving.value = false
    }
  }

  function resetSaveError() {
    saveError.value = null
  }

  return {
    items,
    total,
    page,
    pageSize,
    totalPages,
    stats,
    filters,
    debouncedSearch,
    loading,
    error,
    saving,
    saveError,
    catalogMatches,
    catalogSearchLoading,
    hasActiveFilters,
    isEmpty,
    setDebouncedSearch,
    setFilter,
    setSearch,
    setPage,
    resetFilters,
    applyProductUpdate,
    loadProducts,
    searchCatalog,
    clearCatalogMatches,
    saveStock,
    resetSaveError,
  }
})
