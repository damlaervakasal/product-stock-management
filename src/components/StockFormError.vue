<script setup>
defineProps({
  message: { type: String, default: null },
})
</script>

<template>
  <p v-if="message" class="stock-form-error" role="alert">
    <i class="bi bi-exclamation-circle" aria-hidden="true" />
    {{ message }}
  </p>
</template>
