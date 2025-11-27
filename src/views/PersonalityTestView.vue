<template>
  <div class="test-container">
    <div class="header">
      <button class="back-btn" @click="$emit('back')">← Voltar</button>
      <h1>Teste de Personalidade</h1>
      <p class="subtitle">Descubra seu estilo dominante ✨</p>
    </div>

    <div class="progress-bar">
      <div class="fill" :style="{ width: progress + '%' }"></div>
    </div>

    <div v-if="step < questions.length" class="question-card">
      <h2 class="question">{{ questions[step].q }}</h2>

      <div class="answers">
        <button
          v-for="(opt, idx) in questions[step].options"
          :key="idx"
          @click="selectOption(opt.type)"
          class="answer-btn"
        >
          {{ opt.text }}
        </button>
      </div>
    </div>

    <div v-else class="result-card">
      <h2 class="result-title">Seu perfil é:</h2>
      <h1 class="profile neon">{{ resultProfile.name }}</h1>

      <p class="description">{{ resultProfile.description }}</p>

      <button class="restart-btn" @click="restartTest">
        Refazer Teste
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { calcularPersonalidade } from "../utils/iaFunctions.js";

defineEmits(['back']);

const step = ref(0);
const answers = ref({
  executor: 0,
  criativo: 0,
  refletivo: 0
});

onMounted(() => {
  const stored = localStorage.getItem("personalityTest");
  if (stored) {
    const parsed = JSON.parse(stored);
    step.value = parsed.step;
    answers.value = parsed.answers;
  }
});

const questions = [
  {
    q: "Quando surge um desafio, o que você faz?",
    options: [
      { text: "Ação imediata", type: "executor" },
      { text: "Criar ideias alternativas", type: "criativo" },
      { text: "Parar e analisar profundamente", type: "refletivo" }
    ]
  },
  {
    q: "Em um projeto novo, você prefere:",
    options: [
      { text: "Colocar a mão na massa", type: "executor" },
      { text: "Criar algo inovador", type: "criativo" },
      { text: "Planejar cada etapa", type: "refletivo" }
    ]
  },
  {
    q: "Seu foco está mais em:",
    options: [
      { text: "Resultados rápidos", type: "executor" },
      { text: "Expressão e liberdade", type: "criativo" },
      { text: "Entendimento profundo", type: "refletivo" }
    ]
  },
  {
    q: "Como você aprende melhor?",
    options: [
      { text: "Fazendo", type: "executor" },
      { text: "Explorando novas ideias", type: "criativo" },
      { text: "Observando e analisando", type: "refletivo" }
    ]
  },
  {
    q: "Quando precisa tomar uma decisão:",
    options: [
      { text: "Tomo rápido", type: "executor" },
      { text: "Busco inspiração", type: "criativo" },
      { text: "Analiso prós e contras", type: "refletivo" }
    ]
  },
  {
    q: "Como você reage sob pressão?",
    options: [
      { text: "Ajo com força total", type: "executor" },
      { text: "Penso fora da caixa", type: "criativo" },
      { text: "Me fecho e analiso", type: "refletivo" }
    ]
  },
  {
    q: "Seu ambiente ideal é:",
    options: [
      { text: "Movimentado e rápido", type: "executor" },
      { text: "Colorido e livre", type: "criativo" },
      { text: "Calmo e organizado", type: "refletivo" }
    ]
  },
  {
    q: "O que mais te irrita?",
    options: [
      { text: "Lentidão", type: "executor" },
      { text: "Rotina rígida", type: "criativo" },
      { text: "Desorganização", type: "refletivo" }
    ]
  },
  {
    q: "Quando trabalha em equipe:",
    options: [
      { text: "Puxa a responsabilidade", type: "executor" },
      { text: "Traz ideias novas", type: "criativo" },
      { text: "Organiza e planeja", type: "refletivo" }
    ]
  },
  {
    q: "Seu maior ponto forte é:",
    options: [
      { text: "Determinação", type: "executor" },
      { text: "Criatividade", type: "criativo" },
      { text: "Clareza mental", type: "refletivo" }
    ]
  }
];

function selectOption(type) {
  answers.value[type]++;
  step.value++;
  saveProgress();
}

function saveProgress() {
  localStorage.setItem("personalityTest", JSON.stringify({
    step: step.value,
    answers: answers.value
  }));
}

function restartTest() {
  step.value = 0;
  answers.value = { executor: 0, criativo: 0, refletivo: 0 };
  saveProgress();
}

const progress = computed(() => (step.value / questions.length) * 100);

const resultProfile = computed(() => {
  if (step.value < questions.length) return {};
  return calcularPersonalidade(answers.value);
});
</script>

<style scoped>
.test-container {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
  color: #fff;
  font-family: 'Poppins', sans-serif;
  animation: fadeIn 0.5s ease;
}

.header {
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

.header h1 {
  font-size: 32px;
  font-weight: 600;
  text-shadow: 0 0 12px #3A7BFA90;
}

.subtitle {
  margin-top: 8px;
  opacity: 0.8;
}

.progress-bar {
  width: 100%;
  height: 12px;
  background: rgba(255, 255, 255, 0.12);
  border-radius: 20px;
  overflow: hidden;
  margin-bottom: 30px;
}

.fill {
  height: 100%;
  background: #3A7BFA;
  box-shadow: 0 0 14px #3A7BFAaa;
  transition: width 0.4s ease;
}

.question-card {
  padding: 30px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.22);
  backdrop-filter: blur(18px);
  animation: slideIn 0.4s ease;
}

.question {
  margin-bottom: 24px;
  text-shadow: 0 0 6px #3A7BFA99;
  font-size: 22px;
}

.answers {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.answer-btn {
  padding: 16px;
  border-radius: 14px;
  border: none;
  background: rgba(255, 255, 255, 0.16);
  color: white;
  cursor: pointer;
  transition: 0.25s;
  font-size: 16px;
  text-align: left;
}

.answer-btn:hover {
  box-shadow: 0 0 16px #3A7BFAaa;
  transform: translateY(-3px);
  background: rgba(255, 255, 255, 0.22);
}

.result-card {
  padding: 40px;
  text-align: center;
  animation: slideIn 0.5s ease;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 24px;
  backdrop-filter: blur(18px);
  border: 1px solid rgba(255, 255, 255, 0.18);
}

.result-title {
  font-size: 22px;
  margin-bottom: 16px;
  opacity: 0.9;
}

.profile {
  font-size: 48px;
  margin: 20px 0;
  font-weight: 700;
}

.neon {
  text-shadow: 0 0 20px #3A7BFA;
}

.description {
  font-size: 18px;
  line-height: 1.6;
  margin-bottom: 30px;
  opacity: 0.9;
}

.restart-btn {
  padding: 14px 28px;
  border-radius: 14px;
  background: #3A7BFA;
  color: white;
  border: none;
  cursor: pointer;
  transition: 0.25s;
  font-size: 16px;
  font-weight: 500;
}

.restart-btn:hover {
  box-shadow: 0 0 20px #3A7BFA;
  transform: translateY(-2px);
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes slideIn {
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
