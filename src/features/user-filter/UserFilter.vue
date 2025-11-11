<template>
  <v-card class="mb-4">
    <v-card-text>
      <v-text-field
        :model-value="modelValue"
        label="Поиск по всем полям"
        prepend-inner-icon="mdi-magnify"
        clearable
        variant="outlined"
        density="comfortable"
        hide-details
        @update:model-value="$emit('update:modelValue', $event)"
      />
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
defineProps<{
  modelValue: string
}>()

defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>
