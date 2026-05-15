<template>
  <div id="auth-screen">
    <div class="auth-bg-grid"></div>
    <div class="auth-blob-wrap">
      <div class="auth-blob auth-blob-1"></div>
      <div class="auth-blob auth-blob-2"></div>
      <div class="auth-blob auth-blob-3"></div>
    </div>

    <!-- Auth little guys -->
    <div class="auth-guys">
      <div style="position:absolute;left:48px;bottom:0;animation:floatY 3s ease-in-out infinite;">
        <svg width="95" height="115" viewBox="0 0 95 115" fill="none">
          <rect x="22" y="82" width="50" height="6" rx="3" fill="#e2e8f0"/>
          <rect x="27" y="88" width="5" height="27" rx="2.5" fill="#cbd5e1"/>
          <rect x="63" y="88" width="5" height="27" rx="2.5" fill="#cbd5e1"/>
          <rect x="13" y="62" width="68" height="9" rx="3" fill="#94a3b8"/>
          <rect x="16" y="50" width="62" height="14" rx="4" fill="#1e293b"/>
          <rect x="19" y="52" width="56" height="10" rx="2" fill="#0f172a"/>
          <rect x="21" y="54" width="22" height="2" rx="1" fill="#60a5fa" opacity=".9"/>
          <rect x="21" y="58" width="36" height="2" rx="1" fill="#34d399" opacity=".8"/>
          <rect x="21" y="62" width="16" height="2" rx="1" fill="#f472b6" opacity=".8"/>
          <circle cx="47" cy="24" r="16" fill="#2563eb"/>
          <circle cx="41.5" cy="21" r="2.5" fill="white"/><circle cx="52.5" cy="21" r="2.5" fill="white"/>
          <path d="M41 28 Q47 33 53 28" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
          <ellipse cx="47" cy="11" rx="16" ry="8" fill="#1e40af"/>
          <rect x="35" y="40" width="24" height="20" rx="5" fill="#3b82f6"/>
          <rect x="8" y="60" width="22" height="7" rx="3.5" fill="#60a5fa"/>
          <rect x="64" y="60" width="22" height="7" rx="3.5" fill="#60a5fa"/>
        </svg>
      </div>
      <div style="position:absolute;left:16px;bottom:118px;background:white;border-radius:10px;padding:6px 12px;font-size:.72rem;font-weight:600;color:var(--primary);box-shadow:var(--shadow);border:1px solid var(--border);animation:floatY2 2.2s ease-in-out infinite;">Coding away 💻</div>
      <div style="position:absolute;left:50%;bottom:6px;transform:translateX(-50%);animation:bounce 1.1s ease-in-out infinite;">
        <svg width="42" height="72" viewBox="0 0 42 72" fill="none">
          <circle cx="21" cy="11" r="9" fill="#8b5cf6"/>
          <circle cx="17.5" cy="9" r="1.6" fill="white"/><circle cx="24.5" cy="9" r="1.6" fill="white"/>
          <path d="M17 14.5 Q21 18 25 14.5" stroke="white" stroke-width="1.5" fill="none" stroke-linecap="round"/>
          <rect x="14" y="20" width="14" height="18" rx="4" fill="#a78bfa"/>
          <rect x="3" y="22" width="12" height="5" rx="2.5" fill="#c4b5fd"/>
          <rect x="27" y="22" width="12" height="5" rx="2.5" fill="#c4b5fd"/>
          <rect x="13" y="38" width="7" height="22" rx="3.5" fill="#6d28d9"/>
          <rect x="22" y="38" width="7" height="22" rx="3.5" fill="#6d28d9"/>
          <rect x="10" y="58" width="9" height="5" rx="2.5" fill="#0f172a"/><rect x="23" y="58" width="9" height="5" rx="2.5" fill="#0f172a"/>
        </svg>
      </div>
      <div style="position:absolute;right:54px;bottom:0;animation:floatY2 3.5s ease-in-out infinite;">
        <svg width="82" height="118" viewBox="0 0 82 118" fill="none">
          <circle cx="41" cy="21" r="17" fill="#fbbf24"/>
          <circle cx="41" cy="21" r="13" fill="#f59e0b"/>
          <text x="41" y="26" text-anchor="middle" font-size="14">🏆</text>
          <circle cx="41" cy="53" r="14" fill="#10b981"/>
          <circle cx="36.5" cy="50" r="2.5" fill="white"/><circle cx="45.5" cy="50" r="2.5" fill="white"/>
          <path d="M36 57 Q41 62 46 57" stroke="white" stroke-width="2" fill="none" stroke-linecap="round"/>
          <rect x="30" y="67" width="22" height="21" rx="5" fill="#34d399"/>
          <g style="transform-origin:30px 69px" class="wavearm"><rect x="8" y="67" width="22" height="6" rx="3" fill="#6ee7b7" transform="rotate(-55,30,69)"/></g>
          <rect x="52" y="69" width="18" height="6" rx="3" fill="#6ee7b7"/>
          <rect x="32" y="88" width="9" height="24" rx="4" fill="#059669"/>
          <rect x="43" y="88" width="9" height="24" rx="4" fill="#059669"/>
          <rect x="29" y="110" width="12" height="6" rx="3" fill="#0f172a"/><rect x="43" y="110" width="12" height="6" rx="3" fill="#0f172a"/>
        </svg>
      </div>
      <div style="position:absolute;right:16px;bottom:120px;background:white;border-radius:10px;padding:6px 12px;font-size:.72rem;font-weight:600;color:var(--success);box-shadow:var(--shadow);border:1px solid var(--border);animation:floatY 2.6s ease-in-out infinite;">You've got this! 🎉</div>
    </div>

    <div class="auth-card">
      <button @click="$router.push('/')" class="btn btn-text" style="position:absolute;top:14px;left:14px;font-size:.82rem;">← Back</button>
      <div style="text-align:center;margin-bottom:1.4rem;margin-top:.3rem;">
        <div style="font-size:1.7rem;margin-bottom:4px;">{{ isLogin ? '👋' : '🚀' }}</div>
        <h1 style="font-size:1.6rem;font-weight:800;">{{ isLogin ? 'Welcome back' : 'Create your account' }}</h1>
        <p style="color:var(--text-muted);font-size:.86rem;margin-top:4px;">{{ isLogin ? 'Sign in to continue.' : 'Join 10,000+ designers today.' }}</p>
      </div>

      <button class="btn-google" @click="simulateGoogle">
        <svg width="20" height="20" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
        Continue with Google
      </button>
      <div class="auth-divider">or</div>

      <!-- Login Form -->
      <form v-if="isLogin" @submit.prevent="handleLogin">
        <input type="email" class="auth-input" placeholder="Email address" v-model="email" required>
        <input type="password" class="auth-input" placeholder="Password" v-model="password" required>
        <button type="submit" class="btn btn-primary w-full" style="border-radius:12px;padding:12px;">Log In</button>
        <div class="text-center" style="margin-top:14px;font-size:.86rem;">
          <span style="color:var(--text-muted);">No account? </span>
          <a href="#" @click.prevent="isLogin=false" style="color:var(--primary);font-weight:600;">Sign Up</a>
        </div>
      </form>

      <!-- Signup Form -->
      <form v-else @submit.prevent="handleSignup">
        <input type="text" class="auth-input" placeholder="Full Name" v-model="name" required>
        <input type="email" class="auth-input" placeholder="Email address" v-model="email" required>
        <input type="password" class="auth-input" placeholder="Create Password" v-model="password" required>
        <button type="submit" class="btn btn-primary w-full" style="border-radius:12px;padding:12px;">Create Account</button>
        <div class="text-center" style="margin-top:14px;font-size:.86rem;">
          <span style="color:var(--text-muted);">Have an account? </span>
          <a href="#" @click.prevent="isLogin=true" style="color:var(--primary);font-weight:600;">Log In</a>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAppStore } from '../store/app'

