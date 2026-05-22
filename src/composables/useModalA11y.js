import { watch, nextTick } from 'vue'
import { Modal } from 'bootstrap'

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ')

function getFocusableElements(container) {
  return [...container.querySelectorAll(FOCUSABLE_SELECTOR)].filter(
    (el) => !el.hasAttribute('disabled') && el.getAttribute('aria-hidden') !== 'true',
  )
}

export function useModalA11y(modalElRef, { open, saving, initialFocusId, onRequestClose }) {
  let modalInstance = null
  let previousActiveElement = null

  function trapFocus(event) {
    if (event.key !== 'Tab' || !modalElRef.value) return

    const focusable = getFocusableElements(modalElRef.value)
    if (!focusable.length) return

    const first = focusable[0]
    const last = focusable[focusable.length - 1]

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  function applyModalConfig() {
    if (!modalInstance) return
    const isSaving = saving.value
    modalInstance._config.keyboard = !isSaving
    modalInstance._config.backdrop = isSaving ? 'static' : true
  }

  function focusInitial() {
    const id = initialFocusId?.value
    const target = id ? document.getElementById(id) : null
    const focusable = modalElRef.value
      ? getFocusableElements(modalElRef.value)
      : []
    const el = target || focusable[0]
    el?.focus()
  }

  async function showModal() {
    await nextTick()
    if (!modalElRef.value) return

    if (!modalInstance) {
      modalInstance = new Modal(modalElRef.value, {
        backdrop: true,
        keyboard: true,
      })

      modalElRef.value.addEventListener('hide.bs.modal', (event) => {
        if (saving.value) {
          event.preventDefault()
          return
        }
        onRequestClose?.()
      })

      modalElRef.value.addEventListener('hidden.bs.modal', () => {
        document.removeEventListener('keydown', trapFocus)
        if (previousActiveElement && typeof previousActiveElement.focus === 'function') {
          previousActiveElement.focus()
        }
      })
    }

    applyModalConfig()
    previousActiveElement = document.activeElement
    modalInstance.show()
    await nextTick()
    document.addEventListener('keydown', trapFocus)
    focusInitial()
  }

  function hideModal() {
    modalInstance?.hide()
  }

  watch(open, (isOpen) => {
    if (isOpen) showModal()
    else hideModal()
  })

  watch(saving, applyModalConfig)

  watch(initialFocusId, () => {
    if (open.value) focusInitial()
  })

  return { showModal, hideModal }
}
