<template>
  <div class="animate-fade">
    <div style="margin-bottom:16px;">
      <button @click="$router.push('/app/courses')" class="btn btn-text">← Back to Courses</button>
    </div>

    <!-- Quiz in progress -->
    <div v-if="!submitted" class="lesson-container">
      <span style="font-size:.78rem;text-transform:uppercase;color:var(--text-muted);font-weight:700;">{{ store.currentCourse?.title }}</span>
      <h1 style="font-size:1.8rem;margin:10px 0 26px;">{{ mod.title }}</h1>
      <div style="font-size:1.05rem;line-height:1.7;color:#334155;margin-bottom:34px;">{{ mod.content }}</div>
      <hr style="border:0;border-top:1px solid var(--border);margin-bottom:26px;">
      <h3 style="margin-bottom:16px;">Quiz Time 🧠</h3>
      <div>
        <div v-for="(q, i) in mod.quiz" :key="i" style="margin-bottom:16px;">
          <p style="font-weight:600;margin-bottom:8px;">{{ i + 1 }}. {{ q.q }}</p>
          <button
            v-for="(opt, oi) in q.options"
            :key="oi"
            :class="['quiz-option', { selected: answers[i] === oi }]"
            @click="answers[i] = oi"
          >{{ opt }}</button>
        </div>
      </div>
      <button class="btn btn-primary w-full" @click="submitQuiz">Submit Quiz</button>
    </div>

    <!-- Result screen -->
    <div v-else class="lesson-container text-center animate-fade">
      <div style="font-size:3rem;margin-bottom:8px;">{{ score >= 80 ? '🏆' : score >= 50 ? '👍' : '📚' }}</div>
      <h2>Quiz Completed!</h2>
      <div style="font-size:2.6rem;font-weight:800;color:var(--primary);margin:16px 0;">{{ score }}%</div>
      <p style="color:var(--text-muted);margin-bottom:26px;">{{ score >= 70 ? 'Great work!' : 'Keep practicing!' }}</p>
      <div style="display:flex;justify-content:center;gap:1rem;">
        <button class="btn btn-outline" @click="$router.push('/app/courses')">Course Menu</button>
        <button v-if="hasNext" class="btn btn-primary" @click="nextModule">Next Module →</button>
        <button v-else class="btn btn-primary" @click="$router.push('/app/courses')">Finish Course 🎉</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../store/app'

const router = useRouter()
const store = useAppStore()

if (!store.currentCourse) router.push('/app/courses')

const mod = computed(() => store.currentCourse?.modules[store.currentModuleIdx] || {})
const answers = ref({})
const submitted = ref(false)
const score = ref(0)
const hasNext = computed(() => store.currentModuleIdx < (store.currentCourse?.modules?.length || 0) - 1)

function submitQuiz() {
  const q = mod.value.quiz
  for (let i = 0; i < q.length; i++) {
    if (answers.value[i] === undefined) {
      store.showToast('Answer all questions', 'error')
      return
    }
  }
  let correct = 0
  q.forEach((q, i) => { if (answers.value[i] === q.ans) correct++ })
  score.value = Math.round((correct / q.length) * 100)

  store.saveResult({
    userEmail: store.currentUser.email,
    courseId: store.currentCourse.id,
    moduleId: mod.value.id,
    percentage: score.value,
    timestamp: new Date().toISOString()
  })
  submitted.value = true
}

function nextModule() {
  store.currentModuleIdx++
  answers.value = {}
  submitted.value = false
  score.value = 0
}
</script>
