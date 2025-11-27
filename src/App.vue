<script setup lang="ts">
import DashboardView from './views/DashboardView.vue'
</script>

<template>
  <DashboardView />
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Poppins', sans-serif;
  background: linear-gradient(135deg, #0f0c29, #302b63, #24243e);
  min-height: 100vh;
  overflow-x: hidden;
}

#app {
  min-height: 100vh;
}

::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.05);
}

::-webkit-scrollbar-thumb {
  background: #3A7BFA;
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: #5A8FFF;
}

input,
textarea,
select,
button {
  font-family: 'Poppins', sans-serif;
}

input:focus,
textarea:focus,
select:focus {
  outline: none;
}

button {
  font-family: 'Poppins', sans-serif;
  cursor: pointer;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
</style>
