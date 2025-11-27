# 🎯 Pocket Coach - Assistente Pessoal de Vida

Um aplicativo web completo de coaching pessoal com design futurista, construído com Vue 3 + TypeScript + Vite.

## ✨ Características

### Design Futurista Premium
- **Glassmorphism** com efeito de vidro translúcido
- **Neon glow** azul premium (#3A7BFA)
- **Animações suaves** e transições elegantes
- **Partículas holográficas** animadas em segundo plano
- **Efeitos 3D** com perspectiva realista
- **Responsivo** para desktop, tablet e mobile

### Funcionalidades Completas

#### 1. Dashboard Principal
- Frase motivacional do dia
- Seletor de humor com feedback personalizado
- Barra de energia e progresso semanal
- Cards interativos com acesso rápido a todos os módulos

#### 2. Chat Motivacional (IA Simulada)
- Conversa com coach virtual
- IA detecta palavras-chave e responde de forma inteligente
- 20+ respostas motivacionais pré-programadas
- Histórico salvo no localStorage

#### 3. Metas Guiadas (CRUD Completo)
- Criar metas com descrição
- Dividir em mini-etapas (steps)
- Barra de progresso automática
- Marcar etapas como concluídas
- Deletar metas

#### 4. Plano Semanal Automático
- Geração automática de plano para 7 dias
- Sugestões personalizadas para cada dia
- Edição livre de atividades
- Salvamento automático

#### 5. Teste de Personalidade
- 10 perguntas objetivas
- Barra de progresso visual
- 3 perfis de resultado: Executor, Criativo, Refletivo
- Descrição detalhada do perfil

#### 6. Notas de Reflexão
- Editor de notas estilo Notion
- Categorias: Pessoal, Trabalho, Ideias, Gratidão
- Análise de sentimento (Positivo, Negativo, Neutro)
- Sistema de favoritos
- Busca em tempo real
- Data de criação

#### 7. Refeições Saudáveis
- Sugestões diárias para café, almoço e jantar
- Geração aleatória de refeições
- Dicas de alimentação saudável
- Cards com glassmorphism

## 🚀 Como Executar

### Instalação

```bash
npm install
```

### Modo Desenvolvimento

```bash
npm run dev
```

O aplicativo estará disponível em `http://localhost:5173`

### Build para Produção

```bash
npm run build
```

### Preview da Build

```bash
npm run preview
```

## 🎨 Tecnologias Utilizadas

- **Vue 3** - Framework JavaScript progressivo
- **TypeScript** - Tipagem estática
- **Vite** - Build tool ultra-rápido
- **CSS3** - Animações e efeitos avançados
- **LocalStorage** - Persistência de dados

## 📁 Estrutura do Projeto

```
src/
├── components/
│   └── HolographicBackground.vue    # Fundo animado com partículas
├── views/
│   ├── DashboardView.vue            # Tela principal
│   ├── ChatView.vue                 # Chat motivacional
│   ├── GoalsView.vue                # Metas guiadas
│   ├── WeeklyPlanView.vue           # Plano semanal
│   ├── PersonalityTestView.vue      # Teste de personalidade
│   ├── ReflectionNotesView.vue      # Notas de reflexão
│   └── HealthyMealsView.vue         # Refeições saudáveis
├── utils/
│   └── iaFunctions.js               # Funções de IA simulada
├── App.vue                          # Componente raiz
├── main.ts                          # Entry point
└── style.css                        # Estilos globais
```

## 🎯 Funcionalidades de IA Simulada

### Chat Motivacional
Detecta palavras-chave como:
- "triste" → Mensagem de apoio
- "feliz" → Reforço positivo
- "meta" → Incentivo à ação
- "ansioso" → Técnicas de respiração
- "cansado" → Sugestão de descanso

### Análise de Sentimento
Analisa o texto das notas e classifica como:
- **Positivo** - contém palavras como "bom", "feliz", "ótimo"
- **Negativo** - contém palavras como "triste", "mal", "cansado"
- **Neutro** - texto sem sentimento claro

### Teste de Personalidade
Calcula o perfil com base em 10 perguntas que medem:
- Tendência executora (ação imediata)
- Criatividade (inovação e liberdade)
- Reflexão (análise e planejamento)

## 💾 Armazenamento Local

Todos os dados são salvos no **localStorage** do navegador:
- Histórico do chat
- Metas e etapas
- Plano semanal personalizado
- Progresso do teste de personalidade
- Notas de reflexão
- Humor do dia
- Refeições diárias

## 🎨 Paleta de Cores

- **Azul Premium**: #3A7BFA (cor principal)
- **Azul Claro**: #5A8FFF (hover states)
- **Gradiente de Fundo**: #0f0c29 → #302b63 → #24243e
- **Branco Translúcido**: rgba(255,255,255,0.08-0.22)

## 📱 Responsividade

O aplicativo é totalmente responsivo com breakpoints em:
- Mobile: < 768px
- Tablet: 768px - 900px
- Desktop: > 900px

## ⚡ Animações

- **fadeIn**: Entrada suave de elementos
- **slideIn**: Deslizamento de cards
- **cardFade**: Animação de cards
- **messageSlide**: Animação de mensagens do chat
- **Hover effects**: Scale, translateY, glow neon

## 🌟 Próximos Passos (Opcional)

- Integração com API real de IA
- Sistema de notificações push
- Exportação de dados (PDF, JSON)
- Gráficos de progresso avançados
- Modo claro/escuro
- Integração com calendário
- Sincronização na nuvem

## 📄 Licença

Este projeto foi criado como demonstração de aplicativo completo com Vue 3.

---

**Desenvolvido com 💙 usando Vue 3 + TypeScript + Vite**
