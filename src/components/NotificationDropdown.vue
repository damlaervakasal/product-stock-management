<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useNotifications } from '../composables/useNotifications'
import { NOTIFICATIONS_VISIBLE_ITEMS } from '../constants/notifications'
import NotificationItem from './NotificationItem.vue'

const emit = defineEmits(['open', 'close'])

const {
  items,
  unreadCount,
  markAllRead,
  clearAll,
} = useNotifications()

const open = ref(false)
const menuRef = ref(null)

const badgeLabel = computed(() => {
  const n = unreadCount.value
  if (n <= 0) return null
  return n > 9 ? '9+' : String(n)
})

function close() {
  if (!open.value) return
  open.value = false
  emit('close')
}

function toggle(event) {
  event.stopPropagation()
  if (open.value) {
    close()
    return
  }
  open.value = true
  markAllRead()
  emit('open')
}

function onMarkAllRead() {
  markAllRead()
}

function onClearAll() {
  clearAll()
}

function onDocumentClick(event) {
  if (!open.value || !menuRef.value) return
  if (!menuRef.value.contains(event.target)) close()
}

function onDocumentKeydown(event) {
  if (event.key === 'Escape') close()
}

onMounted(() => {
  document.addEventListener('click', onDocumentClick)
  document.addEventListener('keydown', onDocumentKeydown)
})

onUnmounted(() => {
  document.removeEventListener('click', onDocumentClick)
  document.removeEventListener('keydown', onDocumentKeydown)
})

defineExpose({ close })
</script>

<template>
  <div
    ref="menuRef"
    class="top-navbar__notif-menu"
    :class="{ show: open }"
  >
    <button
      type="button"
      class="top-navbar__icon-btn top-navbar__icon-btn--notif"
      :class="{ 'top-navbar__icon-btn--active': open }"
      :aria-expanded="open"
      aria-haspopup="true"
      aria-label="Notifications"
      @click="toggle"
    >
      <i class="bi bi-bell" />
      <span
        v-if="badgeLabel"
        class="top-navbar__notif-badge"
        aria-hidden="true"
      >
        {{ badgeLabel }}
      </span>
    </button>

    <div
      class="top-navbar__notif-panel"
      :class="{ show: open }"
      role="region"
      aria-label="Notification history"
    >
      <div class="top-navbar__notif-header">
        <h2 class="top-navbar__notif-title">Notifications</h2>
        <div class="top-navbar__notif-actions">
          <button
            v-if="unreadCount > 0"
            type="button"
            class="top-navbar__notif-action"
            @click="onMarkAllRead"
          >
            Mark all read
          </button>
          <button
            v-if="items.length > 0"
            type="button"
            class="top-navbar__notif-action"
            @click="onClearAll"
          >
            Clear
          </button>
        </div>
      </div>

      <ul
        v-if="items.length > 0"
        class="top-navbar__notif-list"
        :style="{
          '--notif-visible-items': NOTIFICATIONS_VISIBLE_ITEMS,
        }"
        role="list"
      >
        <NotificationItem
          v-for="notification in items"
          :key="notification.id"
          :notification="notification"
        />
      </ul>

      <p v-else class="top-navbar__notif-empty" role="status">
        No notifications yet. Stock updates will appear here.
      </p>
    </div>
  </div>
</template>
