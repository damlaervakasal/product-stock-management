import { ref, computed } from 'vue'
import { formatStockUpdateToast } from '../utils/toastMessages'
import {
  NOTIFICATIONS_MAX_ITEMS,
  NOTIFICATIONS_STORAGE_KEY,
  NOTIFICATION_TYPE,
} from '../constants/notifications'

const items = ref([])
const toastVisible = ref(false)
const toastMessage = ref('')
let hideTimer = null
let hydrated = false

function createId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  return `n-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

function loadFromStorage() {
  if (hydrated || typeof localStorage === 'undefined') return
  hydrated = true
  try {
    const raw = localStorage.getItem(NOTIFICATIONS_STORAGE_KEY)
    if (!raw) return
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return
    items.value = parsed
      .filter((n) => n && typeof n.message === 'string' && n.createdAt)
      .slice(0, NOTIFICATIONS_MAX_ITEMS)
  } catch {
    items.value = []
  }
}

function persist() {
  try {
    localStorage.setItem(
      NOTIFICATIONS_STORAGE_KEY,
      JSON.stringify(items.value.slice(0, NOTIFICATIONS_MAX_ITEMS)),
    )
  } catch {}
}

function flashToast(message, duration = 4000) {
  toastMessage.value = message
  toastVisible.value = true
  clearTimeout(hideTimer)
  hideTimer = setTimeout(() => {
    toastVisible.value = false
  }, duration)
}

function pushNotification(entry) {
  loadFromStorage()
  items.value = [entry, ...items.value].slice(0, NOTIFICATIONS_MAX_ITEMS)
  persist()
}

export function useNotifications() {
  loadFromStorage()

  const unreadCount = computed(
    () => items.value.filter((n) => !n.read).length,
  )

  const sortedItems = computed(() =>
    [...items.value].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
    ),
  )

  function notifyStockUpdate(product) {
    const message = formatStockUpdateToast(product)
    pushNotification({
      id: createId(),
      type: NOTIFICATION_TYPE.STOCK_UPDATED,
      message,
      createdAt: new Date().toISOString(),
      read: false,
      meta: product
        ? {
            productId: product.id,
            sku: product.sku,
            name: product.name,
          }
        : {},
    })
    flashToast(message)
  }

  function showEphemeral(message, duration = 4000) {
    flashToast(message, duration)
  }

  function markAllRead() {
    if (!unreadCount.value) return
    items.value = items.value.map((n) => ({ ...n, read: true }))
    persist()
  }

  function clearAll() {
    items.value = []
    persist()
  }

  function hideToast() {
    toastVisible.value = false
    clearTimeout(hideTimer)
  }

  return {
    items: sortedItems,
    unreadCount,
    toastVisible,
    toastMessage,
    notifyStockUpdate,
    showEphemeral,
    markAllRead,
    clearAll,
    hideToast,
  }
}
