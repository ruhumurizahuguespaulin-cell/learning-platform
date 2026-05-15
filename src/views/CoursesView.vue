<template>
  <div class="animate-fade">
    <div class="page-header">
      <h2 class="page-title">My Courses 📚</h2>
    </div>
    <div class="course-grid">
      <div v-for="course in COURSES" :key="course.id" class="course-card">
        <img :src="course.image" class="course-img" :alt="course.title">
        <div class="course-body">
          <div class="course-tag">{{ course.tag }}</div>
          <div class="course-title">{{ course.title }}</div>
          <div class="course-desc">{{ course.desc }}</div>
          <div style="margin-top:auto">
            <div style="display:flex;justify-content:space-between;font-size:.78rem;margin-bottom:5px;">
              <span>{{ courseProgress(course) }}% Complete</span>
            </div>
            <div style="height:6px;background:#f1f5f9;border-radius:10px;overflow:hidden;">
              <div :style="`width:${courseProgress(course)}%;height:100%;background:var(--primary);transition:width .5s;`"></div>
            </div>
            <button class="btn btn-outline w-full" style="margin-top:1rem" @click="startCourse(course)">
              {{ courseProgress(course) === 0 ? 'Start' : 'Continue' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAppStore, COURSES } from '../store/app'

const router = useRouter()
const store = useAppStore()

function courseProgress(course) {
  const done = store.getResults().filter(r => r.userEmail === store.currentUser.email && r.courseId === course.id).length
  return Math.round((done / course.modules.length) * 100)
}

function startCourse(course) {
  store.currentCourse = course
  const done = store.getResults().filter(r => r.userEmail === store.currentUser.email && r.courseId === course.id).map(r => r.moduleId)
  store.currentModuleIdx = 0
  for (let i = 0; i < course.modules.length; i++) {
    if (!done.includes(course.modules[i].id)) { store.currentModuleIdx = i; break }
  }
  router.push('/app/lesson')
}
</script>
