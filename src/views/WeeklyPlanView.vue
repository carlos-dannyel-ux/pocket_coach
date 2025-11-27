<template>
  <div class="plan-container">
    <div class="header">
      <button class="back-btn" @click="$emit('back')">← Voltar</button>
      <h1>Planejamento Semanal</h1>
      <p class="subtitle">Seu guia holográfico da semana ✨</p>
    </div>

    <button class="generate-btn" @click="generatePlan">
      Gerar novo plano
    </button>

    <div class="week-grid">
      <div
        class="day-card"
        v-for="(day, index) in weeklyPlan"
        :key="index"
      >
        <h2 class="day-title">{{ day.day }}</h2>

        <textarea
          v-model="day.activity"
          @input="savePlan"
          class="activity-box"
        ></textarea>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { gerarPlanoSemanal } from "../utils/iaFunctions.js";

defineEmits(['back']);

const weeklyPlan = ref([]);

onMounted(() => {
  const stored = localStorage.getItem("weeklyPlan");
  if (stored) {
    weeklyPlan.value = JSON.parse(stored);
  } else {
    generatePlan();
  }
});

function savePlan() {
  localStorage.setItem("weeklyPlan", JSON.stringify(weeklyPlan.value));
}

function generatePlan() {
  weeklyPlan.value = gerarPlanoSemanal();
  savePlan();
}
</script>

<style scoped>
.plan-container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 20px;
  font-family: 'Poppins', sans-serif;
  color: #fff;
  animation: fadeIn 0.5s ease;
}

.header {
  text-align: center;
  margin-bottom: 24px;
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

.header h1 {
  font-size: 34px;
  font-weight: 600;
  text-shadow: 0 0 12px #3A7BFAaa;
}

.subtitle {
  margin-top: 8px;
  opacity: 0.75;
}

.generate-btn {
  display: block;
  margin: 0 auto 30px;
  padding: 14px 28px;
  border-radius: 14px;
  border: none;
  background: #3A7BFA;
  color: #fff;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: 0.25s ease;
  box-shadow: 0 0 12px #3A7BFA50;
}

.generate-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 0 20px #3A7BFA80;
}

.week-grid {
  display: grid;
  gap: 22px;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
}

.day-card {
  padding: 22px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.10);
  border: 1px solid rgba(255, 255, 255, 0.22);
  backdrop-filter: blur(18px);
  box-shadow: 0 0 18px rgba(0, 0, 0, 0.35);
  animation: cardFade 0.5s ease;
  transition: 0.25s;
}

.day-card:hover {
  transform: translateY(-4px) scale(1.02);
  box-shadow: 0 0 24px #3A7BFA90;
}

.day-title {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 14px;
  text-shadow: 0 0 8px #3A7BFAaa;
}

.activity-box {
  width: 100%;
  height: 130px;
  padding: 12px;
  border-radius: 12px;
  border: none;
  resize: none;
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
  backdrop-filter: blur(14px);
  outline: none;
  transition: 0.2s;
  font-family: inherit;
  font-size: 14px;
  line-height: 1.6;
}

.activity-box::placeholder {
  color: rgba(255, 255, 255, 0.4);
}

.activity-box:focus {
  box-shadow: 0 0 12px #3A7BFAaa;
  background: rgba(255, 255, 255, 0.2);
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes cardFade {
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
