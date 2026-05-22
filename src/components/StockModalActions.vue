<script setup>
defineProps({
  saving: { type: Boolean, default: false },
  saveDisabled: { type: Boolean, default: false },
  cancelLabel: { type: String, default: 'Cancel' },
  saveLabel: { type: String, default: 'Save Changes' },
})

const emit = defineEmits(['cancel', 'save'])
</script>

<template>
  <div class="stock-modal-actions">
    <button
      type="button"
      class="btn-outline-brand"
      :disabled="saving"
      @click="emit('cancel')"
    >
      {{ cancelLabel }}
    </button>
    <button
      type="button"
      class="btn-brand stock-modal-actions__save"
      :disabled="saveDisabled || saving"
      :aria-busy="saving"
      @click="emit('save')"
    >
      <span
        v-if="saving"
        class="spinner-border spinner-border-sm"
        role="status"
        aria-hidden="true"
      />
      <i v-else class="bi bi-check2" aria-hidden="true" />
      <span>{{ saving ? 'Saving…' : saveLabel }}</span>
    </button>
  </div>
</template>
