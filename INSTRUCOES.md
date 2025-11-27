# 📖 Instruções de Uso do Pocket Coach

## 🚀 Como Rodar o Aplicativo

### 1. Instalação
Primeiro, instale as dependências do projeto:

```bash
npm install
```

### 2. Executar em Modo Desenvolvimento
Para iniciar o servidor de desenvolvimento:

```bash
npm run dev
```

O aplicativo estará disponível em: `http://localhost:5173`

### 3. Build para Produção
Para criar uma versão otimizada para produção:

```bash
npm run build
```

Os arquivos compilados estarão na pasta `dist/`

## 🎯 Como Usar o Aplicativo

### Dashboard Principal
Ao abrir o aplicativo, você verá:
- **Frase motivacional do dia** - Uma nova frase inspiradora a cada carregamento
- **Seletor de humor** - Clique no emoji que representa como você está se sentindo
- **Cards de acesso rápido** - Clique em qualquer card para acessar a funcionalidade

### Chat Motivacional
1. Digite sua mensagem no campo de texto
2. Pressione Enter ou clique em "Enviar"
3. A IA responderá com base em palavras-chave detectadas
4. Todas as conversas são salvas automaticamente

**Palavras-chave que a IA reconhece:**
- "triste", "desanimado" → Mensagem de apoio
- "feliz", "animado" → Reforço positivo
- "meta", "objetivo" → Incentivo à ação
- "ansioso", "estresse" → Técnicas de relaxamento
- "cansado" → Sugestão de descanso

### Metas Guiadas
1. **Criar Meta**: Preencha o nome e descrição, clique em "Criar Meta"
2. **Adicionar Etapas**: Em cada meta, digite uma mini-etapa e pressione Enter ou clique em "+"
3. **Marcar como Concluída**: Clique no checkbox ao lado de cada etapa
4. **Acompanhar Progresso**: Veja a barra de progresso atualizar automaticamente
5. **Deletar Meta**: Clique no "✖" no canto superior direito da meta

### Plano Semanal
1. **Gerar Plano**: Clique em "Gerar novo plano" para criar sugestões automáticas
2. **Editar Atividades**: Clique em qualquer caixa de texto e edite livremente
3. **Salvar**: As alterações são salvas automaticamente ao digitar

### Teste de Personalidade
1. Responda as 10 perguntas clicando na opção que mais combina com você
2. Acompanhe o progresso na barra superior
3. Ao final, veja seu perfil: Executor, Criativo ou Refletivo
4. Clique em "Refazer Teste" para começar novamente

### Notas de Reflexão
1. **Criar Nota**:
   - Digite o título
   - Escreva o conteúdo
   - Escolha a categoria (Pessoal, Trabalho, Ideias, Gratidão)
   - Clique em "Adicionar Nota"

2. **Buscar Notas**: Use a barra de busca para filtrar notas por título ou conteúdo

3. **Favoritar**: Clique na estrela (☆) para marcar como favorita

4. **Deletar**: Clique no ícone de lixeira (🗑) para remover

5. **Análise de Sentimento**: Cada nota mostra automaticamente se é Positiva, Negativa ou Neutra

### Refeições Saudáveis
1. Veja as sugestões do dia para café, almoço e jantar
2. Clique em "🔄 Gerar novas sugestões" para receber novas ideias
3. Leia as dicas de alimentação saudável na parte inferior

## 💾 Dados Salvos

Todos os seus dados são salvos automaticamente no navegador (localStorage):

- ✅ Histórico de conversas do chat
- ✅ Metas e progresso das etapas
- ✅ Plano semanal personalizado
- ✅ Resultado do teste de personalidade
- ✅ Todas as notas de reflexão
- ✅ Seu humor atual
- ✅ Refeições do dia

**Importante:** Os dados ficam salvos no navegador que você está usando. Se você limpar o cache/cookies do navegador ou usar outro navegador/dispositivo, os dados não estarão lá.

## 🎨 Navegação

### Menu Lateral
Use o menu lateral esquerdo para navegar entre as seções:
- Dashboard
- Chat Motivacional
- Metas Guiadas
- Plano Semanal
- Teste
- Reflexões
- Refeições

### Botão Voltar
Cada seção tem um botão "← Voltar" no canto superior esquerdo para retornar ao Dashboard

## ⚡ Dicas de Uso

1. **Use diariamente**: O aplicativo é mais efetivo quando usado todos os dias
2. **Seja honesto**: No chat e nas notas, seja verdadeiro com seus sentimentos
3. **Divida metas grandes**: Use as mini-etapas para tornar metas grandes mais alcançáveis
4. **Revise seu progresso**: Volte ao Dashboard para ver sua evolução
5. **Personalize o plano**: Edite as sugestões semanais conforme sua rotina

## 🐛 Problemas Comuns

### O aplicativo não está carregando
- Certifique-se de que executou `npm install`
- Verifique se a porta 5173 está disponível
- Tente fechar e abrir o terminal novamente

### Meus dados desapareceram
- Verifique se não limpou o cache do navegador
- Certifique-se de estar usando o mesmo navegador
- Os dados são específicos para cada navegador/dispositivo

### As animações estão lentas
- Feche outras abas do navegador
- Verifique o desempenho do seu computador
- As animações são reduzidas automaticamente se você tiver configurado "reduzir movimento" no sistema

## 📱 Acesso Mobile

O aplicativo é totalmente responsivo! Acesse pelo celular ou tablet:
1. Execute `npm run dev` no computador
2. Descubra o IP local da sua máquina
3. Acesse `http://[seu-ip]:5173` no dispositivo móvel
4. Certifique-se de que ambos estão na mesma rede Wi-Fi

## 🎯 Próximos Passos

Explore todas as funcionalidades e personalize o app conforme suas necessidades!

- Experimente o chat motivacional quando precisar de apoio
- Crie suas metas para o ano
- Organize sua semana com o plano semanal
- Descubra seu perfil de personalidade
- Escreva reflexões diárias
- Mantenha uma alimentação saudável

**Aproveite sua jornada de desenvolvimento pessoal com o Pocket Coach!** 💙
