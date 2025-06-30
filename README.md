
# Kanban Board - Gerenciador de Tarefas

Um aplicativo de gerenciamento de tarefas em formato Kanban desenvolvido com React, TypeScript e Tailwind CSS.

## 🚀 Features

### Gerenciamento de Tarefas
- **Criação de tarefas**: Adicione novas tarefas com título, descrição, prioridade e tags
- **Edição completa**: Edite todos os campos de uma tarefa existente
- **Exclusão de tarefas**: Remova tarefas que não são mais necessárias
- **Navegação detalhada**: Visualize e edite tarefas em uma página dedicada

### Interface Kanban
- **Três colunas organizadas**: Pendente (vermelho), Realizando (azul), Concluída (verde)
- **Drag & Drop**: Mova tarefas entre colunas arrastando e soltando
- **Busca em tempo real**: Encontre tarefas rapidamente pelo título ou descrição
- **Design responsivo**: Interface adaptável para diferentes tamanhos de tela

### Sistema de Prioridades
- **Alta prioridade**: Marcação vermelha para tarefas urgentes
- **Média prioridade**: Marcação amarela para tarefas normais
- **Baixa prioridade**: Marcação verde para tarefas não urgentes

### Tags e Categorização
- **Tags personalizadas**: Adicione tags para categorizar suas tarefas
- **Visualização otimizada**: Mostra até 2 tags no card, com contador para as demais

## 💾 Persistência de Dados

### Como Funciona
O aplicativo utiliza **localStorage** do navegador para manter seus dados persistentes, garantindo que suas tarefas não sejam perdidas entre sessões.

### Implementação Técnica
```typescript
// Hook personalizado para gerenciar localStorage
useLocalStorage<T>(key: string, initialValue: T)
```

### O que é Persistido
- ✅ **Todas as tarefas criadas** - Título, descrição, prioridade, status, tags
- ✅ **Alterações em tarefas** - Edições são salvas automaticamente
- ✅ **Mudanças de status** - Movimentação entre colunas via drag & drop
- ✅ **Exclusões** - Remoção de tarefas é permanente até ser recriada

### Dados Iniciais
O app vem com 4 tarefas de exemplo para demonstrar as funcionalidades:
1. **Tablet view** (Alta prioridade - Pendente)
2. **Audio recording in note** (Alta prioridade - Pendente)
3. **Mobile view** (Média prioridade - Em Progresso)
4. **Audio recording** (Baixa prioridade - Concluída)

### Vantagens da Persistência Local
- **Offline**: Funciona sem conexão com internet
- **Privacidade**: Dados ficam apenas no seu navegador
- **Performance**: Acesso instantâneo aos dados
- **Simplicidade**: Não requer configuração de servidor

## 🛠️ Tecnologias Utilizadas

- **React 18** - Biblioteca para construção da interface
- **TypeScript** - Tipagem estática para JavaScript
- **Tailwind CSS** - Framework CSS utilitário
- **Vite** - Build tool e servidor de desenvolvimento
- **React Router DOM** - Roteamento entre páginas
- **@hello-pangea/dnd** - Funcionalidade de drag and drop
- **Lucide React** - Ícones modernos
- **Shadcn/ui** - Componentes de interface reutilizáveis

## 📦 Instalação e Uso

### Pré-requisitos
- Node.js & npm instalados - [instalar com nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

### Passos para executar
```sh
# 1. Clone o repositório
git clone <YOUR_GIT_URL>

# 2. Navegue até o diretório
cd <YOUR_PROJECT_NAME>

# 3. Instale as dependências
npm i

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

## 🔗 Links Úteis

**URL do Projeto**: https://lovable.dev/projects/c2fbf941-cd15-4ee6-ae6e-e609588eb7fa

### Editando o Código
- **Via Lovable**: Acesse o [Projeto Lovable](https://lovable.dev/projects/c2fbf941-cd15-4ee6-ae6e-e609588eb7fa)
- **Via IDE Local**: Clone o repositório e desenvolva localmente
- **Via GitHub**: Edite arquivos diretamente no GitHub
- **Via Codespaces**: Use o ambiente de desenvolvimento do GitHub

## 🚀 Deploy

Para fazer deploy da aplicação:
1. Acesse [Lovable](https://lovable.dev/projects/c2fbf941-cd15-4ee6-ae6e-e609588eb7fa)
2. Clique em Share → Publish

## 🌐 Domínio Personalizado

É possível conectar um domínio personalizado:
1. Navegue para Project > Settings > Domains
2. Clique em Connect Domain
3. Siga as instruções em [Setting up a custom domain](https://docs.lovable.dev/tips-tricks/custom-domain#step-by-step-guide)

---

**Desenvolvido com ❤️ usando Lovable**
