<template>
  <div class="animate-fade">
    <div class="page-header">
      <h2 class="page-title">Admin Panel 🛡️</h2>
    </div>
    <div v-if="store.currentUser?.role !== 'admin'" style="text-align:center;padding:3rem;color:var(--text-muted);">
      Access denied.
    </div>
    <div v-else class="card">
      <table style="width:100%;border-collapse:collapse;">
        <thead>
          <tr style="text-align:left;border-bottom:2px solid #e2e8f0;color:var(--text-muted);">
            <th style="padding:11px;">Name</th>
            <th style="padding:11px;">Email</th>
            <th style="padding:11px;">Role</th>
            <th style="padding:11px;">Quizzes</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="u in users" :key="u.email" style="border-bottom:1px solid #f1f5f9;">
            <td style="padding:11px;font-weight:500;">{{ u.name }}</td>
            <td style="padding:11px;color:var(--text-muted);">{{ u.email }}</td>
            <td style="padding:11px;">
              <span :style="`background:${u.role==='admin'?'#dbeafe':'#f1f5f9'};color:${u.role==='admin'?'#1e40af':'#475569'};padding:3px 8px;border-radius:6px;font-size:.7rem;font-weight:700;`">{{ u.role.toUpperCase() }}</span>
            </td>
            <td style="padding:11px;">{{ quizCount(u) }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAppStore } from '../store/app'

const store = useAppStore()
const users = computed(() => store.getUsers())
const results = computed(() => store.getResults())

function quizCount(u) {
  return results.value.filter(r => r.userEmail === u.email).length
}
</script>
