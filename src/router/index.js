import { createRouter, createWebHistory } from 'vue-router'
import AppLayout from '../layouts/AppLayout.vue'

const routes = [
  {
    path: '/',
    component: AppLayout,
    children: [
      { path: '', redirect: '/inventory' },
      {
        path: 'inventory',
        name: 'inventory',
        component: () => import('../pages/ProductStockPage.vue'),
        meta: { navId: 'inventory', title: 'Inventory' },
      },
      {
        path: 'dashboard',
        name: 'dashboard',
        component: () => import('../pages/PlaceholderPage.vue'),
        meta: { navId: 'dashboard', title: 'Dashboard' },
      },
      {
        path: 'orders',
        name: 'orders',
        component: () => import('../pages/PlaceholderPage.vue'),
        meta: { navId: 'orders', title: 'Orders' },
      },
      {
        path: 'suppliers',
        name: 'suppliers',
        component: () => import('../pages/PlaceholderPage.vue'),
        meta: { navId: 'suppliers', title: 'Suppliers' },
      },
      {
        path: 'analytics',
        name: 'analytics',
        component: () => import('../pages/PlaceholderPage.vue'),
        meta: { navId: 'analytics', title: 'Analytics' },
      },
      {
        path: 'settings',
        name: 'settings',
        component: () => import('../pages/PlaceholderPage.vue'),
        meta: { navId: 'settings', title: 'Settings' },
      },
      { path: '/:pathMatch(.*)*', redirect: '/inventory' },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
