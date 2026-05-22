<script setup>
defineProps({
  product: { type: Object, required: true },
  variant: {
    type: String,
    default: 'detailed',
    validator: (v) => ['detailed', 'compact'].includes(v),
  },
})
</script>

<template>
  <div
    class="product-info-summary"
    :class="`product-info-summary--${variant}`"
  >
    <template v-if="variant === 'detailed'">
      <div class="product-info-summary__row">
        <span class="product-info-summary__label">Product Name</span>
        <span class="product-info-summary__value">{{ product.name }}</span>
      </div>
      <div class="product-info-summary__row">
        <span class="product-info-summary__label">SKU</span>
        <span class="product-info-summary__value product-info-summary__value--mono">
          {{ product.sku }}
        </span>
      </div>
      <div class="product-info-summary__row">
        <span class="product-info-summary__label">Current Stock Quantity</span>
        <span class="product-info-summary__value product-info-summary__value--qty">
          {{ product.stockQuantity }}
        </span>
      </div>
    </template>

    <template v-else>
      <span class="product-info-summary__name">{{ product.name }}</span>
      <code class="product-info-summary__sku">{{ product.sku }}</code>
      <span class="product-info-summary__stock-hint">
        Current stock: <strong>{{ product.stockQuantity }}</strong>
      </span>
    </template>
  </div>
</template>
