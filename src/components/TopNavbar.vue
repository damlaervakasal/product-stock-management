<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { CURRENT_USER } from '../constants/user'
import NotificationDropdown from './NotificationDropdown.vue'

defineProps({
  search: { type: String, default: '' },
})

const emit = defineEmits(['update:search', 'open-menu', 'profile-settings', 'logout'])

const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(CURRENT_USER.avatarSeed)}`

const menuOpen = ref(false)
const userMenuRef = ref(null)
const notifDropdownRef = ref(null)

function toggleMenu(event) {
  event.stopPropagation()
  notifDropdownRef.value?.close()
  menuOpen.value = !menuOpen.value
}

function onNotificationsOpen() {
  closeMenu()
}

function closeMenu() {
  menuOpen.value = false
}

function onDocumentClick(event) {
  if (!menuOpen.value || !userMenuRef.value) return
  if (!userMenuRef.value.contains(event.target)) {
    closeMenu()
  }
}

function onDocumentKeydown(event) {
  if (event.key === 'Escape') closeMenu()
}

function onProfileSettings() {
  emit('profile-settings')
  closeMenu()
}

function onLogout() {
  emit('logout')
  closeMenu()
}

onMounted(() => {
  document.addEventListener('click', onDocumentClick)
  document.addEventListener('keydown', onDocumentKeydown)
})

onUnmounted(() => {
  document.removeEventListener('click', onDocumentClick)
  document.removeEventListener('keydown', onDocumentKeydown)
})
</script>

<template>
  <header class="top-navbar">
    <button
      type="button"
      class="top-navbar__menu-btn"
      aria-label="Open menu"
      @click="emit('open-menu')"
    >
      <i class="bi bi-list" />
    </button>

    <div class="top-navbar__search">
      <i class="bi bi-search top-navbar__search-icon" aria-hidden="true" />
      <input
        class="top-navbar__search-input"
        type="search"
        placeholder="Search products, SKU or commands..."
        autocomplete="off"
        :value="search"
        @input="emit('update:search', $event.target.value)"
      />
    </div>

    <div class="top-navbar__actions">
      <NotificationDropdown
        ref="notifDropdownRef"
        @open="onNotificationsOpen"
      />

      <div
        ref="userMenuRef"
        class="dropdown top-navbar__user-menu"
        :class="{ show: menuOpen }"
      >
        <button
          type="button"
          class="top-navbar__avatar-btn"
          :class="{ show: menuOpen }"
          :aria-expanded="menuOpen"
          aria-haspopup="true"
          aria-label="User account menu"
          @click="toggleMenu"
        >
          <img
            class="top-navbar__avatar"
            :src="avatarUrl"
            alt=""
            width="36"
            height="36"
          />
        </button>

        <div
          class="dropdown-menu dropdown-menu-end top-navbar__dropdown"
          :class="{ show: menuOpen }"
          role="menu"
        >
          <div class="top-navbar__dropdown-user" role="presentation">
            <img
              class="top-navbar__dropdown-avatar"
              :src="avatarUrl"
              alt=""
              width="40"
              height="40"
            />
            <div class="top-navbar__dropdown-identity">
              <span class="top-navbar__dropdown-name">{{ CURRENT_USER.name }}</span>
              <span class="top-navbar__dropdown-email">{{ CURRENT_USER.email }}</span>
            </div>
          </div>

          <div class="dropdown-divider" role="separator" />

          <button
            type="button"
            class="dropdown-item top-navbar__dropdown-item"
            role="menuitem"
            @click="onProfileSettings"
          >
            <i class="bi bi-person-gear" aria-hidden="true" />
            Profile Settings
          </button>
          <button
            type="button"
            class="dropdown-item top-navbar__dropdown-item top-navbar__dropdown-item--danger"
            role="menuitem"
            @click="onLogout"
          >
            <i class="bi bi-box-arrow-right" aria-hidden="true" />
            Logout
          </button>
        </div>
      </div>
    </div>
  </header>
</template>
