<template>
  <div class="animate-fade">
    <div class="page-header">
      <h2 class="page-title">Messages 💬</h2>
    </div>
    <div class="card">
      <div v-for="m in messages" :key="m.from" :class="'msg-item'" :style="`border-left:3px solid ${m.read ? 'transparent' : m.c};`">
        <div class="msg-av" :style="`background:${m.c}20;color:${m.c};`">{{ m.from.charAt(0) }}</div>
        <div style="flex:1;min-width:0;">
          <div :style="`font-weight:${m.read ? 600 : 700};font-size:.86rem;`">
            {{ m.from }}
            <span v-if="!m.read" :style="`display:inline-block;width:6px;height:6px;border-radius:50%;background:${m.c};margin-left:5px;vertical-align:2px;`"></span>
          </div>
          <div style="font-size:.78rem;color:var(--text-muted);margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">{{ m.text }}</div>
        </div>
        <div style="font-size:.7rem;color:var(--text-muted);flex-shrink:0;">{{ m.time }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
const messages = [
  { from: 'Dr. Adaeze', text: 'Your Color Theory score improved by 20%! Great job.', time: '2m ago', read: false, c: '#2563eb' },
  { from: 'Platform Bot', text: 'New course: Advanced Typography is now available.', time: '1h ago', read: false, c: '#8b5cf6' },
  { from: 'James Osei', text: 'Did you check out the new Figma updates yet?', time: '3h ago', read: true, c: '#10b981' },
  { from: 'Sarah Chen', text: 'Study group meets tomorrow at 3pm. See you!', time: 'Yesterday', read: true, c: '#f59e0b' },
]
</script>
