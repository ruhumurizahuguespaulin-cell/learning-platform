<template>
  <router-view />
  <div id="toast-container">
    <div v-for="t in store.toasts" :key="t.id" :class="['toast', t.type]">
      {{ t.msg }}
    </div>
  </div>
</template>

<script setup>
import { useAppStore } from './store/app'
const store = useAppStore()
</script>
