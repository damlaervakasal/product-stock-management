import { useNotifications } from './useNotifications'

export function useToast() {
  const notifications = useNotifications()

  return {
    visible: notifications.toastVisible,
    message: notifications.toastMessage,
    show: notifications.showEphemeral,
    hide: notifications.hideToast,
  }
}