const router = useRouter()
const route = useRoute()
const store = useAppStore()

const isLogin = ref(route.query.mode !== 'signup')
const name = ref('')
const email = ref('')
const password = ref('')

function handleLogin() {
  if (!store.tryLogin(email.value, password.value)) {
    store.showToast('Invalid credentials', 'error')
  } else {
    router.push('/app/dashboard')
  }
}

function handleSignup() {
  if (!store.signUp(name.value, email.value, password.value)) {
    store.showToast('Email already in use', 'error')
  } else {
    router.push('/app/dashboard')
  }
}

function simulateGoogle() {
  const users = store.getUsers()
  const gu = { name: 'Alex Google', email: 'alex.google@gmail.com', password: '__google__', role: 'student', joined: new Date().toISOString(), provider: 'google' }
  let u = users.find(x => x.email === gu.email)
  if (!u) {
    users.push(gu)
    localStorage.setItem('sod_users', JSON.stringify(users))
    u = gu
  }
  store.login(u)
  router.push('/app/dashboard')
}
</script>

<style scoped>
#auth-screen { min-height:100vh; display:flex; align-items:center; justify-content:center; background:linear-gradient(135deg,#f0f7ff 0%,#e8f0fe 50%,#f0fdf4 100%); position:relative; overflow:hidden; }
.auth-bg-grid { position:absolute; inset:0; background-image:radial-gradient(circle,rgba(37,99,235,.12) 1px,transparent 1px); background-size:30px 30px; mask-image:radial-gradient(ellipse 70% 70% at 50% 50%,black,transparent); pointer-events:none; }
.auth-blob-wrap { position:absolute; inset:0; pointer-events:none; }
.auth-blob { position:absolute; border-radius:50%; animation:blobPulse 8s ease-in-out infinite; }
.auth-blob-1 { width:380px; height:380px; background:rgba(37,99,235,.08); top:-80px; left:-60px; }
.auth-blob-2 { width:300px; height:300px; background:rgba(99,102,241,.07); bottom:-60px; right:-40px; animation-delay:2s; }
.auth-blob-3 { width:180px; height:180px; background:rgba(16,185,129,.06); top:55%; left:72%; animation-delay:1s; }
.auth-guys { position:absolute; bottom:0; left:0; width:100%; height:160px; pointer-events:none; z-index:1; }
.auth-card { background:rgba(255,255,255,.97); backdrop-filter:blur(24px); padding:2.5rem; border-radius:24px; width:100%; max-width:430px; box-shadow:0 24px 60px rgba(0,0,0,.11),0 0 0 1px rgba(255,255,255,.9); position:relative; z-index:10; animation:scaleIn .45s cubic-bezier(.34,1.56,.64,1) both; }
.auth-divider { display:flex; align-items:center; gap:12px; margin:16px 0; color:var(--text-muted); font-size:.85rem; }
.auth-divider::before,.auth-divider::after { content:''; flex:1; height:1px; background:var(--border); }
.btn-google { width:100%; display:flex; align-items:center; justify-content:center; gap:12px; padding:12px 20px; background:white; border:1.5px solid var(--border); border-radius:12px; cursor:pointer; font-size:.95rem; font-weight:600; color:#3c4043; transition:var(--transition); box-shadow:0 1px 4px rgba(0,0,0,.06); font-family:inherit; }
.btn-google:hover { background:#f8fafc; border-color:#c5c9d0; box-shadow:0 4px 14px rgba(0,0,0,.1); transform:translateY(-1px); }
</style>
