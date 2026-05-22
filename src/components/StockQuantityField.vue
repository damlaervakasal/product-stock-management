<script setup>
defineProps({
  inputId: { type: String, required: true },
  label: { type: String, default: 'New stock quantity' },
  ariaLabel: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
  showValidation: { type: Boolean, default: false },
  validationMessage: { type: String, default: '' },
  size: {
    type: String,
    default: 'default',
    validator: (v) => ['default', 'large'].includes(v),
  },
})

const model = defineModel({ type: [Number, String], default: 0 })

const emit = defineEmits(['blur', 'submit'])
</script>

<template>
  <div class="stock-quantity-field">
    <label class="stock-quantity-field__label" :for="inputId">
      {{ label }}
    </label>
    <input
      :id="inputId"
      v-model.number="model"
      type="number"
      class="stock-quantity-field__input"
      :class="{
        'stock-quantity-field__input--large': size === 'large',
        'is-invalid': showValidation,
      }"
      min="0"
      step="1"
      inputmode="numeric"
      :aria-label="ariaLabel || label"
      :disabled="disabled"
      :aria-invalid="showValidation"
      :aria-describedby="showValidation ? `${inputId}-error` : undefined"
      @blur="emit('blur')"
      @keydown.enter.prevent="emit('submit')"
    />
    <div
      v-if="showValidation"
      :id="`${inputId}-error`"
      class="stock-quantity-field__error"
      role="alert"
    >
      {{ validationMessage }}
    </div>
  </div>
</template>
