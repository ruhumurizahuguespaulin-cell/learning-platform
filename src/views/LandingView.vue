<template>
  <div id="landing-page">
    <header>
      <div class="container" style="display:flex;justify-content:space-between;align-items:center;">
        <div class="logo">🎨 SOD <span style="color:var(--primary)">Learn</span></div>
        <nav style="display:flex;gap:8px;align-items:center;">
          <button @click="$router.push('/auth?mode=login')" class="btn btn-text">Log In</button>
          <button @click="$router.push('/auth?mode=signup')" class="btn btn-primary">Get Started →</button>
        </nav>
      </div>
    </header>

    <section class="hero-section">
      <div class="hero-blob hero-blob-1"></div>
      <div class="hero-blob hero-blob-2"></div>
      <div class="hero-blob hero-blob-3"></div>
      <div class="hero-ring"></div>
      <div class="hero-ring-2"></div>
      <div class="hero-deco hero-deco-1"><div class="deco-dot" style="background:#10b981"></div>+2,400 new students this month</div>
      <div class="hero-deco hero-deco-2">🏆 10,000+ certified graduates</div>
      <div class="hero-deco hero-deco-3">⭐ 4.9/5 average rating</div>
      <div class="hero-deco hero-deco-4">🎨 50+ expert-led courses</div>

      <div class="container hero-content">
        <div class="hero-eyebrow">✦ School of Design · Learning Platform</div>
        <h1 class="hero-title">Master the Art of<br><span>Design & Code</span></h1>
        <p class="hero-subtitle">The ultimate platform for creative professionals. Learn Design Theory, UI/UX, and Frontend Development with structured quizzes and progress tracking.</p>
        <div class="hero-buttons" style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;">
          <button @click="$router.push('/auth?mode=signup')" class="btn btn-hero btn-primary" style="font-size:1.05rem;padding:1rem 2rem;">Start Learning Free →</button>
          <button @click="$router.push('/auth?mode=login')" class="btn btn-outline" style="font-size:1.05rem;padding:1rem 2rem;">Student Login</button>
        </div>
      </div>

      <!-- Walker Stage -->
      <div class="walker-stage">
        <div class="guy-walk-1">
          <svg width="52" height="88" viewBox="0 0 52 88" fill="none">
            <g class="ghead"><circle cx="26" cy="14" r="12" fill="#2563eb"/><circle cx="21.5" cy="12" r="2" fill="white"/><circle cx="30.5" cy="12" r="2" fill="white"/><path d="M21 19 Q26 23 31 19" stroke="white" stroke-width="1.5" fill="none" stroke-linecap="round"/></g>
            <rect x="18" y="26" width="16" height="22" rx="5" fill="#3b82f6"/>
            <g style="transform-origin:18px 28px" class="garml"><rect x="3" y="27" width="15" height="5" rx="2.5" fill="#60a5fa" transform="rotate(-20,18,28)"/></g>
            <g style="transform-origin:34px 28px" class="garmr"><rect x="34" y="27" width="15" height="5" rx="2.5" fill="#60a5fa" transform="rotate(20,34,28)"/></g>
            <g style="transform-origin:23px 48px" class="glegl"><rect x="17" y="48" width="9" height="26" rx="4" fill="#1e40af"/></g>
            <g style="transform-origin:30px 48px" class="glegr"><rect x="26" y="48" width="9" height="26" rx="4" fill="#1e40af"/></g>
            <rect x="13" y="72" width="11" height="6" rx="3" fill="#0f172a"/><rect x="28" y="72" width="11" height="6" rx="3" fill="#0f172a"/>
          </svg>
        </div>
        <div class="guy-walk-2">
          <svg width="48" height="84" viewBox="0 0 48 84" fill="none">
            <g class="ghead"><circle cx="24" cy="13" r="11" fill="#10b981"/><circle cx="20" cy="11" r="1.8" fill="white"/><circle cx="28" cy="11" r="1.8" fill="white"/><path d="M20 17 Q24 21 28 17" stroke="white" stroke-width="1.5" fill="none" stroke-linecap="round"/></g>
            <rect x="17" y="24" width="14" height="20" rx="4" fill="#34d399"/>
            <g style="transform-origin:17px 26px" class="garml"><rect x="3" y="25" width="14" height="5" rx="2.5" fill="#6ee7b7" transform="rotate(-20,17,26)"/></g>
            <g style="transform-origin:31px 26px" class="garmr"><rect x="31" y="25" width="14" height="5" rx="2.5" fill="#6ee7b7" transform="rotate(20,31,26)"/></g>
            <g style="transform-origin:21px 44px" class="glegl"><rect x="15" y="44" width="8" height="24" rx="4" fill="#059669"/></g>
            <g style="transform-origin:27px 44px" class="glegr"><rect x="25" y="44" width="8" height="24" rx="4" fill="#059669"/></g>
            <rect x="11" y="66" width="10" height="5" rx="2.5" fill="#0f172a"/><rect x="25" y="66" width="10" height="5" rx="2.5" fill="#0f172a"/>
          </svg>
        </div>
        <div class="guy-walk-back">
          <svg width="50" height="88" viewBox="0 0 50 88" fill="none">
            <g class="ghead">
              <circle cx="25" cy="14" r="12" fill="#ec4899"/>
              <ellipse cx="13" cy="9" rx="5" ry="3" fill="#f9a8d4" transform="rotate(-20,13,9)"/>
              <ellipse cx="37" cy="9" rx="5" ry="3" fill="#f9a8d4" transform="rotate(20,37,9)"/>
              <circle cx="20.5" cy="12" r="1.8" fill="white"/><circle cx="29.5" cy="12" r="1.8" fill="white"/>
              <path d="M20 19 Q25 23 30 19" stroke="white" stroke-width="1.5" fill="none" stroke-linecap="round"/>
            </g>
            <rect x="18" y="26" width="14" height="20" rx="4" fill="#f472b6"/>
            <g style="transform-origin:18px 28px" class="garml"><rect x="3" y="27" width="15" height="5" rx="2.5" fill="#f9a8d4" transform="rotate(-20,18,28)"/></g>
            <g style="transform-origin:32px 28px" class="garmr"><rect x="32" y="27" width="15" height="5" rx="2.5" fill="#f9a8d4" transform="rotate(20,32,28)"/></g>
            <g style="transform-origin:22px 46px" class="glegl"><rect x="16" y="46" width="9" height="24" rx="4" fill="#be185d"/></g>
            <g style="transform-origin:28px 46px" class="glegr"><rect x="26" y="46" width="9" height="24" rx="4" fill="#be185d"/></g>
            <rect x="13" y="68" width="10" height="6" rx="3" fill="#0f172a"/><rect x="27" y="68" width="10" height="6" rx="3" fill="#0f172a"/>
          </svg>
        </div>
        <div class="guy-run">
          <svg width="46" height="80" viewBox="0 0 46 80" fill="none">
            <g class="rhead">
              <circle cx="23" cy="12" r="10" fill="#f59e0b"/>
              <rect x="11" y="3" width="24" height="8" rx="4" fill="#d97706"/>
              <rect x="8" y="9" width="30" height="4" rx="2" fill="#d97706"/>
              <circle cx="19.5" cy="12" r="1.6" fill="white"/><circle cx="26.5" cy="12" r="1.6" fill="white"/>
              <path d="M19 17 Q23 21 27 17" stroke="white" stroke-width="1.5" fill="none" stroke-linecap="round"/>
            </g>
            <rect x="16" y="22" width="14" height="18" rx="4" fill="#fbbf24"/>
            <g style="transform-origin:16px 24px" class="rarml"><rect x="0" y="22" width="16" height="5" rx="2.5" fill="#fcd34d" transform="rotate(-45,16,24)"/></g>
            <g style="transform-origin:30px 24px" class="rarmr"><rect x="30" y="22" width="16" height="5" rx="2.5" fill="#fcd34d" transform="rotate(45,30,24)"/></g>
            <g style="transform-origin:21px 40px" class="rlegl"><rect x="13" y="40" width="8" height="24" rx="4" fill="#b45309"/></g>
            <g style="transform-origin:27px 40px" class="rlegr"><rect x="25" y="40" width="8" height="24" rx="4" fill="#b45309"/></g>
            <rect x="10" y="62" width="10" height="6" rx="3" fill="#0f172a"/><rect x="26" y="62" width="10" height="6" rx="3" fill="#0f172a"/>
          </svg>
        </div>
        <div class="guy-bounce">
          <svg width="50" height="86" viewBox="0 0 50 86" fill="none">
            <g class="ghead"><circle cx="25" cy="14" r="12" fill="#8b5cf6"/><circle cx="21" cy="12" r="2" fill="white"/><circle cx="29" cy="12" r="2" fill="white"/><path d="M21 19 Q25 23 29 19" stroke="white" stroke-width="1.5" fill="none" stroke-linecap="round"/></g>
            <rect x="18" y="26" width="14" height="22" rx="5" fill="#a78bfa"/>
            <g style="transform-origin:18px 28px" class="wavearm"><rect x="0" y="25" width="18" height="5" rx="2.5" fill="#c4b5fd" transform="rotate(-60,18,28)"/></g>
            <rect x="32" y="28" width="14" height="5" rx="2.5" fill="#c4b5fd"/>
            <rect x="19" y="48" width="9" height="24" rx="4" fill="#6d28d9"/>
            <rect x="28" y="48" width="9" height="24" rx="4" fill="#6d28d9"/>
            <rect x="16" y="70" width="11" height="6" rx="3" fill="#0f172a"/><rect x="27" y="70" width="11" height="6" rx="3" fill="#0f172a"/>
          </svg>
        </div>
        <div class="guy-study">
          <svg width="90" height="90" viewBox="0 0 90 90" fill="none">
            <rect x="5" y="58" width="80" height="6" rx="3" fill="#e2e8f0"/>
            <rect x="10" y="64" width="5" height="26" rx="2.5" fill="#cbd5e1"/>
            <rect x="75" y="64" width="5" height="26" rx="2.5" fill="#cbd5e1"/>
            <rect x="18" y="47" width="38" height="13" rx="3" fill="#2563eb"/>
            <line x1="37" y1="47" x2="37" y2="60" stroke="white" stroke-width="1" opacity=".4"/>
            <rect x="26" y="45" width="3" height="4" rx="1" fill="white" opacity=".3"/>
            <g class="pencil-a" style="transform-origin:50px 56px">
              <rect x="48" y="40" width="4" height="20" rx="2" fill="#fbbf24" transform="rotate(-20,50,56)"/>
              <polygon points="48,60 52,60 50,66" fill="#f97316" transform="rotate(-20,50,56)"/>
            </g>
            <circle cx="42" cy="17" r="13" fill="#f59e0b"/>
            <circle cx="37.5" cy="14.5" r="2" fill="white"/><circle cx="46.5" cy="14.5" r="2" fill="white"/>
            <path d="M37 21 Q42 26 47 21" stroke="white" stroke-width="1.5" fill="none" stroke-linecap="round"/>
            <ellipse cx="42" cy="6" rx="13" ry="7" fill="#d97706"/>
            <rect x="32" y="30" width="20" height="18" rx="5" fill="#fbbf24"/>
            <rect x="12" y="46" width="22" height="6" rx="3" fill="#fcd34d"/>
            <rect x="50" y="46" width="22" height="6" rx="3" fill="#fcd34d"/>
            <circle class="bubble" cx="62" cy="9" r="4.5" fill="white" stroke="#e2e8f0" stroke-width="1"/>
            <circle class="bubble" cx="69" cy="4" r="3.5" fill="white" stroke="#e2e8f0" stroke-width="1" style="animation-delay:.2s"/>
            <circle class="bubble" cx="75" cy="0" r="2.5" fill="white" stroke="#e2e8f0" stroke-width="1" style="animation-delay:.4s"/>
            <text x="62" y="11" text-anchor="middle" font-size="5.5">💡</text>
          </svg>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section style="padding:60px 0 80px;" class="container">
      <h2 class="text-center page-title" style="margin-bottom:.75rem;">Why Choose SOD?</h2>
      <p class="text-center" style="color:var(--text-muted);max-width:480px;margin:0 auto .5rem;">Everything you need to go from beginner to confident designer.</p>
      <div class="features-grid">
        <div class="feature-card"><span class="feature-icon">🎨</span><h3>Design Theory</h3><p style="color:var(--text-muted);margin-top:.5rem;">Master color, typography, and layout principles used by top agencies worldwide.</p></div>
        <div class="feature-card"><span class="feature-icon">💻</span><h3>Coding Skills</h3><p style="color:var(--text-muted);margin-top:.5rem;">Learn HTML, CSS, and JavaScript tailored specifically for designers.</p></div>
        <div class="feature-card"><span class="feature-icon">📊</span><h3>Analytics</h3><p style="color:var(--text-muted);margin-top:.5rem;">Track your improvement with detailed charts and progress reports.</p></div>
      </div>
    </section>

    <!-- Stats -->
    <section class="stats-section">
      <div class="container stats-grid">
        <div>
          <div class="stat-num" style="font-size:2.5rem;font-weight:800;color:var(--success);">50+</div>
          <div style="color:rgba(255,255,255,.7);margin-top:6px;">Courses</div>
          <div class="stat-bar"><div class="stat-bar-fill" style="width:85%"></div></div>
        </div>
        <div>
          <div style="font-size:2.5rem;font-weight:800;color:var(--success);">10k+</div>
          <div style="color:rgba(255,255,255,.7);margin-top:6px;">Students</div>
          <div class="stat-bar"><div class="stat-bar-fill" style="width:92%"></div></div>
        </div>
        <div>
          <div style="font-size:2.5rem;font-weight:800;color:var(--success);">200+</div>
          <div style="color:rgba(255,255,255,.7);margin-top:6px;">Lessons</div>
          <div class="stat-bar"><div class="stat-bar-fill" style="width:78%"></div></div>
        </div>
        <div>
          <div style="font-size:2.5rem;font-weight:800;color:var(--success);">4.9</div>
          <div style="color:rgba(255,255,255,.7);margin-top:6px;">Rating</div>
          <div class="stat-bar"><div class="stat-bar-fill" style="width:98%"></div></div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
