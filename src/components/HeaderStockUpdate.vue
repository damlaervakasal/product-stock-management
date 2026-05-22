<script setup>
import { ref, watch, computed, toRef } from 'vue'
import { storeToRefs } from 'pinia'
import { useProductStore } from '../stores/product.store'
import { useDebounce } from '../composables/useDebounce'
import { useStockForm } from '../composables/useStockForm'
import { useModalA11y } from '../composables/useModalA11y'
import { useNotifications } from '../composables/useNotifications'
import ProductInfoSummary from './ProductInfoSummary.vue'
import StockQuantityField from './StockQuantityField.vue'
import StockFormError from './StockFormError.vue'
import StockModalActions from './StockModalActions.vue'

const SEARCH_DEBOUNCE_MS = 300

const props = defineProps({
  open: { type: Boolean, default: false },
})

const emit = defineEmits(['close'])

const store = useProductStore()
const { notifyStockUpdate } = useNotifications()

const {
  saving,
  saveError,
  catalogMatches,
  catalogSearchLoading,
} = storeToRefs(store)

const modalEl = ref(null)
const openRef = toRef(props, 'open')

const searchQuery = ref('')
const debouncedQuery = useDebounce(searchQuery, SEARCH_DEBOUNCE_MS)
const selectedProduct = ref(null)
const showSuggestions = ref(false)
const listId = 'header-stock-suggestions'
const activeSuggestionIndex = ref(-1)

const {
  stockInput,
  isValid,
  showValidation,
  validationMessage,
  syncFromProduct,
  resetStockForm,
  getValidatedQuantity,
} = useStockForm(selectedProduct)

const canSave = computed(
  () => selectedProduct.value && isValid.value && !saving.value,
)

const initialFocusId = computed(() =>
  selectedProduct.value ? 'header-stock-qty' : 'header-product-search',
)

function normalizeQuery(value) {
  return value.trim().toLowerCase()
}

function findExactMatch(query, matches) {
  const q = normalizeQuery(query)
  if (!q) return null
  return (
    matches.find(
      (p) =>
        p.name.toLowerCase() === q || p.sku.toLowerCase() === q,
    ) ?? null
  )
}

function resetForm() {
  searchQuery.value = ''
  selectedProduct.value = null
  resetStockForm()
  showSuggestions.value = false
  activeSuggestionIndex.value = -1
  store.clearCatalogMatches()
  store.resetSaveError()
}

function selectProduct(product) {
  selectedProduct.value = product
  syncFromProduct(product)
  searchQuery.value = `${product.name} (${product.sku})`
  showSuggestions.value = false
  activeSuggestionIndex.value = -1
  store.resetSaveError()
}

function clearSelection() {
  selectedProduct.value = null
  resetStockForm()
}

watch(debouncedQuery, async (query) => {
  if (!props.open) return

  if (!query.trim()) {
    store.clearCatalogMatches()
    if (!selectedProduct.value) clearSelection()
    return
  }

  const matches = await store.searchCatalog(query)
  if (!showSuggestions.value && !selectedProduct.value) return

  const exact = findExactMatch(query, matches)
  if (exact) selectProduct(exact)
})

watch(searchQuery, (value) => {
  if (!value.trim()) {
    clearSelection()
    store.clearCatalogMatches()
  } else if (
    selectedProduct.value &&
    !value.includes(selectedProduct.value.sku)
  ) {
    selectedProduct.value = null
  }
})

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) resetForm()
  },
)

function requestClose() {
  if (saving.value) return
  emit('close')
}

useModalA11y(modalEl, {
  open: openRef,
  saving,
  initialFocusId,
  onRequestClose: requestClose,
})

function onSearchFocus() {
  showSuggestions.value = true
  store.resetSaveError()
}

function onSearchBlur() {
  window.setTimeout(() => {
    showSuggestions.value = false
    activeSuggestionIndex.value = -1
  }, 180)
}

function onSuggestionPick(product) {
  selectProduct(product)
}

async function handleSave() {
  if (!selectedProduct.value || saving.value) return
  const qty = getValidatedQuantity()
  if (qty === null) return

  const productSnapshot = { ...selectedProduct.value }
  const updated = await store.saveStock(selectedProduct.value.id, qty)

  if (updated) {
    notifyStockUpdate(productSnapshot)
    emit('close')
  }
}

