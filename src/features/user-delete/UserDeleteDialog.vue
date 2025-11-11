<template>
  <v-dialog :model-value="modelValue" max-width="500" @update:model-value="$emit('update:modelValue', $event)">
    <v-card>
      <v-card-title class="text-h5 pa-4">
        Подтверждение удаления
      </v-card-title>

      <v-card-text class="px-4">
        Вы действительно хотите удалить пользователя
        <strong>{{ user?.fullName }}</strong>?
        <br>
        Это действие нельзя отменить.
      </v-card-text>

      <v-card-actions class="px-4 pb-4">
        <v-spacer />
        <v-btn variant="outlined" @click="handleCancel">
          Отмена
        </v-btn>
        <v-btn color="error" :loading="loading" @click="handleDelete">
          Удалить
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import type { User } from '~/src/shared/types'

interface Props {
  modelValue: boolean
  user: User | null
  loading?: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  confirm: [id: string]
}>()

const handleDelete = () => {
  if (props.user?.id) {
    emit('confirm', props.user.id)
  }
}

const handleCancel = () => {
  emit('update:modelValue', false)
}
</script>
