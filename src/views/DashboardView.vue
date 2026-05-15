<template>
  <div class="animate-fade">
    <div class="page-header">
      <div>
        <h2 class="page-title">Good {{ greeting }}, {{ firstName }} 👋</h2>
        <p style="color:var(--text-muted)">Here's your learning progress.</p>
      </div>
      <button class="btn btn-primary" @click="$router.push('/app/courses')">Continue Learning</button>
    </div>

    <div class="top-row">
      <div class="card stat-card">
        <h3 style="margin-bottom:.5rem;">Overall</h3>
        <div style="position:relative;width:120px;height:120px;margin:8px 0;">
          <svg viewBox="0 0 36 36" class="circular-chart">
            <path class="circle-bg-svg" d="M18 2.0845 a15.9155 15.9155 0 0 1 0 31.831 a15.9155 15.9155 0 0 1 0 -31.831"/>
            <path class="circle-svg" :stroke="progressColor" :stroke-dasharray="`${overallPct},100`" d="M18 2.0845 a15.9155 15.9155 0 0 1 0 31.831 a15.9155 15.9155 0 0 1 0 -31.831"/>
            <text x="18" y="20.35" class="pct-txt" fill="#666" font-family="sans-serif" font-weight="bold" font-size=".5em" text-anchor="middle">{{ overallPct }}%</text>
          </svg>
        </div>
        <span style="font-size:.75rem;color:var(--text-muted)">Modules done</span>
      </div>
      <div class="card" style="display:flex;flex-direction:column;justify-content:center;align-items:center;">
        <h3 style="color:var(--primary);font-size:1.9rem;">{{ results.length }}</h3>
        <span style="color:var(--text-muted);font-size:.88rem;">Lessons Finished</span>
      </div>
      <div class="card" style="display:flex;flex-direction:column;justify-content:center;align-items:center;">
        <h3 style="color:var(--success);font-size:1.9rem;">{{ avgScore }}%</h3>
        <span style="color:var(--text-muted);font-size:.88rem;">Avg. Score</span>
      </div>
      <div class="card" style="display:flex;flex-direction:column;justify-content:center;align-items:center;">
        <h3 style="color:var(--warning);font-size:1.9rem;">🔥 3</h3>
        <span style="color:var(--text-muted);font-size:.88rem;">Day Streak</span>
      </div>
    </div>

    <div class="dashboard-grid">
      <div class="card">
        <h3 style="margin-bottom:1.5rem;">Skill Analysis</h3>
        <div style="width:100%;height:270px;display:flex;justify-content:center;">
          <canvas ref="radarCanvas" width="360" height="270"></canvas>
        </div>
      </div>
      <div class="card">
        <h3 style="margin-bottom:1.2rem;">Recent Achievements</h3>
        <div style="display:grid;gap:.75rem;">
          <div v-for="b in badges" :key="b.t" :style="`display:flex;gap:12px;align-items:center;padding:10px;border-radius:12px;background:${b.u?'#ecfdf5':'#f1f5f9'};border:1px solid ${b.u?'#d1fae5':'#e2e8f0'}`">
            <div style="font-size:1.7rem;">{{ b.icon }}</div>
            <div>
              <div :style="`font-weight:700;font-size:.85rem;color:${b.u?'#065f46':'#94a3b8'}`">{{ b.t }}</div>
              <div :style="`font-size:.72rem;color:${b.u?'#047857':'#cbd5e1'}`">{{ b.u ? 'Unlocked!' : 'Locked: ' + b.d }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAppStore } from '../store/app'
import { COURSES } from '../store/app'

const store = useAppStore()
const radarCanvas = ref(null)

const results = computed(() => store.userResults)

const totalModules = COURSES.reduce((a, c) => a + c.modules.length, 0)
const overallPct = computed(() => Math.round((results.value.length / totalModules) * 100))
const avgScore = computed(() => results.value.length ? Math.round(results.value.reduce((a, b) => a + b.percentage, 0) / results.value.length) : 0)
const progressColor = computed(() => {
  const p = results.value.length / totalModules
  return p > .8 ? '#10b981' : p > .4 ? '#f59e0b' : '#ef4444'
})

const hr = new Date().getHours()
const greeting = hr < 12 ? 'Morning' : hr < 17 ? 'Afternoon' : 'Evening'
const firstName = computed(() => store.currentUser?.name?.split(' ')[0] || '')

const badges = computed(() => [
  { icon: '🚀', t: 'Quick Learner', d: 'Complete a quiz', u: results.value.length > 0 },
  { icon: '💎', t: 'Perfectionist', d: 'Score 100%', u: !!results.value.find(r => r.percentage === 100) },
  { icon: '💻', t: 'Coder', d: 'Start Dev course', u: results.value.some(r => r.courseId === 3) },
])

function getSkillData() {
  const res = results.value
  let ds = 0, dc = 0, vs = 0, vc = 0, ms = 0, mc = 0
  res.forEach(r => {
    if ([1, 2, 5].includes(r.courseId)) { ds += r.percentage; dc++ }
    if (r.courseId === 3) { vs += r.percentage; vc++ }
    if (r.courseId === 4) { ms += r.percentage; mc++ }
  })
  return [dc ? Math.round(ds / dc) : 0, vc ? Math.round(vs / vc) : 0, mc ? Math.round(ms / mc) : 0]
}

function drawRadar(data) {
  const c = radarCanvas.value
  if (!c) return
  const ctx = c.getContext('2d'), w = c.width, h = c.height, cx = w / 2, cy = h / 2, r = 85
  const labels = ['Design', 'Dev', 'Motion']
  ctx.clearRect(0, 0, w, h)
  for (let lv = 1; lv <= 5; lv++) {
    ctx.beginPath(); ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1
    for (let i = 0; i < 3; i++) {
      const a = (Math.PI * 2 * i) / 3 - Math.PI / 2, d = (r / 5) * lv
      const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
    }
    ctx.closePath(); ctx.stroke()
  }
  ctx.font = '12px Inter'; ctx.fillStyle = '#64748b'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
  for (let i = 0; i < 3; i++) {
    const a = (Math.PI * 2 * i) / 3 - Math.PI / 2
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r)
    ctx.strokeStyle = '#cbd5e1'; ctx.stroke()
    ctx.fillText(labels[i], cx + Math.cos(a) * (r + 22), cy + Math.sin(a) * (r + 22))
  }
  ctx.beginPath(); ctx.fillStyle = 'rgba(37,99,235,.2)'; ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 2
  for (let i = 0; i < 3; i++) {
    const a = (Math.PI * 2 * i) / 3 - Math.PI / 2, d = (data[i] / 100) * r
    i === 0 ? ctx.moveTo(cx + Math.cos(a) * d, cy + Math.sin(a) * d) : ctx.lineTo(cx + Math.cos(a) * d, cy + Math.sin(a) * d)
  }
  ctx.closePath(); ctx.fill(); ctx.stroke()
}

onMounted(() => {
  setTimeout(() => drawRadar(getSkillData()), 100)
})
</script>
