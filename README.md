# Fintech Frontend

Projeto frontend em React + Vite para o trabalho da FIAP (apenas frontend).
Contém 3 entidades: **Meta**, **Gastos** e **Contas**.

## Como usar

1. Instale dependências:
   ```bash
   npm install
   ```

2. Rode em modo desenvolvimento:
   ```bash
   npm run dev
   ```

3. Abra o navegador em `http://localhost:5173` (ou porta indicada pelo Vite).

## Autenticação de teste

- **Email:** teste@fintech.com
- **Senha:** 123456

## Integração com backend

- O frontend tentará acessar um backend em `http://localhost:8080`.
- Caso o backend não esteja disponível, o frontend usa um **mock local** (localStorage) automaticamente.
- Para usar o backend real, exponha endpoints REST:
  - `GET /meta` -> lista de metas
  - `POST /meta` -> criar meta
  - `DELETE /meta/:id` -> deletar meta
  - `GET /gastos`, `POST /gastos`, `DELETE /gastos/:id`
  - `GET /contas`, `POST /contas`, `DELETE /contas/:id`

## Entregáveis

- Projeto React pronto para entrega com SPA, uso de Hooks, componentes, rotas e manipulação de estado.
- Crie um zip contendo a pasta do projeto antes de enviar para a plataforma.

