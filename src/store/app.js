import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const COURSES = [
  { id:1, tag:'Design 101', title:'Graphic Design Fundamentals', desc:'Master the core principles of visual hierarchy, balance, and contrast.', image:'https://picsum.photos/seed/des1/400/250', modules:[
    { id:101, title:'Visual Hierarchy', content:'Visual hierarchy implies importance. Size, color, and spacing play key roles in guiding the viewer\'s eye through a composition. Contrast, scale, and position create a clear reading order.', quiz:[{q:'Most important element?',options:['Largest','Smallest','Footer'],ans:0},{q:'Which attracts attention first?',options:['Black','Red','Grey'],ans:1},{q:'White space is?',options:['Empty','Wasted','A tool'],ans:2}] },
    { id:102, title:'Balance & Symmetry', content:'Balance distributes visual weight across a design. Symmetrical layouts feel formal and stable. Asymmetrical layouts create dynamic tension and visual interest.', quiz:[{q:'What creates formal feel?',options:['Asymmetry','Symmetry','Chaos'],ans:1},{q:'Asymmetry feels?',options:['Dynamic','Static','Boring'],ans:0}] },
    { id:103, title:'Color Theory', content:'Primary, secondary, and tertiary colors form the color wheel. Warm colors advance while cool colors recede. Complementary colors create maximum contrast.', quiz:[{q:'Paint primaries?',options:['R,G,B','R,B,Y','C,M,Y'],ans:1},{q:'Complementary colors are?',options:['Similar','Opposite','Mono'],ans:1}] }
  ]},
  { id:2, tag:'UI/UX', title:'Advanced Interface Design', desc:'Create intuitive and beautiful user interfaces for web and mobile.', image:'https://picsum.photos/seed/ux2/400/250', modules:[
    { id:201, title:'Wireframing', content:'Wireframes are low-fidelity sketches that focus on structure, not visual design. They communicate layout and functionality without distracting visual details.', quiz:[{q:'Wireframes focus on?',options:['Color','Structure','Photos'],ans:1},{q:'Wireframe fidelity?',options:['Low','High','Perfect'],ans:0}] },
    { id:202, title:'Prototyping', content:'Prototypes simulate final product behavior for testing and validation. Interactive prototypes allow users to experience flows before development.', quiz:[{q:'Prototypes are?',options:['Static','Interactive','Code'],ans:1},{q:'Used for?',options:['Testing','Shipping','Deleting'],ans:0}] },
    { id:203, title:'Usability Heuristics', content:'Nielsen\'s 10 principles for interaction design provide guidelines for evaluating usability. They include visibility of system status, user control, and error prevention.', quiz:[{q:'Who created heuristics?',options:['Jobs','Nielsen','Musk'],ans:1},{q:'System status visibility is?',options:['Good','Bad','Irrelevant'],ans:0}] }
  ]},
  { id:3, tag:'Development', title:'HTML & CSS Mastery', desc:'Build real websites from scratch using modern semantic HTML and CSS3.', image:'https://picsum.photos/seed/code3/400/250', modules:[
    { id:301, title:'HTML5 Semantics', content:'Semantic HTML uses meaningful tags like header, main, nav, and footer. This improves SEO, accessibility, and code readability for developers and screen readers.', quiz:[{q:'Nav tag is?',options:['div','nav','section'],ans:1},{q:'Semantic HTML helps?',options:['SEO','Nothing','Speed'],ans:0}] },
    { id:302, title:'Flexbox Layout', content:'Flexbox is a one-dimensional layout system for arranging items in rows or columns. It excels at distributing space and aligning items along a single axis.', quiz:[{q:'Flexbox is?',options:['1D','2D','3D'],ans:0},{q:'Column layout?',options:['flex-direction:row','flex-direction:column','display:block'],ans:1}] },
    { id:303, title:'CSS Grid', content:'CSS Grid is a two-dimensional layout system for creating complex layouts with rows AND columns simultaneously. Perfect for full page layouts.', quiz:[{q:'Grid is?',options:['1D','2D','4D'],ans:1},{q:'Grid container?',options:['display:flex','display:grid','float:left'],ans:1}] }
  ]},
  { id:4, tag:'Motion', title:'Animation Principles', desc:'Bring your designs to life with timing, easing, and motion.', image:'https://picsum.photos/seed/motion4/400/250', modules:[
    { id:401, title:'Easing Functions', content:'Easing controls the acceleration of animation. ease-in-out feels natural and organic, while linear animation feels robotic and mechanical.', quiz:[{q:'Linear easing feels?',options:['Natural','Robotic','Bouncy'],ans:1},{q:'Default CSS easing?',options:['ease','linear','bounce'],ans:0}] },
    { id:402, title:'Micro-interactions', content:'Micro-interactions are small animations that provide feedback on user actions. They make interfaces feel alive and responsive.', quiz:[{q:'They provide?',options:['Nothing','Feedback','Error'],ans:1},{q:'Example?',options:['Page load','Button hover','Layout shift'],ans:1}] }
  ]},
  { id:5, tag:'Branding', title:'Brand Identity', desc:'Create cohesive visual languages including logos and guidelines.', image:'https://picsum.photos/seed/brand5/400/250', modules:[
    { id:501, title:'Logo Design', content:'Great logos are simple, memorable, appropriate, timeless, and versatile. Vector formats ensure scalability across all sizes and media.', quiz:[{q:'Simpler logos are?',options:['Bad','More memorable','Boring'],ans:1},{q:'Best format?',options:['Raster','Vector','PNG only'],ans:1}] }
  ]}
]

