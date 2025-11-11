<template>
  <v-data-table
    :headers="headers"
    :items="filteredUsers"
    :items-per-page="itemsPerPage"
    :items-per-page-options="itemsPerPageOptions"
    class="elevation-1"
  >
    <template #top>
      <v-toolbar flat>
        <v-toolbar-title class="text-h6 font-weight-bold">
          Список пользователей
        </v-toolbar-title>
        <v-spacer />
        <v-btn color="primary" @click="$emit('create')">
          <v-icon left>
            mdi-plus
          </v-icon>
          Добавить пользователя
        </v-btn>
      </v-toolbar>
    </template>

    <template #[`item.actions`]="{ item }">
      <v-btn
        size="small"
        icon="mdi-pencil"
        variant="text"
        color="primary"
        @click="$emit('edit', item)"
      />
      <v-btn
        size="small"
        icon="mdi-delete"
        variant="text"
        color="error"
        @click="$emit('delete', item)"
      />
    </template>
  </v-data-table>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { User } from '~/src/shared/types'

interface Props {
  users: User[]
  filter?: string
}

const props = defineProps<Props>()

defineEmits<{
  create: []
  edit: [user: User]
  delete: [user: User]
}>()

const headers = [
  { title: 'ФИО', key: 'fullName', sortable: true },
  { title: 'Дата рождения', key: 'dateOfBirth', sortable: true },
  { title: 'Email', key: 'email', sortable: false },
  { title: 'Телефон', key: 'phone', sortable: false },
  { title: 'Действия', key: 'actions', sortable: false },
]

const itemsPerPage = 10
const itemsPerPageOptions = [
  { value: 10, title: '10' },
  { value: 25, title: '25' },
  { value: 50, title: '50' },
  { value: 100, title: '100' },
]

const filteredUsers = computed(() => {
  if (!props.filter) return props.users

  const searchTerm = props.filter.toLowerCase()
  return props.users.filter(user => {
    return (
      user.fullName.toLowerCase().includes(searchTerm) ||
      user.email.toLowerCase().includes(searchTerm) ||
      user.phone.toLowerCase().includes(searchTerm) ||
      user.dateOfBirth.includes(searchTerm)
    )
  })
})
</script>
