# Lista de Tarefas em React

Projeto front-end criado com React + Vite para uma atividade de lista de tarefas com componentes separados.

## Funcionalidades

- cadastrar tarefas
- editar tarefas existentes
- excluir tarefas
- marcar como concluida ou reabrir
- escolher cores predefinidas ou personalizadas
- salvar tudo localmente no navegador com `localStorage`

## Estrutura principal

- `src/App.jsx`: composicao principal da tela
- `src/components/TaskForm.jsx`: formulario de cadastro e edicao
- `src/components/TaskList.jsx`: listagem das tarefas
- `src/components/TaskCard.jsx`: card individual de cada tarefa
- `src/components/TaskStats.jsx`: resumo com contadores
- `src/hooks/useLocalStorage.js`: persistencia local
- `src/data/taskColors.js`: cores sugeridas

## Como executar

```bash
npm install
npm run dev
```

## Validacao

```bash
npm run lint
npm run build
```
