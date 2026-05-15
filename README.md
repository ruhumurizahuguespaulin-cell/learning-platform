# 🎨 SOD Learn — Vue.js Edition

A full remake of the SOD School of Design Learning Platform built with **Vue 3 + Vite + Pinia + Vue Router**.

---

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Run dev server on port 4567
```bash
npm run dev
```

Then open **http://localhost:4567** in your browser.

---

## 📁 Project Structure

```
sod-vue/
├── index.html
├── vite.config.js          ← Port 4567 configured here
├── package.json
└── src/
    ├── main.js              ← App entry, router setup
    ├── App.vue              ← Root component + toast container
    ├── style.css            ← Global styles & animations
    ├── store/
    │   └── app.js           ← Pinia store (state, auth, DB)
    └── views/
        ├── LandingView.vue      ← Public landing page
        ├── AuthView.vue         ← Login / Sign Up
        ├── AppLayout.vue        ← Sidebar layout wrapper
        ├── DashboardView.vue    ← Main dashboard + radar chart
        ├── CoursesView.vue      ← Course list
        ├── LessonView.vue       ← Lesson content + quiz
        ├── AchievementsView.vue ← Badges & achievements
        ├── ProgressView.vue     ← Progress bars & results
        ├── NotesView.vue        ← Personal notes
        ├── CalendarView.vue     ← Event calendar
        ├── TimerView.vue        ← Pomodoro focus timer
        ├── ResourcesView.vue    ← Design resource links
        ├── MessagesView.vue     ← Inbox messages
        ├── SettingsView.vue     ← Profile & preferences
        └── AdminView.vue        ← Admin user table
```

---

## 🔐 Demo Credentials

| Email             | Password   | Role    |
|-------------------|------------|---------|
| admin@sod.com     | admin123   | Admin   |
| (sign up any)     | (any)      | Student |

---

## ✨ Features

- **Vue 3** Composition API (`<script setup>`)
- **Pinia** for global state management
- **Vue Router** with hash history + auth guards
- **localStorage** persistence for users, results, notes
- Animated landing page with walking SVG characters
- 5 courses × multiple modules with quiz system
- Radar chart (Canvas API) on dashboard
- Pomodoro timer with presets
- Notes CRUD system
- Achievements / badge unlocking
- Admin panel (admin role only)
- Responsive layout

---

## 🛠 Tech Stack

- Vue 3.4
- Vite 5 (dev server on port **4567**)
- Pinia 2
- Vue Router 4
- Vanilla CSS (no framework)
