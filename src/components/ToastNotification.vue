<script setup>
import { useNotifications } from '../composables/useNotifications'

const { toastVisible: visible, toastMessage: message, hideToast: hide } =
  useNotifications()
</script>

<template>
  <Teleport to="body">
    <Transition name="toast-fade">
      <div
        v-if="visible"
        class="app-toast"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        <div class="app-toast__inner">
          <span class="app-toast__icon" aria-hidden="true">
            <i class="bi bi-check-circle-fill" />
          </span>
          <p class="app-toast__message">{{ message }}</p>
          <button
            type="button"
            class="app-toast__close"
            aria-label="Dismiss notification"
            @click="hide"
          >
            <i class="bi bi-x-lg" />
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
