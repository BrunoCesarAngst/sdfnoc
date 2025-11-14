<script setup lang="ts">
import { RouterView, useRoute } from "vue-router";
import AppLayout from "./components/AppLayout.vue";

const route = useRoute();
</script>

<template>
  <div class="min-h-screen w-screen flex flex-col">
    <AppLayout>
      <RouterView :key="route.path" />
    </AppLayout>
  </div>
</template>
