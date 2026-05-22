import { LOW_STOCK_THRESHOLD, PRODUCT_STATUS } from '../constants/product'

export function getProductImageUrl(product) {
  if (product.imageUrl) return product.imageUrl
  return `https://api.dicebear.com/7.x/shapes/svg?seed=${encodeURIComponent(product.id)}&backgroundColor=f1f5f9`
}

export function getStockLevel(product) {
  if (product.stockQuantity <= 0) return 'out_of_stock'
  if (product.stockQuantity <= LOW_STOCK_THRESHOLD) return 'low_stock'
  return 'in_stock'
}

export function getRowClasses(product) {
  return {
    'row--inactive': product.status === PRODUCT_STATUS.INACTIVE,
    'row--out-of-stock': product.stockQuantity === 0,
    'row--low-stock':
      product.stockQuantity > 0 && product.stockQuantity <= LOW_STOCK_THRESHOLD,
  }
}

export function formatPrice(value) {
  return Number(value).toLocaleString(undefined, { style: 'currency', currency: 'USD' })
}

export function formatDate(iso) {
  if (!iso) return '—'
  return new Date(iso).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
}
