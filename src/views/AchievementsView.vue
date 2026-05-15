<template>
  <div class="animate-fade">
    <div class="page-header">
      <h2 class="page-title">Achievements 🏆</h2>
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:1rem;">
      <div
        v-for="b in badges" :key="b.t"
        :style="`background:white;border-radius:16px;border:1px solid ${b.u?'#d1fae5':'var(--border)'};padding:1.2rem;display:flex;gap:14px;align-items:center;transition:.2s;cursor:default;`"
        @mouseover="$event.currentTarget.style.transform='translateY(-3px)'"
        @mouseout="$event.currentTarget.style.transform=''"
      >
        <div :style="`font-size:2.1rem;filter:${b.u?'':'grayscale(1) opacity(.35)'}`">{{ b.icon }}</div>
        <div>
          <div :style="`font-weight:700;font-size:.88rem;color:${b.u?'var(--text-main)':'#94a3b8'}`">{{ b.t }}</div>
          <div :style="`font-size:.74rem;color:${b.u?'#047857':'#cbd5e1'};margin-top:2px;`">{{ b.u ? '✓ Unlocked' : b.d }}</div>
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
const avgScore = computed(() => results.value.length ? Math.round(results.value.reduce((a, b) => a + b.percentage, 0) / results.value.length) : 0)
const totalModules = COURSES.reduce((a, c) => a + c.modules.length, 0)

const badges = computed(() => [
  { icon: '🚀', t: 'Quick Learner', d: 'Complete your first quiz', u: results.value.length > 0 },
  { icon: '💎', t: 'Perfectionist', d: 'Score 100% on a quiz', u: !!results.value.find(r => r.percentage === 100) },
  { icon: '💻', t: 'Coder', d: 'Start the Dev course', u: results.value.some(r => r.courseId === 3) },
  { icon: '🎨', t: 'Designer', d: 'Complete a Design module', u: results.value.some(r => [1, 2].includes(r.courseId)) },
  { icon: '🏆', t: 'Champion', d: 'Complete 5+ modules', u: results.value.length >= 5 },
  { icon: '🔥', t: 'On Fire', d: '3-day streak', u: true },
  { icon: '⭐', t: 'Star Student', d: 'Avg score above 80%', u: avgScore.value >= 80 },
  { icon: '🧠', t: 'Brainiac', d: 'Complete all courses', u: results.value.length >= totalModules },
])
</script>
