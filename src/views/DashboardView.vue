<template>
  <div class="dashboard-container">
    <HolographicBackground />

    <aside class="sidebar">
      <h2>Pocket Coach</h2>
      <nav>
        <ul>
          <li :class="{ active: currentView === 'dashboard' }" @click="currentView = 'dashboard'">Dashboard</li>
          <li :class="{ active: currentView === 'chat' }" @click="currentView = 'chat'">Chat Motivacional</li>
          <li :class="{ active: currentView === 'goals' }" @click="currentView = 'goals'">Metas Guiadas</li>
          <li :class="{ active: currentView === 'plan' }" @click="currentView = 'plan'">Plano Semanal</li>
          <li :class="{ active: currentView === 'personality' }" @click="currentView = 'personality'">Teste</li>
          <li :class="{ active: currentView === 'notes' }" @click="currentView = 'notes'">Reflexões</li>
          <li :class="{ active: currentView === 'meals' }" @click="currentView = 'meals'">Refeições</li>
        </ul>
      </nav>
    </aside>

    <main class="main-dashboard">
      <div v-if="currentView === 'dashboard'" class="welcome-section">
        <div class="welcome-card">
          <h1>Bem-vindo(a) ao Pocket Coach</h1>
          <p class="quote">"{{ fraseDoDia }}"</p>
        </div>

        <div class="mood-section">
          <h3>Como você está hoje?</h3>
          <div class="moods">
            <span
              v-for="m in moodOptions"
              :key="m"
              class="mood"
              :class="{ active: m === mood }"
              @click="updateMood(m)"
            >
              {{ m }}
            </span>
          </div>
          <p class="feedback">{{ moodFeedback }}</p>
        </div>

        <div class="cards-grid">
          <div
            class="card"
            v-for="card in cards"
            :key="card.title"
            @click="currentView = card.route"
          >
            <h2>{{ card.title }}</h2>
            <p>{{ card.description }}</p>
            <button>Acessar</button>
          </div>
        </div>

        <div class="daily-info">
          <div class="info-card">
            <h3>Energia do Dia</h3>
            <div class="energy-bar">
              <div class="fill" :style="{ width: energyLevel + '%' }"></div>
            </div>
            <p>{{ energyLevel }}%</p>
          </div>

          <div class="info-card">
            <h3>Progresso Semanal</h3>
            <div class="progress-circle">
              <svg width="100" height="100">
                <circle cx="50" cy="50" r="40" class="bg" />
                <circle
                  cx="50" cy="50" r="40"
                  class="fg"
                  :stroke-dashoffset="dashOffset"
                />
              </svg>
              <div class="text">{{ weeklyProgress }}%</div>
            </div>
          </div>
        </div>
      </div>

      <ChatView v-else-if="currentView === 'chat'" @back="currentView = 'dashboard'" />
      <GoalsView v-else-if="currentView === 'goals'" @back="currentView = 'dashboard'" />
      <WeeklyPlanView v-else-if="currentView === 'plan'" @back="currentView = 'dashboard'" />
      <PersonalityTestView v-else-if="currentView === 'personality'" @back="currentView = 'dashboard'" />
      <ReflectionNotesView v-else-if="currentView === 'notes'" @back="currentView = 'dashboard'" />
      <HealthyMealsView v-else-if="currentView === 'meals'" @back="currentView = 'dashboard'" />
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import HolographicBackground from "../components/HolographicBackground.vue";
import ChatView from "./ChatView.vue";
import GoalsView from "./GoalsView.vue";
import WeeklyPlanView from "./WeeklyPlanView.vue";
import PersonalityTestView from "./PersonalityTestView.vue";
import ReflectionNotesView from "./ReflectionNotesView.vue";
import HealthyMealsView from "./HealthyMealsView.vue";
import { fraseMotivacional, feedbackHumor } from "../utils/iaFunctions.js";

const currentView = ref("dashboard");
const fraseDoDia = ref("");
const energyLevel = ref(72);
const weeklyProgress = ref(53);
const mood = ref(localStorage.getItem("mood") || "😊");
const moodOptions = ["😔", "😐", "🙂", "😊", "🤩"];

const moodFeedback = computed(() => feedbackHumor(mood.value));

const cards = [
  { title: "Chat Motivacional", description: "Converse com seu coach virtual", route: "chat" },
  { title: "Metas Guiadas", description: "Crie e acompanhe suas metas", route: "goals" },
  { title: "Plano Semanal", description: "Organize sua semana", route: "plan" },
  { title: "Teste de Personalidade", description: "Descubra seu perfil", route: "personality" },
  { title: "Notas de Reflexão", description: "Escreva seus pensamentos", route: "notes" },
  { title: "Refeições Saudáveis", description: "Sugestões do dia", route: "meals" }
];

const dashArray = 2 * Math.PI * 40;
const dashOffset = computed(() => dashArray - (dashArray * weeklyProgress.value / 100));

onMounted(() => {
  fraseDoDia.value = fraseMotivacional();
});

