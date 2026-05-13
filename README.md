# 🚗 Plataforma CNH BR - Testes E2E com Cypress

Este projeto contém testes automatizados utilizando Cypress para garantir o funcionamento das principais funcionalidades do sistema.

---

## 📦 Pré-requisitos

- Node.js instalado
- NPM ou Yarn
- Cypress instalado no projeto

---

## ▶️ Executando os testes via Dashboard

Para facilitar a execução dos testes, foi criado um dashboard simples em HTML.

### 1. Iniciar o servidor

No terminal, execute:

```bash
node server.js

Você verá a seguinte mensagem:

Dashboard disponível em http://localhost:3000

2. Acessar o dashboard

Abra o navegador e acesse:
http://localhost:3000/dashboard.html


3. Executar os testes

Na tela do dashboard, existem dois botões:

🔵 Executar DEV → roda os testes no ambiente de desenvolvimento
🔴 Executar PROD → roda os testes no ambiente de produção

Ao clicar em um dos botões:

os testes são iniciados automaticamente
o log da execução é exibido em tempo real na tela
4. Limpar o log

Após a execução, é possível limpar o histórico de logs utilizando o botão:

⚪ Limpar log
🧪 Estrutura dos testes

Os testes estão organizados por perfil:

👤 Aluno
🧑‍🏫 Instrutor
🏫 CFC

E cobrem funcionalidades como:

Login
Cadastro
Configurações
Painéis e páginas internas
⚙️ Execução manual (opcional)

Também é possível rodar os testes diretamente pelo terminal:

npx cypress run --env ambiente=dev
ou
npx cypress run --env ambiente=prod

📌 Observações
O dashboard é uma ferramenta auxiliar para facilitar a execução dos testes
Os resultados exibidos são baseados no output do Cypress CLI
Recomenda-se utilizar o ambiente correto antes de executar os testes
🚀 Status do projeto

✔️ Testes E2E estruturados
✔️ Execução via dashboard funcional
✔️ Suporte a múltiplos ambientes (DEV e PROD)