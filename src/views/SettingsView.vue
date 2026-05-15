<template>
  <div class="animate-fade">
    <div class="page-header">
      <h2 class="page-title">Settings ⚙️</h2>
    </div>
    <div class="card" style="max-width:540px;">
      <div style="margin-bottom:1.4rem;padding-bottom:1.4rem;border-bottom:1px solid var(--border);">
        <h3 style="margin-bottom:.9rem;">Profile</h3>
        <div style="display:flex;align-items:center;gap:14px;">
          <img src="https://picsum.photos/seed/user/80/80" style="width:52px;height:52px;border-radius:50%;">
          <div>
            <div style="font-weight:700;">{{ store.currentUser?.name }}</div>
            <div style="color:var(--text-muted);font-size:.86rem;">{{ store.currentUser?.email }}</div>
          </div>
        </div>
      </div>
      <div style="margin-bottom:1.4rem;padding-bottom:1.4rem;border-bottom:1px solid var(--border);">
        <h3 style="margin-bottom:.9rem;">Notifications</h3>
        <ToggleRow label="Email reminders" desc="Weekly progress emails" :on="true" />
        <ToggleRow label="Achievement alerts" desc="Notify on new badges" :on="true" />
        <ToggleRow label="Course updates" desc="New content alerts" :on="false" />
      </div>
      <div>
        <h3 style="margin-bottom:.9rem;">Danger Zone</h3>
        <button class="btn btn-outline" style="border-color:var(--danger);color:var(--danger);margin-right:.6rem;" @click="resetProgress">Reset Progress</button>
        <button class="btn btn-outline" @click="logout">Log Out</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineComponent, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAppStore } from '../store/app'

const store = useAppStore()
const router = useRouter()

function resetProgress() {
  if (confirm('Reset all progress?')) {
    store.resetProgress()
    store.showToast('Progress reset')
  }
}
function logout() {
  store.logout()
  router.push('/')
}

const ToggleRow = defineComponent({
  props: { label: String, desc: String, on: Boolean },
  setup(props) {
    const active = ref(props.on)
    return { active }
  },
  template: `
    <div style="display:flex;align-items:center;justify-content:space-between;padding:.7rem 0;border-bottom:1px solid #f8fafc;">
      <div>
        <div style="font-weight:500;font-size:.88rem;">{{ label }}</div>
        <div style="font-size:.76rem;color:var(--text-muted);">{{ desc }}</div>
      </div>
      <div @click="active=!active" :style="\`width:40px;height:22px;border-radius:99px;background:\${active?'var(--primary)':'#e2e8f0'};cursor:pointer;position:relative;transition:.2s;flex-shrink:0;\`">
        <div :style="\`width:16px;height:16px;border-radius:50%;background:white;position:absolute;top:3px;\${active?'left:21px':'left:3px'};transition:.2s;\`"></div>
      </div>
    </div>
  `
})
</script>
