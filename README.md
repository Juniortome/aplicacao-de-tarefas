📝 Gerenciador de Tarefas (To-Do List)
Este é uma aplicação web completa desenvolvida com React, focada no gerenciamento eficiente de tarefas diárias. O projeto utiliza as melhores práticas modernas, como navegação entre páginas, persistência de dados e gerenciamento de estado global.

Funcionalidades
Listagem de Tarefas: Visualização clara de todas as atividades pendentes.

Adição de Tarefas: Página dedicada para cadastrar novas missões.

Exclusão com Ícones: Botão intuitivo com ícone de lixeira para remover tarefas.

Persistência Local: As tarefas ficam salvas no navegador (LocalStorage), então não somem ao atualizar a página.

Navegação Fluida: Transição entre telas sem recarregamento de página usando React Router.

Estado Global: Uso de Context API para que todas as telas acessem a mesma lista de tarefas.

🛠️ Tecnologias Utilizadas
React: Biblioteca principal para a interface.

Vite: Ferramenta de build e desenvolvimento ultra-rápida.

React Router Dom: Gerenciamento de rotas e navegação.

Context API: Gerenciamento de estado global (Hooks useContext, useState, useEffect).

React Icons: Ícones modernos e escaláveis.

JavaScript (ES6+): Lógica e manipulação de dados.

💻 Como rodar o projeto
Clone o repositório:

Bash
git clone https://github.com/seu-usuario/gerenciar-tarefas.git
Acesse a pasta do projeto:

Bash
cd gerenciar-tarefas
Instale as dependências:

Bash
npm install
Inicie o servidor de desenvolvimento:

Bash
npm run dev
Acesse no seu navegador:
http://localhost:5173 (ou a porta indicada no seu terminal).

🧠 Aprendizados Relevantes
Durante o desenvolvimento deste projeto, aprofundei meus conhecimentos em:

Arquitetura de Contexto: Como centralizar a lógica de dados para evitar o "Prop Drilling".

Ciclo de Vida com Hooks: Uso do useEffect para sincronizar o estado com o localStorage.

UX/UI Básica: Implementação de feedbacks visuais (cores verde/vermelho) e ícones para melhorar a experiência do usuário.

Solução de Problemas (Debugging): Resolução de erros de importação, análise de análise de dependências e configuração do ambiente Vite.

Desenvolvido com dedicação por [Junior Tomé] 🚀
