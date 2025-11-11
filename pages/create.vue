<template>
  <v-container>
    <v-card class="mx-auto" max-width="800">
      <v-card-title class="text-h5 pa-4">
        <v-btn icon="mdi-arrow-left" variant="text" @click="navigateBack" />
        Создать нового пользователя
      </v-card-title>

      <v-card-text class="px-4 pb-4">
        <UserForm
          submit-label="Создать"
          :loading="createLoading"
          @submit="handleCreate"
          @cancel="navigateBack"
        />
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '~/src/entities/user/model'
import type { UserFormData } from '~/src/shared/types'
import { useNotification } from '~/composables/useNotification'
import UserForm from '~/src/shared/ui/UserForm.vue'

const router = useRouter()
const userStore = useUserStore()
const { showSuccess, showError } = useNotification()

const createLoading = ref(false)

const navigateBack = () => {
  router.push('/')
}

const handleCreate = (data: UserFormData) => {
  createLoading.value = true
  try {
    const newUser = userStore.createUser(data)
    if (newUser) {
      showSuccess('Пользователь успешно создан')
      navigateBack()
    } else {
      showError('Не удалось создать пользователя')
    }
  } catch (error) {
    console.error('Failed to create user:', error)
    showError(error instanceof Error ? error.message : 'Произошла ошибка при создании')
  } finally {
    createLoading.value = false
  }
}
</script>
