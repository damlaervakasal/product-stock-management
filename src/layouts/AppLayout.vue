<script setup>
import { ref, provide, onMounted, onUnmounted } from 'vue'
import Sidebar from '../components/Sidebar.vue'

const sidebarCollapsed = ref(false)
const sidebarMobileOpen = ref(false)

function openMobileMenu() {
  sidebarMobileOpen.value = true
}

function closeMobileMenu() {
  sidebarMobileOpen.value = false
}

provide('openSidebarMobile', openMobileMenu)

function handleResize() {
  if (window.innerWidth >= 992) sidebarMobileOpen.value = false
}

onMounted(() => {
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})
</script>

<template>
  <div class="app-shell">
    <Sidebar
      :collapsed="sidebarCollapsed"
      :mobile-open="sidebarMobileOpen"
      @toggle-collapse="sidebarCollapsed = !sidebarCollapsed"
      @close-mobile="closeMobileMenu"
    />

    <div
      class="app-main"
      :class="{ 'app-main--sidebar-collapsed': sidebarCollapsed }"
    >
      <router-view />
    </div>
  </div>
</template>