function updateMood(newMood) {
  mood.value = newMood;
  localStorage.setItem("mood", newMood);
}
</script>

<style scoped>
.dashboard-container {
  display: flex;
  min-height: 100vh;
  color: #fff;
  perspective: 1200px;
  overflow-x: hidden;
  position: relative;
  z-index: 1;
}

.sidebar {
  width: 220px;
  background: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(18px);
  display: flex;
  flex-direction: column;
  padding: 30px 20px;
  border-right: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 4px 0 24px rgba(0, 0, 0, 0.5);
  position: relative;
  z-index: 2;
}

.sidebar h2 {
  font-size: 24px;
  margin-bottom: 30px;
  text-shadow: 0 0 12px #3A7BFA;
}

.sidebar ul {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.sidebar li {
  cursor: pointer;
  padding: 10px 12px;
  border-radius: 12px;
  transition: 0.25s;
  text-shadow: 0 0 6px #3A7BFA88;
}

.sidebar li:hover,
.sidebar li.active {
  transform: translateX(6px);
  background: rgba(58, 123, 250, 0.2);
  box-shadow: 0 0 12px #3A7BFA88;
}

.main-dashboard {
  flex: 1;
  padding: 40px 60px;
  display: flex;
  flex-direction: column;
  gap: 30px;
  position: relative;
  z-index: 2;
  overflow-y: auto;
  max-height: 100vh;
}

.welcome-section {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.welcome-card {
  padding: 30px;
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(22px);
  box-shadow: 0 0 32px rgba(58, 123, 250, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.15);
  text-align: center;
  animation: fadeIn 0.7s ease;
}

.welcome-card h1 {
  font-size: 32px;
  margin-bottom: 12px;
  text-shadow: 0 0 12px #3A7BFA;
}

.quote {
  font-size: 18px;
  opacity: 0.9;
  font-style: italic;
}

.mood-section {
  padding: 24px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(18px);
  border: 1px solid rgba(255, 255, 255, 0.12);
  animation: fadeIn 0.8s ease;
}

.mood-section h3 {
  margin-bottom: 16px;
  text-shadow: 0 0 8px #3A7BFA;
}

.moods {
  display: flex;
  gap: 20px;
  justify-content: center;
  margin-bottom: 16px;
}

.mood {
  font-size: 36px;
  cursor: pointer;
  transition: transform 0.2s ease;
}

.mood:hover {
  transform: scale(1.3);
}

.mood.active {
  transform: scale(1.4);
  filter: drop-shadow(0 0 8px #3A7BFA);
}

.feedback {
  text-align: center;
  opacity: 0.85;
  font-size: 15px;
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px;
}

.card {
  padding: 24px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(18px);
  border: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  transform-style: preserve-3d;
  cursor: pointer;
  animation: fadeIn 0.9s ease;
}

.card h2 {
  margin-bottom: 12px;
  text-shadow: 0 0 8px #3A7BFAaa;
  font-size: 20px;
}

.card p {
  opacity: 0.85;
  margin-bottom: 20px;
  font-size: 14px;
}

.card button {
  padding: 10px 18px;
  border-radius: 12px;
  border: none;
  background: #3A7BFA;
  color: #fff;
  cursor: pointer;
  box-shadow: 0 0 10px #3A7BFA55;
  transition: 0.25s;
  width: 100%;
}

.card button:hover {
  transform: translateY(-2px) scale(1.02);
  box-shadow: 0 0 16px #3A7BFAaa;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(58, 123, 250, 0.5);
}

.daily-info {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
}

.info-card {
  padding: 24px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(18px);
  border: 1px solid rgba(255, 255, 255, 0.12);
  text-align: center;
  animation: fadeIn 1s ease;
}

.info-card h3 {
  margin-bottom: 16px;
  text-shadow: 0 0 8px #3A7BFA;
}

.energy-bar {
  width: 100%;
  height: 12px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  margin-bottom: 12px;
  overflow: hidden;
}

.fill {
  height: 100%;
  background: #3A7BFA;
  border-radius: 12px;
  box-shadow: 0 0 12px #3A7BFA;
  transition: width 0.4s ease;
}

.progress-circle {
  position: relative;
  width: 100px;
  margin: 0 auto 12px;
}

svg circle {
  fill: none;
  stroke-width: 6;
  stroke-linecap: round;
}

.bg {
  stroke: rgba(255, 255, 255, 0.1);
}

.fg {
  stroke: #3A7BFA;
  stroke-dasharray: 251;
  transition: stroke-dashoffset 0.4s ease;
  filter: drop-shadow(0 0 6px #3A7BFA);
}

.progress-circle .text {
  position: absolute;
  top: 35px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 18px;
  font-weight: 600;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 900px) {
  .dashboard-container {
    flex-direction: column;
  }

  .sidebar {
    width: 100%;
    flex-direction: row;
    overflow-x: auto;
  }

  .sidebar ul {
    flex-direction: row;
  }

  .main-dashboard {
    padding: 20px;
  }
}
</style>
