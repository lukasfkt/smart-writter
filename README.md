# ✍️ SmartWriter Corporativo

**SmartWriter Corporativo** é uma ferramenta de produtividade projetada para ajudar colaboradores a gerarem textos corporativos estruturados (e-mails, mensagens de Slack, atas de reunião, etc.) utilizando a inteligência artificial do Google (Gemini).

A aplicação possui uma interface moderna, minimalista e responsiva, focada em uma excelente experiência de usuário (UX).

## 🚀 Funcionalidades

- **Multi-formato:** Suporte para E-mails, Slack/WhatsApp, Resumos de Reunião e Comunicados Internos.
- **Customização de Tom:** Escolha entre tons profissional, descontraído, urgente ou empático.
- **Integração com Gemini:** Utiliza o SDK oficial `@google/generative-ai` para processamento de linguagem natural.
- **Feedback em Tempo Real:** Interface interativa com loaders, estados vazios e feedback visual de cópia.
- **Responsivo:** Design que se adapta perfeitamente a computadores e dispositivos móveis.

## 🛠️ Tecnologias Utilizadas

- **React 19** (Vite)
- **TypeScript**
- **Tailwind CSS v4** (via @tailwindcss/vite)
- **Lucide React** (Ícones)
- **Google Generative AI SDK** (@google/generative-ai)

## 📋 Pré-requisitos

Antes de começar, você precisará ter instalado:

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- [NPM](https://www.npmjs.com/) ou [Yarn](https://yarnpkg.com/)
- Uma chave de API do **Google AI Studio** (Gemini). Você pode obter uma gratuitamente [clicando aqui](https://aistudio.google.com/).

## ⚙️ Configuração e Inicialização

1. **Clone o repositório:**

   ```bash
   git clone <url-do-repositorio>
   cd smart-writer
   ```

2. **Instale as dependências:**

   ```bash
   npm install
   ```

3. **Configuração de Variáveis de Ambiente:**
   Crie um arquivo `.env` na raiz do projeto e adicione sua chave do Gemini:

   ```env
   VITE_GEMINI_API_KEY=sua_chave_aqui
   ```

4. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```
   A aplicação estará disponível em `http://localhost:5173`.

## 📖 Como Usar

1. No formulário à esquerda, selecione o **Tipo de Texto** desejado.
2. Defina o **Público-alvo** (ex: Time de Engenharia).
3. Descreva os **Tópicos Principais** que não podem faltar na mensagem.
4. Escolha o **Tom de Voz** adequado.
5. (Opcional) Adicione uma **Call to Action**.
6. Clique em **"Gerar Texto com IA"**.
7. O resultado aparecerá à direita. Use o botão **"Copiar Texto"** para utilizá-lo onde desejar.

---

Desenvolvido como um exemplo de especialistas em Front-end e UX.
