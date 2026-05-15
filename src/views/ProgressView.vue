<template>
  <div class="animate-fade">
    <div class="page-header">
      <h2 class="page-title">Progress 📈</h2>
    </div>
    <div class="card" style="margin-bottom:1.2rem;">
      <h3 style="margin-bottom:1rem;">Course Completion</h3>
      <div v-for="course in COURSES" :key="course.id" style="margin-bottom:.9rem;">
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
          <span style="font-weight:600;font-size:.88rem;">{{ course.title }}</span>
          <span style="font-size:.82rem;color:var(--text-muted)">{{ done(course) }}/{{ course.modules.length }} · {{ pct(course) }}%</span>
        </div>
        <div style="height:10px;background:#f1f5f9;border-radius:10px;overflow:hidden;">
          <div :style="`width:${pct(course)}%;height:100%;background:${barColor(course)};transition:width .6s;border-radius:10px;`"></div>
        </div>
      </div>
    </div>
    <div class="card">
      <h3 style="margin-bottom:1rem;">Recent Results</h3>
      <p v-if="!results.length" style="color:var(--text-muted);text-align:center;padding:2rem;">
        No quizzes yet. <a href="#" @click.prevent="$router.push('/app/courses')" style="color:var(--primary);">Start a course!</a>
      </p>
      <div v-else>
        <div v-for="r in recentResults" :key="r.moduleId + r.timestamp" style="display:flex;align-items:center;gap:12px;padding:.75rem 0;border-bottom:1px solid #f1f5f9;">
          <div :style="`width:42px;height:42px;border-radius:10px;background:${r.percentage>=70?'#ecfdf5':'#fef2f2'};display:flex;align-items:center;justify-content:center;font-weight:800;font-size:.9rem;color:${r.percentage>=70?'var(--success)':'var(--danger)'};`">{{ r.percentage }}%</div>
          <div>
            <div style="font-weight:600;font-size:.86rem;">{{ moduleName(r) }}</div>
            <div style="font-size:.74rem;color:var(--text-muted);">{{ courseTag(r) }} · {{ new Date(r.timestamp).toLocaleDateString() }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAppStore, COURSES } from '../store/app'

const store = useAppStore()
const results = computed(() => store.userResults)
const recentResults = computed(() => [...results.value].reverse().slice(0, 6))

function done(course) { return results.value.filter(r => r.courseId === course.id).length }
function pct(course) { return Math.round((done(course) / course.modules.length) * 100) }
function barColor(course) {
  const p = done(course) / course.modules.length
  return p > .8 ? '#10b981' : p > .4 ? '#f59e0b' : '#ef4444'
}
function moduleName(r) {
  const c = COURSES.find(x => x.id === r.courseId)
  return c?.modules.find(x => x.id === r.moduleId)?.title || 'Module'
}
function courseTag(r) {
  return COURSES.find(x => x.id === r.courseId)?.tag || ''
}
</script>
