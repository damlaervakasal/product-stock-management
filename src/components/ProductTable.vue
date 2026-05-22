<script setup>
import { PRODUCT_STATUS } from '../constants/product'
import {
  formatDate,
  formatPrice,
  getProductImageUrl,
  getRowClasses,
  getStockLevel,
} from '../utils/productHelpers'

defineProps({
  products: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false },
  skeletonRows: { type: Number, default: 5 },
})

const emit = defineEmits(['edit-stock'])

function statusBadge(product) {
  if (product.status === PRODUCT_STATUS.INACTIVE) {
    return { class: 'status-badge--inactive', label: 'Inactive' }
  }
  return { class: 'status-badge--active', label: 'Active' }
}

function stockBadge(product) {
  const level = getStockLevel(product)
  if (level === 'out_of_stock') return { class: 'status-badge--out', label: 'Out of stock' }
  if (level === 'low_stock') return { class: 'status-badge--low', label: 'Low stock' }
  return null
}

function stockQtyClass(product) {
  const level = getStockLevel(product)
  if (level === 'out_of_stock') return 'stock-qty--zero'
  if (level === 'low_stock') return 'stock-qty--low'
  return ''
}
</script>

<template>
  <div class="inventory-table-wrap">
    <table class="inventory-table">
      <thead>
        <tr>
          <th scope="col">Product name</th>
          <th scope="col" class="col-sku-desktop">SKU</th>
          <th scope="col" class="col-price col-optional">Price</th>
          <th scope="col" class="col-stock">Stock quantity</th>
          <th scope="col" class="col-optional">Status</th>
          <th scope="col" class="col-optional">Last updated</th>
          <th scope="col" class="col-actions">Actions</th>
        </tr>
      </thead>
      <tbody v-if="loading">
        <tr v-for="n in skeletonRows" :key="n" class="skeleton-row">
          <td>
            <div class="product-cell">
              <div class="skeleton skeleton--thumb" />
              <div class="flex-grow-1">
                <div class="skeleton skeleton--text mb-2" style="width: 70%" />
                <div class="skeleton skeleton--text" style="width: 40%" />
              </div>
            </div>
          </td>
          <td class="col-sku-desktop"><div class="skeleton skeleton--text" style="width: 60%" /></td>
          <td class="col-price col-optional"><div class="skeleton skeleton--text ms-auto" style="width: 50%" /></td>
          <td class="col-stock"><div class="skeleton skeleton--text ms-auto" style="width: 30%" /></td>
          <td class="col-optional"><div class="skeleton skeleton--text" style="width: 55%" /></td>
          <td class="col-optional"><div class="skeleton skeleton--text" style="width: 80%" /></td>
          <td class="col-actions">
            <div class="skeleton skeleton--text ms-auto" style="width: 7rem; height: 2rem" />
          </td>
        </tr>
      </tbody>
      <tbody v-else>
        <tr
          v-for="product in products"
          :key="product.id"
          :class="getRowClasses(product)"
        >
          <td data-label="Product name">
            <div class="product-cell">
              <img
                :src="getProductImageUrl(product)"
                :alt="product.name"
                class="product-cell__thumb"
                width="40"
                height="40"
                loading="lazy"
              />
              <div>
                <span class="product-cell__name">{{ product.name }}</span>
                <span class="product-cell__sku d-md-none">{{ product.sku }}</span>
              </div>
            </div>
          </td>
          <td data-label="SKU" class="col-sku-desktop">
            <span class="product-cell__sku">{{ product.sku }}</span>
          </td>
          <td data-label="Price" class="col-price col-optional">{{ formatPrice(product.price) }}</td>
          <td data-label="Stock" class="col-stock">
            <span class="stock-qty" :class="stockQtyClass(product)">
              {{ product.stockQuantity }}
            </span>
            <span
              v-if="stockBadge(product)"
              class="status-badge ms-2"
              :class="stockBadge(product).class"
            >
              {{ stockBadge(product).label }}
            </span>
          </td>
          <td data-label="Status" class="col-optional">
            <span class="status-badge" :class="statusBadge(product).class">
              {{ statusBadge(product).label }}
            </span>
          </td>
          <td data-label="Last updated" class="col-optional">{{ formatDate(product.lastUpdated) }}</td>
          <td data-label="Actions" class="col-actions">
            <button
              type="button"
              class="btn-stock-update"
              :aria-label="`Stock update for ${product.name}`"
              @click="emit('edit-stock', product)"
            >
              <i class="bi bi-pencil-square btn-stock-update__icon" aria-hidden="true" />
              <span class="btn-stock-update__label">Edit Stock</span>
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
