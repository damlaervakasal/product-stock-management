<script setup>
import { computed } from 'vue'
import { formatNotificationTime } from '../utils/formatNotificationTime'
import { NOTIFICATION_TYPE } from '../constants/notifications'

const props = defineProps({
  notification: { type: Object, required: true },
})

const timeMeta = computed(() =>
  formatNotificationTime(props.notification.createdAt),
)

const iconClass = computed(() => {
  if (props.notification.type === NOTIFICATION_TYPE.STOCK_UPDATED) {
    return 'bi-check-circle-fill notification-item__icon--success'
  }
  return 'bi-info-circle-fill'
})
</script>

<template>
  <li
    class="notification-item"
    :class="{ 'notification-item--unread': !notification.read }"
  >
    <span class="notification-item__icon" aria-hidden="true">
      <i :class="['bi', iconClass]" />
    </span>
    <div class="notification-item__body">
      <p class="notification-item__message">{{ notification.message }}</p>
      <div class="notification-item__meta">
        <span class="notification-item__time">{{ timeMeta.time }}</span>
        <span class="notification-item__day">{{ timeMeta.day }}</span>
        <span class="notification-item__date">{{ timeMeta.date }}</span>
      </div>
    </div>
  </li>
</template>
