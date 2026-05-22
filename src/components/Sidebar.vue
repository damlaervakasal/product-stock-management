<script setup>
import { RouterLink } from 'vue-router'
import { SIDEBAR_ITEMS } from '../constants/product'

defineProps({
  collapsed: { type: Boolean, default: false },
  mobileOpen: { type: Boolean, default: false },
})

const emit = defineEmits(['toggle-collapse', 'close-mobile'])
</script>

<template>
  <div
    class="app-sidebar__overlay"
    :class="{ show: mobileOpen }"
    aria-hidden="true"
    @click="emit('close-mobile')"
  />

  <aside
    class="app-sidebar"
    :class="{
      'app-sidebar--collapsed': collapsed,
      'app-sidebar--mobile-open': mobileOpen,
    }"
    aria-label="Main navigation"
  >
    <RouterLink
      to="/inventory"
      class="app-sidebar__brand"
      aria-label="Forsid Stock Management"
      @click="emit('close-mobile')"
    >
      <span class="app-sidebar__abbr" aria-hidden="true">FSM</span>
      <span class="app-sidebar__name">Forsid Stock Management</span>
    </RouterLink>

    <nav class="app-sidebar__nav">
      <ul class="sidebar-nav">
        <li v-for="item in SIDEBAR_ITEMS" :key="item.id" class="sidebar-nav__item">
          <RouterLink
            :to="item.to"
            class="sidebar-nav__link"
            active-class="sidebar-nav__link--active"
            @click="emit('close-mobile')"
          >
            <span class="sidebar-nav__icon-wrap">
              <i :class="['bi', item.icon]" aria-hidden="true" />
            </span>
            <span class="sidebar-nav__label">{{ item.label }}</span>
          </RouterLink>
        </li>
      </ul>
    </nav>

    <button
      type="button"
      class="app-sidebar__toggle"
      :aria-label="collapsed ? 'Expand sidebar' : 'Collapse sidebar'"
      @click="emit('toggle-collapse')"
    >
      <i :class="['bi', collapsed ? 'bi-chevron-right' : 'bi-chevron-left']" />
      <span v-if="!collapsed">Collapse</span>
    </button>
  </aside>
</template>
