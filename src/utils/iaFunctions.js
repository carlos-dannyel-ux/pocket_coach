export function chatMotivacional(input) {
  const respostas = [
    { key: "triste", text: "Sinto muito por isso. Lembre que todo dia é uma nova chance! 💙" },
    { key: "feliz", text: "Isso é ótimo! Continue espalhando boas vibrações ✨" },
    { key: "meta", text: "Metas são poderosas! Que tal começar com um passo pequeno hoje?" },
    { key: "ansioso", text: "Respire fundo. Você está no controle do agora. 🌿" },
    { key: "cansado", text: "Descanse. Você merece. Cuidar de você é prioridade. 💫" },
    { key: "desanimado", text: "Persistência é a chave. Cada desafio te torna mais forte." },
    { key: "sozinho", text: "Você não está sozinho. Eu estou aqui para te apoiar." },
    { key: "estresse", text: "Pare por um momento. Respire. Você pode lidar com isso." },
    { key: "motivação", text: "A motivação vem da ação. Dê o primeiro passo!" },
    { key: "objetivo", text: "Objetivos claros levam a resultados extraordinários." }
  ];

  const messageContent = input.toLowerCase();
  const trigger = respostas.find(r => messageContent.includes(r.key));

  if (trigger) {
    return trigger.text;
  }

  const defaultResponses = [
    "Entendi! Me conte mais sobre isso 💬",
    "Estou aqui para te apoiar. Como posso ajudar?",
    "Interessante! Continue compartilhando seus pensamentos.",
    "Lembre-se: você está no caminho certo. 🌟",
    "A sua única limitação é aquela que você acredita ter."
  ];

  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

export function gerarPlanoSemanal() {
  const defaultActivities = [
    "Missão Principal: escolha 1 tarefa que moverá sua vida para frente.",
    "Ação de Impacto: algo que te deixa mais perto do seu objetivo.",
    "Foco Pessoal: cuide de você hoje.",
    "Meta Curta: algo pequeno, rápido e valioso.",
    "Revisão Semanal: releia suas conquistas.",
    "Auto-cuidado: descanso, nutrição e paz mental.",
    "Reflexão da Semana: o que pude aprender?"
  ];

  const daysOfWeek = [
    "Segunda",
    "Terça",
    "Quarta",
    "Quinta",
    "Sexta",
    "Sábado",
    "Domingo"
  ];

  return daysOfWeek.map((day, index) => ({
    day,
    activity: defaultActivities[index]
  }));
}

export function calcularPersonalidade(answers) {
  const { executor, criativo, refletivo } = answers;
  const max = Math.max(executor, criativo, refletivo);

  if (executor === max) {
    return {
      name: "Executor",
      description: "Você é ação pura! Determinado, direto e sempre pronto para realizar. Você não espera as coisas acontecerem, você faz acontecer."
    };
  }

  if (criativo === max) {
    return {
      name: "Criativo",
      description: "Sua mente é um universo de possibilidades. Você inova, imagina e transforma. O mundo precisa da sua visão única."
    };
  }

  return {
    name: "Refletivo",
    description: "Você vê o que os outros não veem. Profundo, analítico e extremamente consciente. Sua sabedoria ilumina os caminhos."
  };
}

export function analisarSentimento(texto) {
  const positivo = ["bom", "feliz", "ótimo", "conquista", "alegre", "animado", "excelente"];
  const negativo = ["triste", "mal", "cansado", "desanimado", "difícil", "ruim", "péssimo"];

  let score = 0;
  const textoLower = texto.toLowerCase();

  positivo.forEach(w => {
    if (textoLower.includes(w)) score++;
  });

  negativo.forEach(w => {
    if (textoLower.includes(w)) score--;
  });

  if (score > 0) return "Positivo";
  if (score < 0) return "Negativo";
  return "Neutro";
}

export function refeicoesDoDia() {
  const cafe = [
    { nome: "Omelete de Espinafre", desc: "Rico em proteínas e ferro" },
    { nome: "Frutas com Aveia", desc: "Energia natural e fibras" },
    { nome: "Smoothie Verde", desc: "Vitaminas e antioxidantes" },
    { nome: "Panqueca de Banana", desc: "Saudável e delicioso" },
    { nome: "Iogurte com Granola", desc: "Probióticos e energia" }
  ];

  const almoco = [
    { nome: "Salada com Quinoa", desc: "Proteína vegetal completa" },
    { nome: "Peito de Frango Grelhado", desc: "Proteína magra" },
    { nome: "Peixe Assado", desc: "Ômega 3 e proteínas" },
    { nome: "Bowl de Buddha", desc: "Nutrientes completos" },
    { nome: "Salada Colorida", desc: "Diversas cores e nutrientes" }
  ];

  const jantar = [
    { nome: "Sopa de Legumes", desc: "Leve e nutritiva" },
    { nome: "Omelete com Verduras", desc: "Proteínas e vitaminas" },
    { nome: "Peixe Grelhado", desc: "Proteína magra com legumes" },
    { nome: "Salada Leve", desc: "Digestão fácil" },
    { nome: "Wrap Integral", desc: "Fibras e proteínas" }
  ];

  return {
    cafe: cafe[Math.floor(Math.random() * cafe.length)],
    almoco: almoco[Math.floor(Math.random() * almoco.length)],
    jantar: jantar[Math.floor(Math.random() * jantar.length)]
  };
}

export function fraseMotivacional() {
  const frases = [
    "A sua única limitação é aquela que você acredita ter.",
    "Pequenos passos constroem grandes vitórias.",
    "A disciplina vence a motivação.",
    "O futuro é criado pelas ações que você toma hoje.",
    "Você não precisa ser perfeito, apenas consistente.",
    "Cada dia é uma nova oportunidade.",
    "Hoje é um novo começo, aproveite!",
    "Faça hoje melhor que ontem.",
    "Pequenos passos levam a grandes resultados.",
    "Acredite no seu potencial."
  ];

  return frases[Math.floor(Math.random() * frases.length)];
}

export function feedbackHumor(humor) {
  const respostas = {
    "😔": "Tudo passa, respire fundo e tente algo que goste. Você é mais forte do que imagina.",
    "😐": "Dia neutro, aproveite para planejar! Organize seus pensamentos.",
    "🙂": "Continue assim! Pequenas alegrias fazem grandes diferenças.",
    "😊": "Que bom que está animado! Mantenha o ritmo!",
    "🤩": "Energia incrível! Aproveite esse momento para conquistar seus objetivos!"
  };

  return respostas[humor] || "Mantenha o foco no seu dia!";
}
