<script setup>
import { ref, computed, toRef, watch } from 'vue'
import { useStockForm } from '../composables/useStockForm'
import { useModalA11y } from '../composables/useModalA11y'
import ProductInfoSummary from './ProductInfoSummary.vue'
import StockQuantityField from './StockQuantityField.vue'
import StockFormError from './StockFormError.vue'
import StockModalActions from './StockModalActions.vue'

const props = defineProps({
  open: { type: Boolean, default: false },
  product: { type: Object, default: null },
  saving: { type: Boolean, default: false },
  error: { type: String, default: null },
})

const emit = defineEmits(['close', 'save'])

const modalEl = ref(null)
const openRef = toRef(props, 'open')
const savingRef = toRef(props, 'saving')
const initialFocusId = computed(() =>
  props.product ? 'table-stock-qty' : null,
)

const productRef = toRef(props, 'product')
const {
  stockInput,
  isValid,
  showValidation,
  validationMessage,
  syncFromProduct,
  getValidatedQuantity,
} = useStockForm(productRef)

function requestClose() {
  if (props.saving) return
  emit('close')
}

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen && props.product) syncFromProduct(props.product)
  },
)

useModalA11y(modalEl, {
  open: openRef,
  saving: savingRef,
  initialFocusId,
  onRequestClose: requestClose,
})

function onSubmit() {
  if (!props.product || props.saving) return
  const qty = getValidatedQuantity()
  if (qty === null) return
  emit('save', {
    productId: props.product.id,
    stockQuantity: qty,
  })
}
</script>

<template>
  <div
    ref="modalEl"
    class="modal fade stock-modal"
    tabindex="-1"
    role="dialog"
    aria-modal="true"
    aria-labelledby="stockModalLabel"
    :aria-hidden="!open"
  >
    <div class="modal-dialog modal-dialog-centered stock-modal__dialog">
      <div v-if="product" class="modal-content stock-modal__content">
        <div class="modal-header stock-modal__header">
          <h2 id="stockModalLabel" class="modal-title">Edit Stock</h2>
          <button
            type="button"
            class="btn-close"
            aria-label="Close edit stock dialog"
            :disabled="saving"
            @click="requestClose"
          />
        </div>

        <div class="modal-body stock-modal__body">
          <ProductInfoSummary :product="product" variant="detailed" />

          <StockQuantityField
            v-model="stockInput"
            input-id="table-stock-qty"
            label="New stock quantity"
            aria-label="New stock quantity for selected product"
            :disabled="saving"
            :show-validation="showValidation"
            :validation-message="validationMessage"
            @submit="onSubmit"
          />

          <StockFormError :message="error" />
        </div>

        <div class="modal-footer stock-modal__footer">
          <StockModalActions
            :saving="saving"
            :save-disabled="!isValid"
            @cancel="requestClose"
            @save="onSubmit"
          />
        </div>
      </div>
    </div>
  </div>
</template>
