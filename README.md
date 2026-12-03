# Dra. Edna Alves — site imersivo

React (JSX) + Vite · Three.js (@react-three/fiber) · Framer Motion · Lenis.

## Rodar
```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera /dist
```

## Imagens
```bash
npm run imagem                      # baixa o que está em scripts/imagens.json + converte _originais para WebP
npm run imagem -- "C:\\pasta"       # copia fotos de uma pasta (nomes: hero, sobre, contato, atendimento-*)
```

## Estrutura
- `src/data/content.js` — todo o texto, WhatsApp e links (editar aqui)
- `src/components/ContourField.jsx` — campo de linhas de nível em shader (Three.js)
- `src/components/*` — Hero, Statement, ComoFunciona, Atendimentos, Sobre, Reconhecimentos, Faq, Contato
- `src/styles/tokens.css` — paleta (extraída dos destaques do Instagram), fontes e escala
- `public/images/` — **fotos reais da Dra. Edna** (sem elas, os painéis mostram o campo 3D de linhas):
  `hero` (retrato vertical, painel do hero), `sobre` (4:5), `contato` (painel final),
  `atendimento-autismo`, `atendimento-saude`, `atendimento-palestras` (cards, ~4:4.4)

## Pendências
- Fotos reais em `public/images/` (lista acima).
- Domínio oficial (canonical, sitemap.xml, og:image absoluto).
