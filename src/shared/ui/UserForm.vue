<template>
  <v-form ref="formRef" v-model="formValid" @submit.prevent="handleSubmit">
    <v-text-field
      v-model="formData.fullName"
      :rules="userValidationRules.fullName"
      label="ФИО *"
      required
      variant="outlined"
    />

    <v-text-field
      v-model="formData.dateOfBirth"
      :rules="userValidationRules.dateOfBirth"
      label="Дата рождения *"
      required
      type="date"
      variant="outlined"
    />

    <v-text-field
      v-model="formData.email"
      :rules="userValidationRules.email"
      label="Email *"
      required
      type="email"
      variant="outlined"
    />

    <v-text-field
      v-model="formData.phone"
      :rules="userValidationRules.phone"
      label="Телефон *"
      placeholder="+7-999-123-45-67"
      required
      variant="outlined"
      @input="formatPhone"
    />

    <div class="d-flex gap-2 mt-4">
      <v-btn
        :disabled="!formValid"
        :loading="loading"
        color="primary"
        type="submit"
      >
        {{ submitLabel }}
      </v-btn>
      <v-btn variant="outlined" @click="$emit('cancel')">
        Отмена
      </v-btn>
    </div>
  </v-form>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'
import type { UserFormData } from '~/src/shared/types'
import { sanitizeEmail, sanitizePhone, sanitizeText, userValidationRules } from '~/src/shared/lib'

interface Props {
  initialData?: UserFormData
  submitLabel?: string
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  submitLabel: 'Сохранить',
  loading: false,
})

const emit = defineEmits<{
  submit: [data: UserFormData]
  cancel: []
}>()

const formRef = ref()
const formValid = ref(false)

const formData = ref<UserFormData>({
  fullName: '',
  dateOfBirth: '',
  email: '',
  phone: '',
})

const formatPhone = (event: Event) => {
  const input = event.target as HTMLInputElement
  let value = input.value.replace(/\D/g, '')

  if (value.length > 0 && value[0] !== '7') {
    value = '7' + value
  }

  if (value.length > 11) {
    value = value.substring(0, 11)
  }

  let formatted = ''
  if (value.length > 0) {
    formatted = '+7'
    if (value.length > 1) {
      formatted += '-' + value.substring(1, 4)
    }
    if (value.length > 4) {
      formatted += '-' + value.substring(4, 7)
    }
    if (value.length > 7) {
      formatted += '-' + value.substring(7, 9)
    }
    if (value.length > 9) {
      formatted += '-' + value.substring(9, 11)
    }
  }

  formData.value.phone = formatted
}

watch(
  () => props.initialData,
  newData => {
    if (newData) {
      formData.value = { ...newData }
    }
  },
  { immediate: true }
)

const handleSubmit = async () => {
  const { valid } = await formRef.value.validate()
  if (valid) {
    const sanitizedData: UserFormData = {
      fullName: sanitizeText(formData.value.fullName),
      dateOfBirth: formData.value.dateOfBirth, // Date inputs are safe
      email: sanitizeEmail(formData.value.email),
      phone: sanitizePhone(formData.value.phone),
    }
    emit('submit', sanitizedData)
  }
}
</script>
