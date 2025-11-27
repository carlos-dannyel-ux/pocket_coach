<template>
  <div class="notes-container">
    <div class="notes-header">
      <button class="back-btn" @click="$emit('back')">← Voltar</button>
      <h1>Reflexões</h1>
      <p class="subtitle">Escreva seus pensamentos e insights diários</p>
    </div>

    <form @submit.prevent="addNote" class="note-form">
      <input v-model="newTitle" placeholder="Título da nota..." />
      <textarea v-model="newContent" placeholder="Escreva aqui..."></textarea>
      <select v-model="newCategory">
        <option value="pessoal">Pessoal</option>
        <option value="trabalho">Trabalho</option>
        <option value="ideias">Ideias</option>
        <option value="gratidao">Gratidão</option>
      </select>
      <button type="submit">Adicionar Nota</button>
    </form>

    <div class="search-bar">
      <input v-model="searchTerm" placeholder="Buscar notas..." />
    </div>

    <div class="notes-grid">
      <div v-for="note in filteredNotes" :key="note.id" class="note-card" :data-category="note.category">
        <div class="note-header">
          <h3>{{ note.title }}</h3>
          <div class="note-actions">
            <button @click="toggleFavorite(note)" class="fav-btn" :class="{ active: note.favorite }">
              {{ note.favorite ? '⭐' : '☆' }}
            </button>
            <button @click="deleteNote(note.id)" class="delete-btn">🗑</button>
          </div>
        </div>
        <p class="note-content">{{ note.content }}</p>
        <div class="note-footer">
          <span class="category">{{ note.category }}</span>
          <span class="sentiment" :class="note.sentiment.toLowerCase()">{{ note.sentiment }}</span>
          <small class="date">{{ formatDate(note.date) }}</small>
        </div>
      </div>
    </div>

    <div v-if="filteredNotes.length === 0" class="empty-state">
      <p>Nenhuma nota encontrada. Comece a escrever!</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { analisarSentimento } from "../utils/iaFunctions.js";

defineEmits(['back']);

const newTitle = ref("");
const newContent = ref("");
const newCategory = ref("pessoal");
const notes = ref([]);
const searchTerm = ref("");

onMounted(() => {
  const stored = localStorage.getItem("reflectionNotes");
  if (stored) notes.value = JSON.parse(stored);
});

function saveNotes() {
  localStorage.setItem("reflectionNotes", JSON.stringify(notes.value));
}

function addNote() {
  if (!newTitle.value.trim()) return;

  const sentiment = analisarSentimento(newContent.value);

  notes.value.unshift({
    id: Date.now(),
    title: newTitle.value,
    content: newContent.value,
    category: newCategory.value,
    favorite: false,
    sentiment: sentiment,
    date: new Date().toISOString()
  });

  newTitle.value = "";
  newContent.value = "";
  newCategory.value = "pessoal";
  saveNotes();
}

function deleteNote(id) {
  notes.value = notes.value.filter(n => n.id !== id);
  saveNotes();
}

function toggleFavorite(note) {
  note.favorite = !note.favorite;
  saveNotes();
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

const filteredNotes = computed(() => {
  const favorites = notes.value.filter(n => n.favorite);
  const others = notes.value.filter(n => !n.favorite);

  const allNotes = [...favorites, ...others];

  return allNotes.filter(n =>
    n.title.toLowerCase().includes(searchTerm.value.toLowerCase()) ||
    n.content.toLowerCase().includes(searchTerm.value.toLowerCase())
  );
});
</script>

<style scoped>
.notes-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px;
  color: #fff;
  font-family: 'Poppins', sans-serif;
  animation: fadeIn 0.5s ease;
}

.notes-header {
  text-align: center;
  margin-bottom: 30px;
  position: relative;
}

.back-btn {
  position: absolute;
  left: 0;
  top: 0;
  padding: 10px 18px;
  border-radius: 12px;
  border: none;
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  cursor: pointer;
  transition: 0.2s;
  backdrop-filter: blur(10px);
}

.back-btn:hover {
  background: rgba(255, 255, 255, 0.15);
  box-shadow: 0 0 12px #3A7BFA55;
}

h1 {
  font-size: 32px;
  text-shadow: 0 0 12px #3A7BFA;
}

.subtitle {
  margin-top: 8px;
  opacity: 0.8;
}

.note-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
  padding: 24px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(18px);
  border: 1px solid rgba(255, 255, 255, 0.15);
}

.note-form input,
.note-form textarea,
.note-form select {
  padding: 12px;
  border-radius: 12px;
  border: none;
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
  backdrop-filter: blur(12px);
  font-family: inherit;
  font-size: 15px;
}

.note-form textarea {
  min-height: 100px;
  resize: vertical;
}

.note-form input::placeholder,
.note-form textarea::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

.note-form select {
  cursor: pointer;
}

.note-form button {
  padding: 12px;
  border: none;
  border-radius: 12px;
  background: #3A7BFA;
  color: #fff;
  cursor: pointer;
  transition: 0.2s;
  font-weight: 500;
}

.note-form button:hover {
  box-shadow: 0 0 16px #3A7BFA;
  transform: translateY(-2px);
}

.search-bar {
  margin-bottom: 24px;
}

.search-bar input {
  width: 100%;
  padding: 12px 18px;
  border-radius: 12px;
  border: none;
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  backdrop-filter: blur(12px);
  font-size: 15px;
}

.search-bar input::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

.notes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
}

.note-card {
  padding: 20px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.18);
  position: relative;
  transition: 0.25s;
  animation: noteSlide 0.5s ease;
}

.note-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 0 20px #3A7BFA70;
}

.note-card[data-category="pessoal"] {
  border-left: 3px solid #3A7BFA;
}

.note-card[data-category="trabalho"] {
  border-left: 3px solid #FF6EC7;
}

.note-card[data-category="ideias"] {
  border-left: 3px solid #0FF;
}

.note-card[data-category="gratidao"] {
  border-left: 3px solid #FFD700;
}

.note-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 10px;
}

.note-header h3 {
  flex: 1;
  font-size: 18px;
  text-shadow: 0 0 6px #3A7BFA88;
}

.note-actions {
  display: flex;
  gap: 8px;
}

.note-actions button {
  background: transparent;
  border: none;
  font-size: 18px;
  cursor: pointer;
  transition: 0.2s;
  padding: 4px;
}

.fav-btn {
  color: #FFD700;
}

.fav-btn.active {
  filter: drop-shadow(0 0 4px #FFD700);
}

.delete-btn {
  color: #ff6b6b;
}

.delete-btn:hover {
  transform: scale(1.2);
}

.note-content {
  margin-bottom: 12px;
  opacity: 0.9;
  line-height: 1.5;
  font-size: 14px;
}

.note-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  opacity: 0.7;
  font-size: 12px;
}

.category {
  padding: 4px 10px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.1);
  text-transform: capitalize;
}

.sentiment {
  padding: 4px 10px;
  border-radius: 8px;
  font-weight: 500;
}

.sentiment.positivo {
  background: rgba(46, 213, 115, 0.2);
  color: #2ed573;
}

.sentiment.negativo {
  background: rgba(255, 107, 107, 0.2);
  color: #ff6b6b;
}

.sentiment.neutro {
  background: rgba(255, 255, 255, 0.1);
  color: #ccc;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  opacity: 0.6;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes noteSlide {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