const DB = {
  init() {
    if (!localStorage.getItem('sod_courses')) localStorage.setItem('sod_courses', JSON.stringify(COURSES))
    if (!localStorage.getItem('sod_users')) localStorage.setItem('sod_users', '[]')
    if (!localStorage.getItem('sod_results')) localStorage.setItem('sod_results', '[]')
    if (!localStorage.getItem('sod_notes')) localStorage.setItem('sod_notes', '[]')
    let u = JSON.parse(localStorage.getItem('sod_users'))
    if (!u.find(x => x.email === 'admin@sod.com')) {
      u.push({ name: 'Admin', email: 'admin@sod.com', password: 'admin123', role: 'admin' })
      localStorage.setItem('sod_users', JSON.stringify(u))
    }
  },
  get: k => { try { return JSON.parse(localStorage.getItem(k)) || [] } catch { return [] } },
  save: (k, d) => localStorage.setItem(k, JSON.stringify(d))
}

DB.init()

export const useAppStore = defineStore('app', () => {
  const currentUser = ref(null)
  const currentCourse = ref(null)
  const currentModuleIdx = ref(0)
  const toasts = ref([])

  const userResults = computed(() =>
    currentUser.value ? DB.get('sod_results').filter(r => r.userEmail === currentUser.value.email) : []
  )

  function login(user) {
    currentUser.value = user
    showToast(`Welcome ${user.name.split(' ')[0]}! 🎉`, 'success')
  }

  function logout() {
    currentUser.value = null
  }

  function getUsers() { return DB.get('sod_users') }
  function getResults() { return DB.get('sod_results') }
  function getNotes() { return DB.get('sod_notes') }
  function saveNotes(n) { DB.save('sod_notes', n) }
  function saveResult(r) {
    const res = DB.get('sod_results')
    const ei = res.findIndex(x => x.userEmail === r.userEmail && x.moduleId === r.moduleId)
    if (ei > -1) res[ei] = r; else res.push(r)
    DB.save('sod_results', res)
  }
  function resetProgress() {
    DB.save('sod_results', [])
  }

  function tryLogin(email, password) {
    const users = DB.get('sod_users')
    const u = users.find(x => x.email === email && x.password === password)
    if (u) { login(u); return true }
    return false
  }

  function signUp(name, email, password) {
    const users = DB.get('sod_users')
    if (users.find(x => x.email === email)) return false
    const nu = { name, email, password, role: 'student', joined: new Date().toISOString() }
    users.push(nu)
    DB.save('sod_users', users)
    login(nu)
    return true
  }

  let toastId = 0
  function showToast(msg, type = 'success') {
    const id = ++toastId
    toasts.value.push({ id, msg, type })
    setTimeout(() => {
      toasts.value = toasts.value.filter(t => t.id !== id)
    }, 3000)
  }

  return {
    currentUser, currentCourse, currentModuleIdx, toasts, userResults,
    login, logout, tryLogin, signUp, showToast,
    getUsers, getResults, getNotes, saveNotes, saveResult, resetProgress
  }
})
