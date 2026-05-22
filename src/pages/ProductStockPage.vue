<script setup>
import { ref, inject } from 'vue'
import { storeToRefs } from 'pinia'
import TopNavbar from '../components/TopNavbar.vue'
import StatsCards from '../components/StatsCards.vue'
import ProductFilterBar from '../components/ProductFilterBar.vue'
import ProductTable from '../components/ProductTable.vue'
import ProductStockModal from '../components/ProductStockModal.vue'
import HeaderStockUpdate from '../components/HeaderStockUpdate.vue'
import Pagination from '../components/Pagination.vue'
import ToastNotification from '../components/ToastNotification.vue'
import { useInventoryList } from '../composables/useInventoryList'
import { useToast } from '../composables/useToast'
import { useNotifications } from '../composables/useNotifications'
import { STATUS_OPTIONS, STOCK_OPTIONS } from '../constants/product'

const toast = useToast()
const { notifyStockUpdate } = useNotifications()
const openSidebarMobile = inject('openSidebarMobile', () => {})

const { store, resetFiltersAndReload } = useInventoryList()
const {
  items,
  total,
  page,
  pageSize,
  totalPages,
  stats,
  filters,
  loading,
  error,
  saving,
  saveError,
  hasActiveFilters,
  isEmpty,
} = storeToRefs(store)

const modalOpen = ref(false)
const headerStockModalOpen = ref(false)
const selectedProduct = ref(null)

function resetFilters() {
  resetFiltersAndReload()
}

function openEditModal(product) {
  selectedProduct.value = product
  store.resetSaveError()
  modalOpen.value = true
}

function closeModal() {
  if (store.saving) return
  modalOpen.value = false
  selectedProduct.value = null
}

function openHeaderStockModal() {
  store.resetSaveError()
  headerStockModalOpen.value = true
}

function closeHeaderStockModal() {
  if (store.saving) return
  headerStockModalOpen.value = false
}

async function handleSave(payload) {
  const productSnapshot = selectedProduct.value
    ? { name: selectedProduct.value.name, sku: selectedProduct.value.sku }
    : null
  const updated = await store.saveStock(payload.productId, payload.stockQuantity)
  if (updated) {
    closeModal()
    notifyStockUpdate(productSnapshot)
  }
}
</script>

<template>
  <div class="inventory-page">
    <TopNavbar
      :search="filters.search"
      @update:search="store.setSearch($event)"
      @open-menu="openSidebarMobile()"
      @profile-settings="toast.show('Profile settings — coming soon')"
      @logout="toast.show('Logged out (demo)')"
    />

    <div class="page-content">
      <header class="page-header">
        <div>
          <h1 class="page-header__title">Forsid Stock Management</h1>
          <p class="page-header__desc">
            Monitor stock levels, filter products, and update quantities across your catalog.
          </p>
        </div>
        <button
          type="button"
          class="btn-brand d-inline-flex align-items-center gap-2"
          @click="openHeaderStockModal"
        >
          <i class="bi bi-pencil-square" aria-hidden="true" />
          Edit Stock
        </button>
      </header>

      <StatsCards :stats="stats" :loading="loading && items.length === 0" />

      <ProductFilterBar
        :search="filters.search"
        :status="filters.status"
        :stock="filters.stock"
        :status-options="STATUS_OPTIONS"
        :stock-options="STOCK_OPTIONS"
        @update:search="store.setSearch($event)"
        @update:status="store.setFilter('status', $event)"
        @update:stock="store.setFilter('stock', $event)"
        @reset="resetFilters"
      />

      <section class="panel-card" aria-labelledby="products-heading">
        <div
          class="d-flex align-items-center justify-content-between px-4 py-3 border-bottom"
          style="border-color: var(--bs-border-color, #f1f5f9) !important"
        >
          <h2 id="products-heading" class="h6 mb-0 fw-semibold text-dark">
            Product catalog
          </h2>
          <span v-if="!loading && !error" class="small text-secondary">
            {{ total }} products
          </span>
        </div>

        <div v-if="error" class="state-panel" role="alert">
          <div class="state-panel__icon state-panel__icon--error">
            <i class="bi bi-cloud-slash" />
          </div>
          <h3 class="state-panel__title">Unable to load inventory</h3>
          <p class="state-panel__text">{{ error }}</p>
          <button type="button" class="btn-brand" @click="store.loadProducts()">
            Try again
          </button>
        </div>

        <div v-else-if="isEmpty && !loading" class="state-panel">
          <div class="state-panel__icon state-panel__icon--empty">
            <i class="bi bi-inbox" />
          </div>
          <h3 class="state-panel__title">No products found</h3>
          <p class="state-panel__text">
            <template v-if="hasActiveFilters">
              Adjust your search or filters to see more results.
            </template>
            <template v-else>Your catalog is empty.</template>
          </p>
          <button
            v-if="hasActiveFilters"
            type="button"
            class="btn-outline-brand"
            @click="resetFilters"
          >
            Reset filters
          </button>
        </div>

        <template v-else>
          <ProductTable
            :products="items"
            :loading="loading"
            @edit-stock="openEditModal"
          />
          <Pagination
            v-if="!loading || items.length > 0"
            :page="page"
            :total-pages="totalPages"
            :total="total"
            :page-size="pageSize"
            :disabled="loading"
            @update:page="store.setPage($event)"
          />
        </template>
      </section>
    </div>

    <ProductStockModal
      :open="modalOpen"
      :product="selectedProduct"
      :saving="saving"
      :error="saveError"
      @close="closeModal"
      @save="handleSave"
    />

    <HeaderStockUpdate
      :open="headerStockModalOpen"
      @close="closeHeaderStockModal"
    />

    <ToastNotification />
  </div>
</template>
