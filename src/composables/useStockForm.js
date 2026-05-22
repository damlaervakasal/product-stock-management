import { ref, computed, watch } from 'vue'

export function useStockForm(productRef) {
  const stockInput = ref(0)
  const inputTouched = ref(false)

  const validationMessage = computed(() => {
    const raw = stockInput.value
    if (raw === '' || raw === null || raw === undefined) {
      return 'Stock quantity is required.'
    }
    const n = Number(raw)
    if (Number.isNaN(n)) return 'Enter a valid number.'
    if (!Number.isInteger(n)) return 'Stock quantity must be a whole number.'
    if (n < 0) return 'Negative values are not allowed.'
    return null
  })

  const isValid = computed(() => validationMessage.value === null)

  const showValidation = computed(
    () => inputTouched.value && !isValid.value,
  )

  function syncFromProduct(product) {
    if (product) {
      stockInput.value = product.stockQuantity
      inputTouched.value = false
    }
  }

  function resetStockForm() {
    stockInput.value = 0
    inputTouched.value = false
  }

  function markTouched() {
    inputTouched.value = true
  }

  function getValidatedQuantity() {
    markTouched()
    if (!isValid.value) return null
    return Number(stockInput.value)
  }

  watch(
    productRef,
    (product) => syncFromProduct(product),
    { immediate: true },
  )

  return {
    stockInput,
    isValid,
    showValidation,
    validationMessage,
    syncFromProduct,
    resetStockForm,
    markTouched,
    getValidatedQuantity,
  }
}
