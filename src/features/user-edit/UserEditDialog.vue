<template>
  <v-dialog :model-value="modelValue" max-width="600" @update:model-value="$emit('update:modelValue', $event)">
    <v-card>
      <v-card-title class="text-h5 pa-4">
        Редактировать пользователя
      </v-card-title>

      <v-card-text class="px-4 pb-4">
        <UserForm
          v-if="user"
          :initial-data="user"
          submit-label="Сохранить изменения"
          :loading="loading"
          @submit="handleSubmit"
          @cancel="handleCancel"
        />
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import type { User, UserFormData } from '~/src/shared/types'
import UserForm from '~/src/shared/ui/UserForm.vue'

interface Props {
  modelValue: boolean
  user: User | null
  loading?: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  submit: [id: string, data: UserFormData]
}>()

const handleSubmit = (data: UserFormData) => {
  if (props.user?.id) {
    emit('submit', props.user.id, data)
  }
}

const handleCancel = () => {
  emit('update:modelValue', false)
}
</script>
