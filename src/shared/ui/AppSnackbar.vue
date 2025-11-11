<template>
  <v-snackbar
    v-model="notification.visible"
    :color="color"
    :timeout="timeout"
    location="top right"
  >
    {{ notification.message }}
    <template #actions>
      <v-btn variant="text" @click="hideNotification">
        Закрыть
      </v-btn>
    </template>
  </v-snackbar>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useNotification } from '~/composables/useNotification'

const { notification, hideNotification } = useNotification()

defineProps<{
  timeout?: number
}>()

const color = computed(() => {
  switch (notification.value.type) {
    case 'success':
      return 'success'
    case 'error':
      return 'error'
    case 'warning':
      return 'warning'
    case 'info':
      return 'info'
    default:
      return 'info'
  }
})
</script>
