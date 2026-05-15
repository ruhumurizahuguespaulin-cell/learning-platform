import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './App.vue'
import './style.css'

import LandingView from './views/LandingView.vue'
import AuthView from './views/AuthView.vue'
import AppLayout from './views/AppLayout.vue'
import DashboardView from './views/DashboardView.vue'
import CoursesView from './views/CoursesView.vue'
import LessonView from './views/LessonView.vue'
import AchievementsView from './views/AchievementsView.vue'
import ProgressView from './views/ProgressView.vue'
import NotesView from './views/NotesView.vue'
import CalendarView from './views/CalendarView.vue'
import TimerView from './views/TimerView.vue'
import ResourcesView from './views/ResourcesView.vue'
import MessagesView from './views/MessagesView.vue'
import SettingsView from './views/SettingsView.vue'
import AdminView from './views/AdminView.vue'

import { useAppStore } from './store/app'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: LandingView },
    { path: '/auth', component: AuthView },
    {
      path: '/app',
      component: AppLayout,
      children: [
        { path: '', redirect: '/app/dashboard' },
        { path: 'dashboard', component: DashboardView },
        { path: 'courses', component: CoursesView },
        { path: 'lesson', component: LessonView },
        { path: 'achievements', component: AchievementsView },
        { path: 'progress', component: ProgressView },
        { path: 'notes', component: NotesView },
        { path: 'calendar', component: CalendarView },
        { path: 'timer', component: TimerView },
        { path: 'resources', component: ResourcesView },
        { path: 'messages', component: MessagesView },
        { path: 'settings', component: SettingsView },
        { path: 'admin', component: AdminView },
      ]
    }
  ]
})

router.beforeEach((to) => {
  const store = useAppStore()
  if (to.path.startsWith('/app') && !store.currentUser) {
    return '/auth'
  }
})

const pinia = createPinia()
const app = createApp(App)
app.use(pinia)
app.use(router)
app.mount('#app')
