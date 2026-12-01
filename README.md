# 🏋️ Rio Fitness Academia — Landing Page Oficial

> **Onde o treino é levado a sério!** — Landing page moderna, responsiva e focada em conversão para a **Rio Fitness Academia** em Cambuí/MG.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-Ready-000000?style=for-the-badge&logo=vercel&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Ready-181717?style=for-the-badge&logo=github&logoColor=white)

---

## 📋 Sobre o Projeto

Site institucional e página de conversão desenvolvida para a **Rio Fitness Academia** (Bairro Rio do Peixe, Cambuí/MG), com identidade visual *dark premium* em preto e laranja neon, animações fluidas e integração direta com **WhatsApp** e **Instagram** para captação de novos alunos.

O projeto foi construído em **HTML5, CSS3 e JavaScript puro (Vanilla JS)**, sem dependência de frameworks pesados ou etapas de build, garantindo carregamento rápido e deploy imediato no **GitHub Pages** ou na **Vercel**.

---

## ✨ Funcionalidades

- **🎬 Hero Cinematográfico Interativo**:
  - Partículas animadas em Canvas (`js/particles.js`).
  - Seletor de visuais do atleta/estrutura (`Foco Total`, `Treino Pesado` e `Estrutura Dark`) com fallback automático de imagem.
  - HUD interativo com simulação de telemetria biomecânica e contador de repetições (`js/hero-athlete.js`).
- **📱 Experiência Mobile-First**:
  - Menu lateral (drawer) para dispositivos móveis.
  - Barra inferior fixa de acesso rápido (*WhatsApp*, *Instagram* e *Matricular*).
- **💬 Conversão Direta via WhatsApp & Instagram**:
  - Dock flutuante lateral com botões de **WhatsApp** e **Instagram** (`@riofitness_academia`).
  - Modal de matrícula e formulário de contato que montam automaticamente a mensagem personalizada com nome, telefone e plano escolhido, abrindo direto no WhatsApp.
  - Pré-seleção inteligente de plano ao clicar nos botões de cada cartão (*Mensal*, *Trimestral*, *Semestral* ou *Aula Experimental*).
- **🕒 Status de Funcionamento em Tempo Real**:
  - Badge dinâmica que calcula automaticamente se a academia está **Aberta** ou **Fechada** de acordo com o dia e horário oficial de funcionamento (`js/modal.js`).
- **⚡ Interatividade e Microanimações**:
  - Preloader cinematográfico com logo da academia.
  - Efeito 3D Tilt nos cards de modalidades (`js/tilt.js`).
  - Animações de entrada ao rolar a página (`Scroll Reveal`).
- **☁️ Pronto para Deploy (GitHub Pages & Vercel)**:
  - Caminhos relativos (`./assets/...`, `./css/...`, `./js/...`) e atributos `referrerpolicy="no-referrer"` para impedir quebra de imagens em produção.
  - Arquivos `vercel.json` (cabeçalhos de cache/CORS e URLs limpas) e `.nojekyll` incluídos.

---

## 🗂️ Estrutura do Projeto

```text
RIO FITNEES/
├── index.html               # Página principal (estrutura semântica completa)
├── README.md                # Documentação do projeto
├── vercel.json              # Configurações de headers, cache e cleanUrls para Vercel
├── .nojekyll                # Garante que o GitHub Pages sirva todos os arquivos estáticos
├── assets/
│   └── images/
│       └── logo.svg         # Logotipo vetorial oficial da Rio Fitness Academia
├── css/
│   ├── style.css            # Estilos principais, paleta dark/laranja e componentes
│   ├── animations.css       # Keyframes, transições e efeitos visuais
│   └── responsive.css       # Breakpoints para tablets, celulares e barra mobile
└── js/
    ├── main.js              # Navegação, preloader, menu mobile e scroll animations
    ├── hero-athlete.js      # Controle do Hero, seletor de visuais e telemetria
    ├── modal.js             # Modal de matrícula, envio para WhatsApp e status ao vivo
    ├── particles.js         # Efeito de partículas no fundo do Hero
    └── tilt.js              # Efeito 3D interativo nos cards de treino
```

---

## 🏢 Informações da Academia

- **📍 Endereço:** Av. Francisco Martins Pereira, Bairro Rio do Peixe — Cambuí/MG
- **🕒 Horário de Funcionamento:**
  - **Segunda a Quinta:** 06h às 21h
  - **Sexta-feira:** 06h às 20h
  - **Sábado:** 08h às 11h
  - **Domingo:** Fechado
- **💳 Planos:**
  - **Mensal:** R$ 110,00/mês
  - **Trimestral *(Mais Escolhido)*:** R$ 100,00/mês *(Total R$ 300 em até 3x no cartão)*
  - **Semestral:** R$ 90,00/mês *(Total R$ 540 em até 3x no cartão)*
  - **Avulsos:** Diária R$ 20,00 • Avaliação Física R$ 50,00
- **📸 Instagram:** [@riofitness_academia](https://www.instagram.com/riofitness_academia/)
- **📘 Facebook:** [fitnessrioacademia](https://www.facebook.com/fitnessrioacademia)

---

## 🚀 Como Executar Localmente

Como o projeto é 100% estático, não há necessidade de instalar dependências (`npm install` não é necessário):

1. Clone ou baixe este repositório:
   ```bash
   git clone https://github.com/SEU-USUARIO/rio-fitness-academia.git
   ```
2. Acesse a pasta do projeto e abra o arquivo `index.html` diretamente no navegador — ou utilize a extensão **Live Server** no VS Code para recarregamento automático.

---

## ⚙️ Como Personalizar

### 1. Atualizar o número oficial do WhatsApp
O número padrão está configurado como placeholder (`5535999999999`). Para colocar o número real da academia:
1. Abra o arquivo `js/modal.js` e altere a constante na linha 9:
   ```js
   const RIO_WHATSAPP_NUMBER = '5535SEUNUMERO';
   ```
2. No arquivo `index.html`, substitua as ocorrências de `https://wa.me/5535999999999` pelo seu número oficial no formato `DDI + DDD + Número` (sem espaços ou traços).

### 2. Usar uma foto real da academia no Hero
Para substituir a imagem principal do topo por uma foto real da Rio Fitness:
1. Salve a foto desejada na pasta `assets/images/` (por exemplo, `hero.jpg`).
2. Atualize o atributo `src` da tag `<img id="hero-athlete-img">` no `index.html` para `./assets/images/hero.jpg` e atualize o estilo `'1'` em `js/hero-athlete.js`.

---

## 🌐 Deploy

### Vercel
1. Envie este projeto para um repositório no GitHub.
2. Acesse [vercel.com](https://vercel.com), clique em **Add New Project** e importe o repositório.
3. Clique em **Deploy** (nenhum comando de build precisa ser configurado — o arquivo `vercel.json` já cuida do resto).

### GitHub Pages
1. No seu repositório do GitHub, vá em **Settings → Pages**.
2. Em **Source**, selecione a branch `main` e a pasta `/ (root)`.
3. Salve e aguarde alguns instantes para o link oficial ficar disponível.

---

## 📄 Licença

Projeto desenvolvido para uso institucional da **Rio Fitness Academia**. Todos os direitos reservados.
