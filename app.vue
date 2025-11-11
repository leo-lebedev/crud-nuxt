<template>
  <v-app>
    <v-main>
      <NuxtPage />
    </v-main>
    <AppSnackbar :timeout="3000" />
  </v-app>
</template>

<script setup lang="ts">
import AppSnackbar from '~/src/shared/ui/AppSnackbar.vue'
</script>
