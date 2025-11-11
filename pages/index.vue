<template>
  <v-container fluid>
    <UserFilter v-model="searchFilter" />

    <UserTable
      :users="userStore.users"
      :filter="searchFilter"
      @create="navigateToCreate"
      @edit="openEditDialog"
      @delete="openDeleteDialog"
    />

    <UserEditDialog
      v-model="editDialog"
      :user="selectedUser"
      :loading="editLoading"
      @submit="handleEdit"
    />

    <UserDeleteDialog
      v-model="deleteDialog"
      :user="selectedUser"
      :loading="deleteLoading"
      @confirm="handleDelete"
    />
  </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '~/src/entities/user/model'
import type { User, UserFormData } from '~/src/shared/types'
import { useNotification } from '~/composables/useNotification'
import UserTable from '~/src/entities/user/ui/UserTable.vue'
import UserFilter from '~/src/features/user-filter/UserFilter.vue'
import UserEditDialog from '~/src/features/user-edit/UserEditDialog.vue'
import UserDeleteDialog from '~/src/features/user-delete/UserDeleteDialog.vue'

const router = useRouter()
const userStore = useUserStore()
const { showSuccess, showError } = useNotification()

const searchFilter = ref('')
const editDialog = ref(false)
const deleteDialog = ref(false)
const selectedUser = ref<User | null>(null)
const editLoading = ref(false)
const deleteLoading = ref(false)

const navigateToCreate = () => {
  router.push('/create')
}

const openEditDialog = (user: User) => {
  selectedUser.value = user
  editDialog.value = true
}

const openDeleteDialog = (user: User) => {
  selectedUser.value = user
  deleteDialog.value = true
}

const handleEdit = (id: string, data: UserFormData) => {
  editLoading.value = true
  try {
    const success = userStore.updateUser(id, data)
    if (success) {
      showSuccess('Пользователь успешно обновлен')
      editDialog.value = false
      selectedUser.value = null
    } else {
      showError('Не удалось обновить пользователя')
    }
  } catch (error) {
    console.error('Failed to update user:', error)
    showError(error instanceof Error ? error.message : 'Произошла ошибка при обновлении')
  } finally {
    editLoading.value = false
  }
}

const handleDelete = (id: string) => {
  deleteLoading.value = true
  try {
    const success = userStore.deleteUser(id)
    if (success) {
      showSuccess('Пользователь успешно удален')
      deleteDialog.value = false
      selectedUser.value = null
    } else {
      showError('Не удалось удалить пользователя')
    }
  } catch (error) {
    console.error('Failed to delete user:', error)
    showError(error instanceof Error ? error.message : 'Произошла ошибка при удалении')
  } finally {
    deleteLoading.value = false
  }
}
</script>
