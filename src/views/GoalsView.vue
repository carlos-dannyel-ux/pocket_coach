<template>
  <div class="goals-container">
    <div class="goals-header">
      <button class="back-btn" @click="$emit('back')">← Voltar</button>
      <h1 class="title">Metas Guiadas</h1>
      <p class="subtitle">Crie suas metas, divida em etapas e acompanhe seu progresso</p>
    </div>

    <form class="goal-form" @submit.prevent="addGoal">
      <input v-model="newGoal" placeholder="Nome da meta..." />
      <textarea v-model="newDescription" placeholder="Descrição da meta..."></textarea>
      <button class="create-btn" type="submit">Criar Meta</button>
    </form>

    <div class="goals-list">
      <div v-for="goal in goals" :key="goal.id" class="goal-card">
        <div class="goal-header">
          <h2>{{ goal.title }}</h2>
          <button class="delete-btn" @click="deleteGoal(goal.id)">✖</button>
        </div>

        <p class="description">{{ goal.description }}</p>

        <div class="progress-bar">
          <div class="fill" :style="{ width: goalProgress(goal) + '%' }"></div>
        </div>
        <p class="percentage">{{ goalProgress(goal) }}% completo</p>

        <div class="steps-section">
          <h3>Mini Etapas</h3>

          <div class="steps-list">
            <div
              v-for="step in goal.steps"
              :key="step.id"
              class="step"
            >
              <input
                type="checkbox"
                v-model="step.done"
                @change="saveGoals"
              />
              <span :class="{ done: step.done }">{{ step.text }}</span>
            </div>
          </div>

          <div class="add-step">
            <input
              v-model="goal.newStep"
              placeholder="Nova mini etapa..."
              @keyup.enter="addStep(goal)"
            />
            <button class="add-step-btn" type="button" @click="addStep(goal)">+</button>
          </div>
        </div>
      </div>

      <div v-if="goals.length === 0" class="empty-state">
        <p>Nenhuma meta criada ainda. Comece agora!</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

defineEmits(['back']);

const newGoal = ref("");
const newDescription = ref("");
const goals = ref([]);

onMounted(() => {
  const stored = localStorage.getItem("goals");
  if (stored) goals.value = JSON.parse(stored);
});

function saveGoals() {
  localStorage.setItem("goals", JSON.stringify(goals.value));
}

function addGoal() {
  if (!newGoal.value.trim()) return;

  goals.value.push({
    id: Date.now(),
    title: newGoal.value,
    description: newDescription.value,
    steps: [],
    newStep: ""
  });

  newGoal.value = "";
  newDescription.value = "";
  saveGoals();
}

function deleteGoal(id) {
  goals.value = goals.value.filter(g => g.id !== id);
  saveGoals();
}

function addStep(goal) {
  if (!goal.newStep.trim()) return;

  goal.steps.push({
    id: Date.now(),
    text: goal.newStep,
    done: false
  });

  goal.newStep = "";
  saveGoals();
}

function goalProgress(goal) {
  if (goal.steps.length === 0) return 0;
  const done = goal.steps.filter(s => s.done).length;
  return Math.round((done / goal.steps.length) * 100);
}
</script>

<style scoped>
.goals-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px;
  color: #fff;
  font-family: 'Poppins', sans-serif;
  animation: fadeIn 0.5s ease;
}

.goals-header {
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

.title {
  font-size: 32px;
  font-weight: 600;
  text-shadow: 0 0 12px #3A7BFA;
}

.subtitle {
  margin-top: 8px;
  opacity: 0.8;
}

.goal-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 30px;
  padding: 24px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(18px);
  border: 1px solid rgba(255, 255, 255, 0.15);
}

.goal-form input,
.goal-form textarea {
  padding: 14px;
  border-radius: 14px;
  border: none;
  color: #fff;
  background: rgba(255, 255, 255, 0.10);
  backdrop-filter: blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.20);
  font-family: inherit;
  font-size: 15px;
}

.goal-form textarea {
  min-height: 80px;
  resize: vertical;
}

.goal-form input::placeholder,
.goal-form textarea::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

.create-btn {
  padding: 14px;
  border-radius: 14px;
  border: none;
  background: #3A7BFA;
  color: #fff;
  cursor: pointer;
  transition: 0.2s;
  font-weight: 500;
}

.create-btn:hover {
  box-shadow: 0 0 16px #3A7BFA;
  transform: translateY(-2px);
}

.goals-list {
  display: grid;
  gap: 24px;
}

.goal-card {
  padding: 24px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(18px);
  border: 1px solid rgba(255, 255, 255, 0.18);
  box-shadow: 0 10px 35px rgba(0, 0, 0, 0.25);
  animation: cardSlide 0.5s ease;
}

.goal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.goal-header h2 {
  font-size: 22px;
  text-shadow: 0 0 8px #3A7BFA;
}

.delete-btn {
  background: transparent;
  border: none;
  color: #ff6b6b;
  cursor: pointer;
  font-size: 20px;
  padding: 4px 8px;
  transition: 0.2s;
}

.delete-btn:hover {
  color: #ff5252;
  transform: scale(1.2);
}

.description {
  margin-bottom: 16px;
  opacity: 0.85;
  line-height: 1.5;
}

.progress-bar {
  height: 10px;
  background: rgba(255, 255, 255, 0.10);
  border-radius: 20px;
  margin-bottom: 8px;
  overflow: hidden;
}

.fill {
  height: 100%;
  background: #3A7BFA;
  box-shadow: 0 0 12px #3A7BFA;
  transition: width 0.35s ease;
}

.percentage {
  font-size: 14px;
  margin-bottom: 20px;
  opacity: 0.7;
}

.steps-section h3 {
  margin-bottom: 12px;
  font-size: 18px;
  text-shadow: 0 0 6px #3A7BFA88;
}

.steps-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 14px;
}

.step {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 8px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.05);
}

.step input[type="checkbox"] {
  width: 18px;
  height: 18px;
  cursor: pointer;
}

.step span {
  flex: 1;
  transition: 0.2s;
}

.step span.done {
  text-decoration: line-through;
  opacity: 0.5;
}

.add-step {
  display: flex;
  gap: 10px;
  margin-top: 12px;
}

.add-step input {
  flex: 1;
  padding: 12px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.20);
  font-size: 14px;
}

.add-step input::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

.add-step-btn {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: none;
  background: #3A7BFA;
  color: white;
  font-size: 24px;
  cursor: pointer;
  transition: 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.add-step-btn:hover {
  box-shadow: 0 0 16px #3A7BFA;
  transform: scale(1.1);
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

@keyframes cardSlide {
  from { opacity: 0; transform: translateY(15px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
