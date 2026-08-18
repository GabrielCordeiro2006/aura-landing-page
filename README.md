# 🌌 Aura — O Futuro da Audição

<p align="center">
  <img src="./docs/aura-product.jpg" alt="Aura - micro-transdutor de condução óssea" width="480"/>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.3.1-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js"/>
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/Node.js-22.18.0-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js"/>
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS"/>
  <img src="https://img.shields.io/badge/SCSS-CC6699?style=for-the-badge&logo=sass&logoColor=white" alt="SCSS"/>
  <img src="https://img.shields.io/badge/WebStorm-000000?style=for-the-badge&logo=webstorm&logoColor=white" alt="WebStorm"/>
</p>

<p align="center">
  <img src="https://skillicons.dev/icons?i=nextjs,typescript,tailwind,nodejs,sass,figma,webstorm,git,github" alt="Stack icons"/>
</p>

<h3 align="center">Um dispositivo de áudio por condução óssea, invisível e integrado ao corpo.</h3>

---

## 📑 Índice

- [Sobre o produto](#-sobre-o-produto)
- [Integrantes](#-integrantes)
- [Identidade visual](#-identidade-visual)
- [Referências de estilo](#-referências-de-estilo)
- [Stack técnica](#-stack-técnica)
- [Estrutura da landing page](#-estrutura-da-landing-page-checklist-da-atividade)
- [Como rodar o projeto](#-como-rodar-o-projeto)
- [Jornada de construção](#-jornada-de-construção)
- [Uso de IA](#-uso-de-ia)

---

## 🎧 Sobre o produto

**Aura** é a evolução da tecnologia de condução óssea: um micro-transdutor quase invisível (fixado em um dente molar ou em um micro-adesivo dérmico atrás da orelha) conectado sem fio a um **Hub** discreto (anel, pingente ou smartwatch), que processa e transmite áudio e energia por curtíssimo alcance.

Sem fones nos ouvidos, sem hastes, sem baterias no ponto de contato com o corpo — só som, direto para a cóclea, enquanto os ouvidos continuam 100% livres para o mundo real.

**Diferenciais-chave:** invisibilidade total, conforto para uso 24/7, segurança situacional (ouve o ambiente e o áudio ao mesmo tempo), resistência à água e bateria do Hub com até 68h.

## 👤 Integrantes

- Gabriel Cordeiro da Silva

## 🎨 Identidade visual

| Uso | Cor | Hex |
|---|---|---|
| Fundo Principal | ⬜ | `#FFFFFF` |
| Fundo Alternativo (Seções) | 🟦 | `#F0F3F7` |
| Texto Principal (Cabeçalhos) | ⬛ | `#1C1C1F` |
| Texto Secundário (Corpo) | ◻️ | `#555555` |
| CTA / Glow Principal | 🩵 | `#00E5FF` |
| Destaque / Brilho "Aura" | 🟣 | `#D9CBF2` |
| Acento Secundário | 🔵 | `#3B429F` |

- **Tipografia:** [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) nos títulos e [Inter](https://fonts.google.com/specimen/Inter) no corpo do texto, carregadas via `next/font/google`.
- **Efeito de marca:** classes utilitárias `.glow`, `.glow-sm` e `.glow-lg` em `app/globals.css`, feitas com `box-shadow` + `color-mix()` combinando `--color-cta` e `--color-aura`, reaproveitadas nos botões e na imagem do produto.

> Paleta original gerada no [Coolors](https://coolors.co/) — arquivo `Paleta_Cores.png` no repositório de assets.

## 🔍 Referências de estilo

| Site | O que observar |
|---|---|
| [mosbyfiles.com](https://www.mosbyfiles.com/) | Minimalismo, tipografia editorial, espaçamento generoso |
| [rabbit.tech/rabbit-r1](https://www.rabbit.tech/rabbit-r1) | Storytelling de produto futurista, glow/gradientes sutis, apresentação de hardware |
| [apple.com](https://www.apple.com/) | Referência buscada para animações de produto (scrollytelling, objeto 3D) — testada e depois descartada, ver [Evolução da solução](#evolução-da-solução) |

## 🛠 Stack técnica

- **Framework:** Next.js `16.3.1` (App Router)
- **Runtime:** Node.js `22.18.0`
- **Linguagem:** TypeScript *(o plano inicial previa JavaScript puro; o projeto final acabou implementado em TypeScript — ver [Evolução da solução](#evolução-da-solução))*
- **Estilo:** Tailwind CSS v4 (`@tailwindcss/postcss`, abordagem CSS-first com `@theme`) + SCSS
- **Animações leves:** Framer Motion (tilt via CSS, parallax e reveal-on-scroll)
- **IDE:** JetBrains WebStorm
- **Geração de imagem:** Gemini 2.5 Flash-Lite
- **Agente de código:** OpenCode (modelo Gemini 3.5 Flash-Lite)

## ✅ Estrutura da landing page (checklist da atividade)

- [x] Identidade visual aplicada (paleta + tipografia + glow)
- [x] Hero section
- [x] Imagem do produto (`public/images/aura-product.jpg`)
- [X] Benefícios e diferenciais
- [X] Explicação de como funciona (transdutor + Hub)
- [X] Prova social / avaliações fictícias
- [X] Oferta / preço
- [X] FAQ
- [x] CTA funcional ou simulado 
- [X] Repositório público no GitHub + link enviado no Moodle

> Atualize os itens conforme cada seção for finalizada no código.

## 🚀 Como rodar o projeto

```bash
# instalar dependências
npm install

# ambiente de desenvolvimento
npm run dev

# build de produção
npm run build && npm start
```

## 🧭 Jornada de construção

### Ideia inicial

A ideia partiu de um fone de ouvido bluetooth por condução óssea já existente no mercado — o ponto de partida foi perguntar "e se isso fosse ainda mais confortável, durável e invisível?". Disso nasceu o conceito do Aura: eliminar completamente o componente externo visível, migrando a condução para um micro-transdutor dental ou dérmico, com um Hub externo cuidando do processamento.

### Pesquisa e referências

- [mosbyfiles.com](https://www.mosbyfiles.com/) e [rabbit.tech/rabbit-r1](https://www.rabbit.tech/rabbit-r1) como referência visual (minimalismo + storytelling de produto futurista).
- [apple.com](https://www.apple.com/) como referência para animações de apresentação de produto (scrollytelling e objetos 3D interativos), buscada numa fase posterior do projeto.
- Paleta de cores definida no Coolors, com hex exatos aplicados via CSS variables (`@theme` do Tailwind v4).
- Imagem-conceito do produto gerada com Gemini 2.5 Flash-Lite.

### Ferramentas utilizadas

- Next.js / React / TypeScript
- Tailwind CSS v4 + SCSS
- Framer Motion
- WebStorm
- Coolors (paleta de cores)
- Gemini 2.5 Flash-Lite (geração de imagem)
- OpenCode rodando Gemini 3.5 Flash-Lite (execução do código)
- Claude (apoio à estruturação do projeto, criação do passo a passo de prompts e depuração de erros)

### Uso de IA

- **Gemini 2.5 Flash-Lite:** geração da imagem-conceito do produto, usada como base visual em toda a landing page.
- **Claude:** ajudou a estruturar o projeto em um passo a passo de prompts (`PROMPTS-OPENCODE.md`) cobrindo desde o setup do Next.js até a publicação, e foi usado para depurar erros reais colados diretamente do console do navegador (`Context Lost` do WebGL, `<button>` aninhado gerando erro de hidratação, e `Cannot read properties of null (reading 'alpha')` no componente 3D).
- **OpenCode (Gemini 3.5 Flash-Lite):** agente que efetivamente escreveu o código a partir dos prompts — configurou o design system em `app/globals.css`, os componentes de seção, o `MagneticButton` e a tentativa de cena 3D.

**O que foi mantido:** a paleta de cores exata, a dupla de fontes (Space Grotesk + Inter), as classes utilitárias de glow, a estrutura de seções da atividade e o CTA de lista de espera.

**O que não deu certo:** a tentativa de reproduzir um objeto 3D ultrarrealista e interativo (inspirado em apple.com e rabbit.tech) usando Three.js/@react-three/fiber. Ela gerou três erros consecutivos — perda de contexto WebGL durante o Fast Refresh, um `<button>` aninhado dentro de outro no componente `MagneticButton`, e uma falha de leitura de propriedade nula no `Scene3D` — que consumiram tempo e créditos sem chegar a um resultado estável e com boa aparência.

**Decisão tomada:** abandonar a rota 3D em WebGL e voltar para a imagem estática do produto, mantendo apenas efeitos leves em CSS/Framer Motion (tilt via `transform`, glow e parallax) para dar uma sensação de profundidade sem depender de renderização 3D real.

### Evolução da solução

- Do produto inspirado em fones bluetooth de condução óssea para o conceito final do Aura (dental/dérmico + Hub).
- Do plano inicial de usar JavaScript puro para uma implementação final em TypeScript, percebida durante o desenvolvimento e mantida por não comprometer prazo nem funcionamento.
- Da imagem estática original para uma tentativa de objeto 3D interativo estilo Apple/rabbit.tech — e, depois de bugs recorrentes em produção, o retorno consciente para a imagem estática com efeitos de CSS.
- Correção pontual de um erro de hidratação real (`<button>` dentro de `<button>`) no componente `MagneticButton`, mantido no projeto mesmo após o 3D ser removido, pois não dependia de WebGL.

### Resultado final

O projeto chegou à identidade visual e à estrutura de seções pedidas pela atividade, com uma paleta e tipografia consistentes do início ao fim. A parte mais ambiciosa — animações 3D no nível de sites como apple.com — não se sustentou dentro do tempo e do orçamento de créditos disponíveis, e a decisão de simplificar para imagem + CSS se mostrou o caminho mais estável para concluir a entrega.

Com mais tempo, o ideal seria prototipar a cena 3D isoladamente (fora do projeto principal, sem pressão de prazo) antes de integrá-la à Hero, ou reservar um orçamento de créditos específico só para essa parte — sabendo de antemão que ela tem mais chance de gerar retrabalho do que o restante da landing page.

# Site
- https://aura-landing-page-alpha.vercel.app/
