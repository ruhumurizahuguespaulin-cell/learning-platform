<template>
  <div class="animate-fade">
    <div class="page-header">
      <h2 class="page-title">My Notes 📝</h2>
    </div>
    <div class="card" style="margin-bottom:1rem;">
      <h3 style="margin-bottom:.9rem;">Add Note</h3>
      <textarea class="notes-area" v-model="newNote" placeholder="Write your notes here..."></textarea>
      <div style="display:flex;justify-content:flex-end;margin-top:.6rem;">
        <button class="btn btn-primary" @click="saveNote">Save Note</button>
      </div>
    </div>
    <div v-if="notes.length">
      <div v-for="(n, i) in notes" :key="i" class="note-item">
        <div>
          <div style="font-size:.7rem;color:var(--text-muted);margin-bottom:3px;">{{ n.date }}</div>
          <div style="font-size:.88rem;line-height:1.5;">{{ n.text }}</div>
        </div>
        <button class="note-del" @click="delNote(i)">🗑</button>
      </div>
    </div>
    <div v-else class="card" style="text-align:center;padding:2rem;color:var(--text-muted);">
      No notes yet. Write your first one above!
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAppStore } from '../store/app'

const store = useAppStore()
const newNote = ref('')
const notes = ref(store.getNotes())

function saveNote() {
  if (!newNote.value.trim()) { store.showToast('Note is empty', 'error'); return }
  notes.value.unshift({ text: newNote.value.trim(), date: new Date().toLocaleString() })
  store.saveNotes(notes.value)
  newNote.value = ''
  store.showToast('Note saved ✓')
}

function delNote(i) {
  notes.value.splice(i, 1)
  store.saveNotes(notes.value)
}
</script>
