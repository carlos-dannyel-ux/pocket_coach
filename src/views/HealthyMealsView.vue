<template>
  <div class="meals-container">
    <div class="meals-header">
      <button class="back-btn" @click="$emit('back')">← Voltar</button>
      <h1>Refeições Saudáveis</h1>
      <p class="subtitle">Sugestões nutritivas para o seu dia</p>
    </div>

    <button class="refresh-btn" @click="refreshMeals">
      🔄 Gerar novas sugestões
    </button>

    <div class="meals-section">
      <div class="meal-category">
        <h2>☀️ Café da Manhã</h2>
        <div class="meal-card">
          <h3>{{ meals.cafe.nome }}</h3>
          <p>{{ meals.cafe.desc }}</p>
        </div>
      </div>

      <div class="meal-category">
        <h2>🍽️ Almoço</h2>
        <div class="meal-card">
          <h3>{{ meals.almoco.nome }}</h3>
          <p>{{ meals.almoco.desc }}</p>
        </div>
      </div>

      <div class="meal-category">
        <h2>🌙 Jantar</h2>
        <div class="meal-card">
          <h3>{{ meals.jantar.nome }}</h3>
          <p>{{ meals.jantar.desc }}</p>
        </div>
      </div>
    </div>

    <div class="tips-section">
      <h2>💡 Dicas de Alimentação Saudável</h2>
      <div class="tips-grid">
        <div class="tip-card" v-for="(tip, index) in tips" :key="index">
          <span class="tip-icon">{{ tip.icon }}</span>
          <p>{{ tip.text }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { refeicoesDoDia } from "../utils/iaFunctions.js";

defineEmits(['back']);

const meals = ref({
  cafe: { nome: "", desc: "" },
  almoco: { nome: "", desc: "" },
  jantar: { nome: "", desc: "" }
});

const tips = [
  { icon: "💧", text: "Beba pelo menos 2L de água por dia" },
  { icon: "🥗", text: "Inclua vegetais coloridos em suas refeições" },
  { icon: "🍎", text: "Prefira frutas frescas como sobremesa" },
  { icon: "🥜", text: "Adicione proteínas em todas as refeições" },
  { icon: "⏰", text: "Mantenha horários regulares para comer" },
  { icon: "🚫", text: "Evite alimentos ultraprocessados" }
];

onMounted(() => {
  const stored = localStorage.getItem("todayMeals");
  const storedDate = localStorage.getItem("mealsDate");
  const today = new Date().toDateString();

  if (stored && storedDate === today) {
    meals.value = JSON.parse(stored);
  } else {
    refreshMeals();
  }
});

function refreshMeals() {
  meals.value = refeicoesDoDia();
  const today = new Date().toDateString();
  localStorage.setItem("todayMeals", JSON.stringify(meals.value));
  localStorage.setItem("mealsDate", today);
}
</script>

<style scoped>
.meals-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px;
  color: #fff;
  font-family: 'Poppins', sans-serif;
  animation: fadeIn 0.5s ease;
}

.meals-header {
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
  margin-bottom: 8px;
}

.subtitle {
  opacity: 0.8;
}

.refresh-btn {
  display: block;
  margin: 0 auto 30px;
  padding: 12px 24px;
  border-radius: 12px;
  border: none;
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
  cursor: pointer;
  transition: 0.2s;
  backdrop-filter: blur(12px);
  font-size: 15px;
  font-weight: 500;
}

.refresh-btn:hover {
  box-shadow: 0 0 16px #3A7BFA55;
  background: rgba(255, 255, 255, 0.18);
  transform: translateY(-2px);
}

.meals-section {
  display: grid;
  gap: 24px;
  margin-bottom: 40px;
}

.meal-category h2 {
  font-size: 24px;
  margin-bottom: 14px;
  text-shadow: 0 0 8px #3A7BFA88;
}

.meal-card {
  padding: 24px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.18);
  text-align: center;
  transition: 0.25s;
  animation: mealSlide 0.6s ease;
}

.meal-card:hover {
  box-shadow: 0 0 20px #3A7BFA80;
  transform: translateY(-4px);
}

.meal-card h3 {
  font-size: 20px;
  margin-bottom: 10px;
  text-shadow: 0 0 6px #3A7BFA77;
}

.meal-card p {
  opacity: 0.85;
  font-size: 15px;
}

.tips-section {
  margin-top: 40px;
}

.tips-section h2 {
  text-align: center;
  font-size: 26px;
  margin-bottom: 24px;
  text-shadow: 0 0 10px #3A7BFA88;
}

.tips-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 18px;
}

.tip-card {
  padding: 20px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.12);
  text-align: center;
  transition: 0.25s;
  animation: tipFade 0.7s ease;
}

.tip-card:hover {
  background: rgba(255, 255, 255, 0.12);
  transform: translateY(-3px);
  box-shadow: 0 0 16px #3A7BFA50;
}

.tip-icon {
  font-size: 32px;
  display: block;
  margin-bottom: 10px;
}

.tip-card p {
  font-size: 14px;
  opacity: 0.9;
  line-height: 1.5;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes mealSlide {
  from { opacity: 0; transform: translateX(-15px); }
  to { opacity: 1; transform: translateX(0); }
}

@keyframes tipFade {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}
</style>
