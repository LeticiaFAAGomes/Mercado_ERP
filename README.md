# 🛒 Mercado Vitor's ERP — Sistema de Gestão Comercial

### Sistema de gestão para controle de vendas, produtos, estoque, clientes, fornecedores e finanças

[![React](https://img.shields.io/badge/React-2026-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Electron](https://img.shields.io/badge/Electron-47848F?style=for-the-badge&logo=electron&logoColor=white)](https://www.electronjs.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![SCSS](https://img.shields.io/badge/SCSS-CD6799?style=for-the-badge&logo=sass&logoColor=white)](https://sass-lang.com/)
[![Java](https://img.shields.io/badge/Java-Spring%20Boot-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)](https://spring.io/projects/spring-boot)

O **Mercado Vitor's ERP** é um projeto de desenvolvimento de software voltado à informatização e organização dos processos comerciais do Mercado Vitor's, estabelecimento que atua na comercialização de produtos alimentícios, utensílios domésticos, produtos naturais e itens de conveniência.

A proposta surgiu a partir da identificação de dificuldades em atividades realizadas manualmente, como o registro de vendas, consulta de preços e controle de produtos.

O sistema está sendo desenvolvido com foco em uma aplicação desktop, contemplando módulos de **Ponto de Venda (PDV), Estoque, Clientes, Fornecedores, Finanças e Histórico**, além de um dashboard administrativo.

Atualmente, o projeto contempla o planejamento, a modelagem e a implementação da estrutura visual e de navegação das principais interfaces.

---

# 📌 Objetivos

- Desenvolver um sistema de gestão comercial adaptado às necessidades do estabelecimento.
- Informatizar e organizar os processos de operação do mercado.
- Estruturar um módulo de Ponto de Venda para auxiliar no registro de vendas.
- Planejar o controle de entrada e saída de produtos.
- Organizar o cadastro e gerenciamento de produtos, lotes e fornecedores.
- Estruturar o gerenciamento de clientes.
- Planejar o controle de contas a pagar e contas a receber.
- Disponibilizar indicadores e informações gerais por meio de um dashboard.
- Prever alertas de estoque baixo e validade dos produtos.
- Facilitar o acompanhamento das operações comerciais.
- Desenvolver uma interface intuitiva e padronizada.
- Organizar a aplicação utilizando componentes reutilizáveis e separação de responsabilidades.

---

# 🛒 Sobre o Sistema

O Mercado Vitor's ERP está organizado em módulos administrativos, cada um destinado a uma área específica da operação comercial.

## 🧩 Módulos da Aplicação

| Módulo           | Responsabilidade                                                        |
| ---------------- | ----------------------------------------------------------------------- |
| **Dashboard**    | Centralização de indicadores, avisos, calendário e atividades recentes. |
| **PDV**          | Interface para operação de vendas e visualização do recibo.             |
| **Estoque**      | Organização de produtos, categorias, marcas e perdas.                   |
| **Clientes**     | Estrutura para gerenciamento e acompanhamento de clientes.              |
| **Fornecedores** | Estrutura para gerenciamento e consulta de fornecedores.                |
| **Finanças**     | Organização de informações financeiras e histórico de movimentações.    |
| **Histórico**    | Apresentação de registros e histórico de ações.                         |

---

# 🖥️ Interfaces Desenvolvidas

## 📊 Dashboard

Interface administrativa destinada à visualização geral das informações do sistema.

- Cards informativos.
- Área de avisos.
- Calendário.
- Listagem de atividades recentes.
- Organização visual dos indicadores.

## 🧾 Ponto de Venda (PDV)

Interface planejada para auxiliar a operação de vendas no caixa.

- Identificação do estabelecimento e operador.
- Área para informações dos produtos.
- Campos para entrada de códigos de barras.
- Visualização do recibo.
- Painel de atalhos de teclado.
- Eventos configurados para teclas de função de F1 a F8 e Escape.

## 📦 Estoque

Interface destinada à organização das informações dos produtos.

- Cards de indicadores.
- Quantidade total de produtos.
- Produtos ativos.
- Categorias e perdas.
- Campo de pesquisa.
- Filtros por categoria e marca.
- Tabela de produtos.
- Áreas de cadastro, atualização e registro de perdas.

## 👥 Clientes

Interface destinada à organização dos registros de clientes.

- Indicadores de quantidade total e clientes ativos.
- Informações de pagamentos atrasados.
- Indicadores de valores a receber.
- Tabela de clientes cadastrados.
- Estado de exibição quando não existem registros.

## 🏭 Fornecedores

Interface para organização das informações dos fornecedores.

- Indicadores de quantidade total e fornecedores ativos.
- Informações de pagamentos atrasados.
- Indicadores de valores a receber.
- Tabela de fornecedores cadastrados.
- Estado de exibição quando não existem registros.

## 💰 Finanças

Interface inicial destinada à organização das informações financeiras.

- Cards informativos.
- Indicadores relacionados ao estoque, clientes e fornecedores.
- Área de histórico financeiro.
- Tabela para apresentação dos registros.
- Estado de indisponibilidade das informações.

## 📋 Histórico

Interface destinada à apresentação do histórico de ações.

- Cards informativos.
- Seção de histórico.
- Tabela com identificação, data, cliente, quantidade de itens e valor.
- Estado de indisponibilidade do histórico.

---

# 🏗️ Arquitetura e Organização

O projeto está sendo estruturado com separação entre front-end e back-end, buscando manter responsabilidades organizadas e facilitar a evolução da aplicação.

### Front-end

A interface utiliza React para construção dos componentes e páginas, com organização por módulos e componentes reutilizáveis.

A aplicação desktop utiliza Electron, enquanto o Vite é utilizado no ambiente de desenvolvimento.

### Componentização

Foram desenvolvidos componentes compartilhados para evitar duplicação de código e manter a padronização visual.

Entre eles:

| Componente      | Responsabilidade                                 |
| --------------- | ------------------------------------------------ |
| `AdminTemplate` | Estrutura principal das páginas administrativas. |
| `Sidebar`       | Navegação lateral entre os módulos.              |
| `Topbar`        | Barra superior da interface.                     |
| `Cards`         | Apresentação de indicadores.                     |
| `Tabela`        | Exibição estruturada de registros.               |
| `Toolbar`       | Organização de ferramentas e ações.              |
| `BarraPesquisa` | Campo de pesquisa.                               |
| `Select`        | Seleção de opções e filtros.                     |
| `Btn`           | Componente reutilizável de botão.                |
| `PdvCard`       | Apresentação de informações na interface do PDV. |

---

# 🧭 Navegação

A navegação administrativa é organizada por meio de uma estrutura compartilhada entre as páginas.

O React Router é utilizado para definir as rotas e controlar a navegação entre os módulos.

```text
Aplicação
   │
   ▼
AdminTemplate
   │
   ├── Sidebar
   │    ├── Início
   │    ├── Vendas
   │    ├── Estoque
   │    ├── Clientes
   │    ├── Fornecedores
   │    ├── Finanças
   │    └── Histórico
   │
   ├── Topbar
   │
   └── Conteúdo da Página
        ├── Dashboard
        ├── PDV
        ├── Estoque
        ├── Clientes
        ├── Fornecedores
        ├── Finanças
        └── Histórico
```

---

# 🎨 Identidade Visual e Estilização

O projeto possui identidade visual própria, desenvolvida considerando a proposta comercial do Mercado Vitor's.

O logotipo utiliza a inicial V combinada com um símbolo de confirmação, representando a ideia de escolha certa e economia.

A interface utiliza SCSS Modules para organização dos estilos.

### Padrões adotados

- Estilização modular por página e componente.
- Reutilização de padrões visuais.
- Organização de cores e elementos da interface.
- Padronização de espaçamentos, tipografia e bordas.
- Separação entre estrutura dos componentes e seus estilos.

---

# 🧰 Tecnologias e Ferramentas

### Front-end

- **React** — construção das interfaces e componentes.
- **TypeScript** — tipagem e organização do código.
- **Electron** — desenvolvimento da aplicação desktop.
- **Vite** — ambiente de desenvolvimento e build.
- **SCSS / Sass** — estilização das interfaces.
- **React Router** — gerenciamento da navegação.

### Back-end

- **Java / Spring Boot** — tecnologias previstas para a estruturação dos serviços de back-end.

### Ferramentas de desenvolvimento

- **Visual Studio Code** — edição e organização do código.
- **Git** — controle de versão.
- **GitHub** — hospedagem do repositório e histórico de alterações.
- **Figma** — prototipagem das interfaces.
- **Trello** — planejamento e acompanhamento das atividades.
- **dbdiagram.io** — modelagem do diagrama entidade-relacionamento.
- **Lucidchart** — modelagem do diagrama de classes.

---

# 🗄️ Modelagem do Sistema

O planejamento do banco de dados foi iniciado com a elaboração do diagrama entidade-relacionamento, considerando as necessidades identificadas no levantamento de requisitos.

Entre as principais entidades modeladas estão:

```text
Produto
  │
  └── Lote

Usuário
  │
  └── Caixa
       │
       └── Venda
            │
            └── Item de Venda

Produto
  │
  └── Perda

Contas a Pagar

Contas a Receber
```

Também foi elaborado um diagrama de classes com a definição dos principais atributos, métodos e relacionamentos das entidades do sistema.

---

# 🚧 Estado Atual do Desenvolvimento

O projeto encontra-se em desenvolvimento incremental.

| Área                                | Situação               |
| ----------------------------------- | ---------------------- |
| Levantamento de requisitos          | Documentado            |
| Planejamento no Trello              | Estruturado            |
| Identidade visual                   | Desenvolvida           |
| Diagrama ER                         | Modelado               |
| Diagrama de classes                 | Modelado               |
| Protótipo no Figma                  | Desenvolvido           |
| Estrutura inicial do projeto        | Preparada              |
| Interface de login                  | Desenvolvida           |
| Navegação administrativa            | Desenvolvida           |
| Dashboard                           | Interface desenvolvida |
| PDV                                 | Interface desenvolvida |
| Estoque                             | Interface desenvolvida |
| Clientes                            | Interface desenvolvida |
| Fornecedores                        | Interface desenvolvida |
| Finanças                            | Interface parcial      |
| Histórico                           | Interface desenvolvida |
| Integração com banco de dados       | Etapa futura           |
| Operações reais de vendas e estoque | Etapa futura           |
| Autenticação funcional              | Etapa futura           |

**Observação:** As interfaces desenvolvidas ainda utilizam dados demonstrativos em algumas áreas. Os componentes visuais e a navegação não representam, por si só, a implementação das operações de negócio. A integração com o back-end, a persistência de dados e as funcionalidades operacionais fazem parte da continuidade do desenvolvimento.

---

# 📁 Estrutura do Projeto

A estrutura está organizada em diretórios separados para o front-end e o back-end.

```text
Mercado_ERP/
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── cards/
│   │   │   ├── tabela/
│   │   │   ├── toolbar/
│   │   │   ├── ...
│   │   │
│   │   ├── pages/
│   │   │   ├── dashboard/
│   │   │   ├── login/
│   │   │   ├── pdv/
│   │   │   ├── estoque/
│   │   │   ├── clientes/
│   │   │   ├── fornecedores/
│   │   │   ├── financas/
│   │   │   └── historico/
│   │   │
│   │   ├── templates/
│   │   │   └── adminTemplate/
│   │   │
│   │   └── ...
│   │
│   ├── electron/
│   ├── package.json
│   └── ...
│
├── backend/
│   └── ...
│
└── README.md
```

_Estrutura ilustrativa, sujeita a ajustes conforme a organização atual dos diretórios._

---

# 📋 Planejamento e Documentação

O desenvolvimento foi acompanhado por documentos e ferramentas de planejamento.

- Levantamento de requisitos funcionais e técnicos.
- Documento com regras de negócio.
- Quadro de acompanhamento no Trello.
- Diagrama entidade-relacionamento.
- Diagrama de classes.
- Protótipo visual no Figma.
- Histórico de commits no GitHub.
- Relatório de atividades e horas do projeto.

---

# 🔮 Próximas Etapas

As próximas etapas previstas para a evolução do Mercado Vitor's ERP incluem:

- Finalizar a estrutura e as configurações do back-end.
- Implementar a persistência de dados.
- Integrar o front-end ao back-end.
- Implementar autenticação e controle de acesso.
- Desenvolver as operações de cadastro, consulta, atualização e exclusão.
- Implementar o processamento das vendas no PDV.
- Integrar a leitura e consulta de produtos.
- Desenvolver o controle de entrada e saída do estoque.
- Implementar o gerenciamento de lotes e perdas.
- Desenvolver o controle financeiro.
- Implementar alertas de estoque baixo e validade.
- Realizar testes e validações das funcionalidades.
- Preparar a aplicação desktop para distribuição.

---

# 👩‍💻 Autora

**Letícia Ferreira Augusto Alves Gomes**

Projeto desenvolvido no âmbito da atividade de extensão do Instituto Infnet, no curso de Engenharia de Computação.

**Mercado Vitor's ERP — 2026**
