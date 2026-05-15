<template>
  <div class="animate-fade">
    <div class="page-header">
      <h2 class="page-title">Calendar 📅</h2>
    </div>
    <div class="card" style="margin-bottom:1rem;">
      <strong style="font-size:.95rem;">May 2025</strong>
      <div class="calendar-grid" style="margin-top:1rem;">
        <div v-for="d in days" :key="d" class="cal-label">{{ d }}</div>
        <div v-for="e in emptyStart" :key="'e'+e"></div>
        <div
          v-for="day in 31" :key="day"
          :class="['cal-day', { today: day === 12, 'has-ev': events[day] }]"
          :title="events[day]?.text || ''"
        >{{ day }}</div>
      </div>
    </div>
    <div class="card">
      <h3 style="margin-bottom:.9rem;">Upcoming Events</h3>
      <div v-for="[d, e] in Object.entries(events)" :key="d" style="display:flex;align-items:center;gap:12px;padding:.7rem 0;border-bottom:1px solid #f1f5f9;">
        <div :style="`width:34px;height:34px;border-radius:10px;background:${e.color}20;display:flex;align-items:center;justify-content:center;font-weight:800;color:${e.color};font-size:.82rem;`">{{ d }}</div>
        <div>
          <div style="font-weight:600;font-size:.86rem;">{{ e.text }}</div>
          <div style="font-size:.74rem;color:var(--text-muted);">May {{ d }}, 2025</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const emptyStart = [1, 2, 3]
const events = {
  8: { text: 'Design Review', color: '#2563eb' },
  12: { text: 'CSS Masterclass', color: '#10b981' },
  15: { text: 'Team Critique', color: '#8b5cf6' },
  20: { text: 'Brand Workshop', color: '#f59e0b' },
  25: { text: 'UX Research', color: '#ef4444' }
}
</script>
