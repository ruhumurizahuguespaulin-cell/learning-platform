<template>
  <div class="animate-fade">
    <div class="page-header">
      <h2 class="page-title">Focus Timer ⏱️</h2>
    </div>
    <div class="card" style="text-align:center;max-width:380px;margin:0 auto;padding:2.2rem;">
      <div style="font-size:2.8rem;margin-bottom:.4rem;">🍅</div>
      <div style="font-size:.85rem;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:.08em;margin-bottom:.2rem;">{{ label }}</div>
      <div class="timer-display">{{ formatted }}</div>
      <div style="display:flex;gap:.6rem;justify-content:center;margin-bottom:1.2rem;flex-wrap:wrap;">
        <button class="timer-btn" style="background:var(--primary);color:white;" @click="start">▶ Start</button>
        <button class="timer-btn" style="background:#f1f5f9;color:var(--text-main);" @click="pause">⏸ Pause</button>
        <button class="timer-btn" style="background:#f1f5f9;color:var(--text-main);" @click="reset(25)">↺ Reset</button>
      </div>
      <div style="display:flex;gap:.4rem;justify-content:center;flex-wrap:wrap;">
        <button class="btn btn-outline" style="font-size:.78rem;padding:.35rem .8rem;" @click="setTimer(25,'Focus Session')">🍅 25m</button>
        <button class="btn btn-outline" style="font-size:.78rem;padding:.35rem .8rem;" @click="setTimer(5,'Short Break')">☕ 5m</button>
        <button class="btn btn-outline" style="font-size:.78rem;padding:.35rem .8rem;" @click="setTimer(15,'Long Break')">🌴 15m</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onUnmounted } from 'vue'
import { useAppStore } from '../store/app'

const store = useAppStore()
const seconds = ref(25 * 60)
const running = ref(false)
const label = ref('Focus Session')
let interval = null

const formatted = computed(() => {
  const m = Math.floor(seconds.value / 60)
  const s = seconds.value % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
})

function start() {
  if (running.value) return
  running.value = true
  interval = setInterval(() => {
    seconds.value--
    if (seconds.value <= 0) {
      clearInterval(interval)
      running.value = false
      store.showToast('Session complete! Take a break 🎉', 'success')
    }
  }, 1000)
}

function pause() { clearInterval(interval); running.value = false }
function reset(m = 25) { pause(); seconds.value = m * 60 }
function setTimer(m, l) { reset(m); label.value = l }

onUnmounted(() => clearInterval(interval))
</script>