// Landing page - no logic needed, all routing via router-link
</script>

<style scoped>
#landing-page header { padding:20px 0; position:fixed; width:100%; top:0; z-index:100; background:rgba(255,255,255,.9); backdrop-filter:blur(12px); border-bottom:1px solid rgba(0,0,0,.06); animation:navDrop .5s ease-out both; }
.hero-section { padding:160px 0 60px; text-align:center; background:radial-gradient(ellipse 80% 60% at 50% -5%,#dbeafe,#f8fafc 70%); position:relative; overflow:hidden; min-height:94vh; }
.hero-blob { position:absolute; border-radius:60% 40% 30% 70%/60% 30% 70% 40%; filter:blur(60px); pointer-events:none; z-index:0; }
.hero-blob-1 { width:500px; height:500px; background:rgba(37,99,235,.1); top:-120px; left:-80px; animation:blobPulse 9s ease-in-out infinite,floatY 7s ease-in-out infinite; }
.hero-blob-2 { width:380px; height:380px; background:rgba(99,102,241,.08); bottom:-60px; right:-60px; animation:blobPulse 11s ease-in-out infinite reverse,floatY2 8s ease-in-out infinite; }
.hero-blob-3 { width:240px; height:240px; background:rgba(16,185,129,.07); top:35%; left:62%; animation:blobPulse 13s ease-in-out infinite,floatY 10s ease-in-out infinite reverse; }
.hero-ring { position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); width:600px; height:600px; border-radius:50%; border:1px dashed rgba(37,99,235,.12); animation:spinSlow 40s linear infinite; z-index:0; }
.hero-ring-2 { position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); width:820px; height:820px; border-radius:50%; border:1px dashed rgba(37,99,235,.07); animation:spinSlow 70s linear infinite reverse; z-index:0; }
.hero-deco { position:absolute; background:white; border-radius:14px; box-shadow:0 8px 28px rgba(0,0,0,.08); border:1px solid var(--border); padding:10px 16px; font-size:.78rem; font-weight:600; display:flex; align-items:center; gap:8px; z-index:2; white-space:nowrap; }
.hero-deco-1 { top:22%; left:6%; animation:slideLeft .8s .6s ease-out both,floatY 5s 1.4s ease-in-out infinite; }
.hero-deco-2 { top:20%; right:6%; animation:slideRight .8s .7s ease-out both,floatY2 6s 1.5s ease-in-out infinite; }
.hero-deco-3 { bottom:28%; left:7%; animation:slideLeft .8s .9s ease-out both,floatY2 7s 1.7s ease-in-out infinite; }
.hero-deco-4 { bottom:26%; right:6%; animation:slideRight .8s .8s ease-out both,floatY 6s 1.6s ease-in-out infinite; }
.deco-dot { width:9px; height:9px; border-radius:50%; }
.hero-content { position:relative; z-index:3; }
.hero-eyebrow { display:inline-block; background:rgba(37,99,235,.1); color:var(--primary); border:1px solid rgba(37,99,235,.2); border-radius:99px; font-size:.75rem; font-weight:700; letter-spacing:.1em; text-transform:uppercase; padding:6px 18px; margin-bottom:28px; animation:fadeUp .5s .1s ease-out both; }
.hero-title { font-size:4rem; font-weight:800; line-height:1.1; margin-bottom:1.5rem; letter-spacing:-.02em; animation:fadeUp .6s .2s ease-out both; }
.hero-title span { background:linear-gradient(135deg,var(--primary) 0%,#60a5fa 100%); -webkit-background-clip:text; -webkit-text-fill-color:transparent; }
.hero-subtitle { font-size:1.2rem; color:var(--text-muted); max-width:580px; margin:0 auto 2.5rem; animation:fadeUp .6s .35s ease-out both; }
.hero-buttons { animation:fadeUp .6s .5s ease-out both; }
@media(max-width:900px) {
  .hero-title { font-size:2.5rem; }
  .hero-deco,.hero-ring,.hero-ring-2 { display:none; }
}
</style>
