export type NotificationType = 'success' | 'error' | 'info' | 'warning'

export interface Notification {
  message: string
  type: NotificationType
  visible: boolean
}

export const useNotification = () => {
  const notification = useState<Notification>('notification', () => ({
    message: '',
    type: 'success' as NotificationType,
    visible: false,
  }))

  const showNotification = (message: string, type: NotificationType = 'success') => {
    notification.value = {
      message,
      type,
      visible: true,
    }
  }

  const hideNotification = () => {
    notification.value.visible = false
  }

  const showSuccess = (message: string) => {
    showNotification(message, 'success')
  }

  const showError = (message: string) => {
    showNotification(message, 'error')
  }

  const showInfo = (message: string) => {
    showNotification(message, 'info')
  }

  const showWarning = (message: string) => {
    showNotification(message, 'warning')
  }

  return {
    notification,
    showNotification,
    hideNotification,
    showSuccess,
    showError,
    showInfo,
    showWarning,
  }
}
