<template>
  <div id="app-container" style="display:flex;height:100vh;">
    <nav class="sidebar">
      <div class="sidebar-logo">
        <div class="logo" style="font-size:1.2rem;">🎨 SOD <span style="color:var(--primary)">Learn</span></div>
      </div>
      <div class="sidebar-nav">
        <div class="nav-sec-label">Learning</div>
        <div :class="['nav-item', isActive('dashboard')]" @click="go('dashboard')"><span class="nav-icon">📊</span>Dashboard</div>
        <div :class="['nav-item', isActive('courses')]" @click="go('courses')"><span class="nav-icon">📚</span>My Courses<span class="nav-badge">5</span></div>
        <div :class="['nav-item', isActive('achievements')]" @click="go('achievements')"><span class="nav-icon">🏆</span>Achievements</div>
        <div :class="['nav-item', isActive('progress')]" @click="go('progress')"><span class="nav-icon">📈</span>Progress</div>
        <div class="nav-sec-label" style="margin-top:6px;">Tools</div>
        <div :class="['nav-item', isActive('notes')]" @click="go('notes')"><span class="nav-icon">📝</span>My Notes</div>
        <div :class="['nav-item', isActive('calendar')]" @click="go('calendar')"><span class="nav-icon">📅</span>Calendar<span class="nav-badge g">3</span></div>
        <div :class="['nav-item', isActive('timer')]" @click="go('timer')"><span class="nav-icon">⏱️</span>Focus Timer</div>
        <div :class="['nav-item', isActive('resources')]" @click="go('resources')"><span class="nav-icon">🔗</span>Resources</div>
        <div :class="['nav-item', isActive('messages')]" @click="go('messages')"><span class="nav-icon">💬</span>Messages<span class="nav-badge o">2</span></div>
        <div class="nav-sec-label" style="margin-top:6px;">Account</div>
        <div :class="['nav-item', isActive('settings')]" @click="go('settings')"><span class="nav-icon">⚙️</span>Settings</div>
        <div v-if="store.currentUser?.role === 'admin'" :class="['nav-item', isActive('admin')]" @click="go('admin')"><span class="nav-icon">🛡️</span>Admin</div>
      </div>
      <div class="sidebar-user">
        <img src="https://picsum.photos/seed/user/50/50" style="width:34px;height:34px;border-radius:50%;object-fit:cover;">
        <div style="font-size:.84rem;flex:1;min-width:0;">
          <div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">{{ store.currentUser?.name }}</div>
          <div style="font-size:.7rem;color:var(--text-muted);">{{ store.currentUser?.role?.toUpperCase() }}</div>
        </div>
        <button @click="handleLogout" title="Logout" style="background:none;border:none;cursor:pointer;font-size:1rem;color:var(--text-muted);padding:4px;border-radius:8px;transition:.15s;" onmouseover="this.style.color='var(--danger)'" onmouseout="this.style.color='var(--text-muted)'">↪</button>
      </div>
    </nav>
    <main class="main-content">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { useRouter, useRoute } from 'vue-router'
import { useAppStore } from '../store/app'

const router = useRouter()
const route = useRoute()
const store = useAppStore()

function go(page) { router.push(`/app/${page}`) }
function isActive(page) { return route.path === `/app/${page}` ? 'active' : '' }

function handleLogout() {
  store.logout()
  router.push('/')
}
</script>
