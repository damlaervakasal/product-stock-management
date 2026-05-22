export const PRODUCT_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
}

export const STOCK_FILTER = {
  IN_STOCK: 'in_stock',
  OUT_OF_STOCK: 'out_of_stock',
}

export const DEFAULT_PAGE_SIZE = 10
export const DEBOUNCE_MS = 400
export const LOW_STOCK_THRESHOLD = 5

export const STATUS_OPTIONS = [
  { value: '', label: 'All statuses' },
  { value: PRODUCT_STATUS.ACTIVE, label: 'Active' },
  { value: PRODUCT_STATUS.INACTIVE, label: 'Inactive' },
]

export const STOCK_OPTIONS = [
  { value: '', label: 'All stock levels' },
  { value: STOCK_FILTER.IN_STOCK, label: 'In Stock' },
  { value: STOCK_FILTER.OUT_OF_STOCK, label: 'Out of Stock' },
]

export const SIDEBAR_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'bi-grid-1x2', to: '/dashboard' },
  { id: 'inventory', label: 'Inventory', icon: 'bi-box-seam', to: '/inventory' },
  { id: 'orders', label: 'Orders', icon: 'bi-cart3', to: '/orders' },
  { id: 'suppliers', label: 'Suppliers', icon: 'bi-truck', to: '/suppliers' },
  { id: 'analytics', label: 'Analytics', icon: 'bi-bar-chart-line', to: '/analytics' },
  { id: 'settings', label: 'Settings', icon: 'bi-gear', to: '/settings' },
]