function onSearchKeydown(event) {
  const matches = catalogMatches.value

  if (event.key === 'Escape') {
    if (showSuggestions.value) {
      event.stopPropagation()
      showSuggestions.value = false
      activeSuggestionIndex.value = -1
    }
    return
  }

  if (event.key === 'ArrowDown' && matches.length > 0) {
    event.preventDefault()
    showSuggestions.value = true
    activeSuggestionIndex.value = Math.min(
      activeSuggestionIndex.value + 1,
      matches.length - 1,
    )
    return
  }

  if (event.key === 'ArrowUp' && matches.length > 0) {
    event.preventDefault()
    showSuggestions.value = true
    activeSuggestionIndex.value = Math.max(activeSuggestionIndex.value - 1, 0)
    return
  }

  if (
    event.key === 'Enter' &&
    activeSuggestionIndex.value >= 0 &&
    matches[activeSuggestionIndex.value]
  ) {
    event.preventDefault()
    selectProduct(matches[activeSuggestionIndex.value])
    return
  }

  if (
    event.key === 'Enter' &&
    matches.length === 1 &&
    !selectedProduct.value
  ) {
    event.preventDefault()
    selectProduct(matches[0])
  }
}
</script>

<template>
  <div
    ref="modalEl"
    class="modal fade header-stock-modal"
    tabindex="-1"
    role="dialog"
    aria-modal="true"
    aria-labelledby="headerStockModalLabel"
    :aria-hidden="!open"
  >
    <div class="modal-dialog modal-dialog-centered header-stock-modal__dialog">
      <div class="modal-content header-stock-modal__content">
        <div class="modal-header header-stock-modal__header">
          <div>
            <h2 id="headerStockModalLabel" class="modal-title">Stock Update</h2>
            <p class="header-stock-modal__subtitle">
              Search by product name or SKU, then update quantity.
            </p>
          </div>
          <button
            type="button"
            class="btn-close"
            aria-label="Close stock update dialog"
            :disabled="saving"
            @click="requestClose"
          />
        </div>

        <div class="modal-body header-stock-modal__body">
          <div class="header-stock-update__search">
            <label class="header-stock-update__label" for="header-product-search">
              Product name or SKU
            </label>
            <div class="header-stock-update__search-wrap">
              <i class="bi bi-search header-stock-update__search-icon" aria-hidden="true" />
              <input
                id="header-product-search"
                v-model="searchQuery"
                type="search"
                class="header-stock-update__input"
                placeholder="e.g. Basic T-Shirt or SKU-001"
                autocomplete="off"
                role="combobox"
                aria-label="Search product by name or SKU"
                :aria-expanded="showSuggestions && catalogMatches.length > 0"
                :aria-controls="listId"
                :aria-activedescendant="
                  activeSuggestionIndex >= 0
                    ? `${listId}-option-${activeSuggestionIndex}`
                    : undefined
                "
                aria-autocomplete="list"
                @focus="onSearchFocus"
                @blur="onSearchBlur"
                @keydown="onSearchKeydown"
              />
              <span
                v-if="catalogSearchLoading"
                class="spinner-border spinner-border-sm header-stock-update__spinner"
                role="status"
                aria-label="Searching products"
              />
            </div>

            <ul
              v-if="showSuggestions && catalogMatches.length > 0"
              :id="listId"
              class="header-stock-update__suggestions"
              role="listbox"
              aria-label="Product search results"
            >
              <li
                v-for="(product, index) in catalogMatches"
                :id="`${listId}-option-${index}`"
                :key="product.id"
                role="option"
                :aria-selected="
                  selectedProduct?.id === product.id || activeSuggestionIndex === index
                "
              >
                <button
                  type="button"
                  class="header-stock-update__suggestion"
                  :class="{
                    'header-stock-update__suggestion--active':
                      activeSuggestionIndex === index,
                  }"
                  @mousedown.prevent="onSuggestionPick(product)"
                >
                  <span class="header-stock-update__suggestion-name">{{ product.name }}</span>
                  <span class="header-stock-update__suggestion-meta">
                    <code>{{ product.sku }}</code>
                    <span class="header-stock-update__suggestion-stock">
                      Stock: {{ product.stockQuantity }}
                    </span>
                  </span>
                </button>
              </li>
            </ul>

            <p
              v-else-if="showSuggestions && debouncedQuery && !catalogSearchLoading && catalogMatches.length === 0"
              class="header-stock-update__empty"
              role="status"
            >
              No products found. Try another name or SKU.
            </p>
          </div>

          <div v-if="selectedProduct" class="header-stock-update__editor">
            <ProductInfoSummary :product="selectedProduct" variant="compact" />

            <StockQuantityField
              v-model="stockInput"
              input-id="header-stock-qty"
              label="New stock quantity"
              aria-label="New stock quantity for selected product"
              size="large"
              :disabled="saving"
              :show-validation="showValidation"
              :validation-message="validationMessage"
              @submit="handleSave"
            />
          </div>

          <p
            v-else-if="debouncedQuery && !catalogSearchLoading"
            class="header-stock-update__placeholder"
          >
            Select a product from the list or type an exact name / SKU match.
          </p>

          <StockFormError :message="saveError" />
        </div>

        <div class="modal-footer header-stock-modal__footer">
          <StockModalActions
            :saving="saving"
            :save-disabled="!canSave"
            @cancel="requestClose"
            @save="handleSave"
          />
        </div>
      </div>
    </div>
  </div>
</template>
