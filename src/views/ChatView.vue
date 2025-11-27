<template>
  <div class="chat-container">
    <div class="chat-header">
      <button class="back-btn" @click="$emit('back')">← Voltar</button>
      <h2>Coach Virtual</h2>
      <p class="subtitle">Conversas motivacionais em tempo real</p>
    </div>

    <div class="messages" ref="messagesBox">
      <div
        v-for="(msg, index) in chat"
        :key="index"
        class="message"
        :class="msg.sender"
      >
        <p>{{ msg.text }}</p>
      </div>
    </div>

    <div class="input-area">
      <input
        v-model="userMessage"
        @keyup.enter="sendMessage"
        placeholder="Digite sua mensagem..."
      />
      <button @click="sendMessage">Enviar</button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, nextTick, onMounted } from "vue";
import { chatMotivacional } from "../utils/iaFunctions.js";

defineEmits(['back']);

const chat = ref([]);
const userMessage = ref("");
const messagesBox = ref();

onMounted(() => {
  const stored = localStorage.getItem("chatHistory");
  if (stored) {
    chat.value = JSON.parse(stored);
  } else {
    chat.value = [
      { sender: "ai", text: "Olá! Sou seu Coach Virtual. Como posso te ajudar hoje?" }
    ];
  }
});

watch(chat, async () => {
  await nextTick();
  if (messagesBox.value) {
    messagesBox.value.scrollTop = messagesBox.value.scrollHeight;
  }
  localStorage.setItem("chatHistory", JSON.stringify(chat.value));
}, { deep: true });

function sendMessage() {
  if (!userMessage.value.trim()) return;

  chat.value.push({ sender: "user", text: userMessage.value });

  const messageContent = userMessage.value;
  userMessage.value = "";

  setTimeout(() => {
    const reply = chatMotivacional(messageContent);
    chat.value.push({ sender: "ai", text: reply });
  }, 600);
}
</script>

<style scoped>
.chat-container {
  max-width: 900px;
  margin: 0 auto;
  color: #fff;
  padding: 20px;
  animation: fadeIn 0.5s ease;
}

.chat-header {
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

.chat-header h2 {
  font-size: 28px;
  font-weight: 600;
  text-shadow: 0 0 12px #3A7BFA;
}

.subtitle {
  margin-top: 6px;
  opacity: 0.8;
}

.messages {
  height: 500px;
  overflow-y: auto;
  padding: 20px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.18);
  backdrop-filter: blur(16px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.20);
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.messages::-webkit-scrollbar {
  width: 6px;
}

.messages::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 10px;
}

.messages::-webkit-scrollbar-thumb {
  background: #3A7BFA;
  border-radius: 10px;
}

.message {
  max-width: 75%;
  padding: 14px 18px;
  border-radius: 16px;
  animation: messageSlide 0.4s ease;
  word-wrap: break-word;
}

.message.user {
  align-self: flex-end;
  margin-left: auto;
  background: #3A7BFA;
  color: white;
  box-shadow: 0 0 10px #3A7BFA;
}

.message.ai {
  align-self: flex-start;
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.15);
}

.message p {
  margin: 0;
  line-height: 1.5;
}

.input-area {
  margin-top: 20px;
  display: flex;
  gap: 12px;
}

input {
  flex: 1;
  padding: 14px 18px;
  border-radius: 14px;
  border: none;
  outline: none;
  background: rgba(255, 255, 255, 0.10);
  color: #fff;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.15);
  font-size: 15px;
}

input::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

button {
  padding: 14px 24px;
  border-radius: 14px;
  background: #3A7BFA;
  color: #fff;
  border: none;
  cursor: pointer;
  transition: 0.2s;
  font-weight: 500;
}

button:hover {
  box-shadow: 0 0 16px #3A7BFA;
  transform: translateY(-2px);
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes messageSlide {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
