<template>
  <div class="animate-fade">
    <div class="page-header">
      <h2 class="page-title">Resources 🔗</h2>
    </div>
    <div class="tool-grid">
      <div v-for="r in resources" :key="r.t" class="tool-card" @click="open(r.url)">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;">
          <div style="font-size:1.8rem;margin-bottom:.6rem;">{{ r.icon }}</div>
          <span style="font-size:.65rem;background:#eff6ff;color:var(--primary);padding:2px 7px;border-radius:99px;font-weight:600;">{{ r.cat }}</span>
        </div>
        <h4 style="font-size:.92rem;font-weight:700;margin-bottom:.3rem;">{{ r.t }}</h4>
        <p style="font-size:.78rem;color:var(--text-muted);">{{ r.d }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
const resources = [
  { icon: '🎨', t: 'Coolors', d: 'Beautiful color palette generator', url: 'https://coolors.co', cat: 'Design' },
  { icon: '🖋', t: 'Google Fonts', d: 'Free web fonts for your projects', url: 'https://fonts.google.com', cat: 'Typography' },
  { icon: '📐', t: 'Figma', d: 'Collaborative design tool', url: 'https://figma.com', cat: 'UI/UX' },
  { icon: '📚', t: 'MDN Web Docs', d: 'Web development docs', url: 'https://developer.mozilla.org', cat: 'Dev' },
  { icon: '🖼', t: 'Unsplash', d: 'Free high-quality stock photos', url: 'https://unsplash.com', cat: 'Assets' },
  { icon: '⚡', t: 'CodePen', d: 'Frontend code playground', url: 'https://codepen.io', cat: 'Dev' },
  { icon: '💡', t: 'Awwwards', d: 'Award-winning website designs', url: 'https://awwwards.com', cat: 'Inspo' },
  { icon: '🎯', t: 'Dribbble', d: 'Design portfolio showcase', url: 'https://dribbble.com', cat: 'Inspo' },
]
function open(url) { window.open(url, '_blank') }
</script>
