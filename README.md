# LAJU STORE — Lookbook Interativo

Experiência digital premium para a LAJU STORE: um lookbook interativo (não um e-commerce, não uma landing page comum) construído com React + Vite + TailwindCSS + Framer Motion + Swiper.js + Lucide React. 100% front-end, sem backend, sem banco de dados — todo o catálogo vive em um arquivo JSON.

## Rodando o projeto

```bash
npm install
npm run dev
```

Abra o endereço mostrado no terminal (geralmente `http://localhost:5173`).

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

## Catálogo: JSON local ou Planilha do Google

O site tem **dois jeitos** de alimentar o catálogo, e você escolhe qual usar:

- **Planilha do Google** (recomendado para quem não programa) — a dona da loja edita uma planilha comum, igual Excel, e o site atualiza sozinho. Passo a passo completo em [`GUIA-PLANILHA.md`](./GUIA-PLANILHA.md).
- **Arquivo JSON local** (`src/data/products.json`) — mais indicado para quem já mexe com código. É o que o site usa por padrão, e continua funcionando normalmente caso a planilha não seja configurada.

Para ativar a planilha, basta colar o link publicado em `src/utils/config.js`:

```js
export const GOOGLE_SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX.../pub?output=csv";
```

Deixe essa constante como `""` (vazia) para o site usar o `products.json` local — é o modo padrão deste projeto.

## Como adicionar uma peça nova (modo JSON local)

Você **não precisa mexer em nenhum componente**. Basta:

1. Colocar as fotos da peça em `public/roupas/` (uma foto de frente e, se quiser o efeito de hover, uma de costas/detalhe).
2. Adicionar um novo objeto em `src/data/products.json`, seguindo o mesmo padrão dos outros produtos:

```json
{
  "id": 15,
  "nome": "Vestido Nome da Peça",
  "preco": "R$ 199,90",
  "categoria": "Vestidos",
  "estilos": ["Elegante", "Festa"],
  "imagem": "/roupas/nome-da-peca.jpg",
  "imagemHover": "/roupas/nome-da-peca-costas.jpg",
  "tamanhos": ["P", "M", "G"],
  "novo": true,
  "maisAmado": false,
  "semana": false,
  "cor": "Rosé",
  "descricao": "Uma frase bonita sobre o caimento e o tecido da peça."
}
```

Campos especiais:
- `novo: true` → aparece na seção "Nova coleção".
- `maisAmado: true` → aparece na seção "Mais amados".
- `semana: true` → aparece em "Looks da semana".
- `destaqueHero: true` + `ordemHero: N` → aparece no showcase animado da modelo, no Hero (a modelo troca de roupa automaticamente entre as peças marcadas).
- `estilos: [...]` → controla a seção "Escolha seu estilo" (Casual, Elegante, Festa, Inverno, Básicos, Trabalho).

O site inteiro atualiza automaticamente — nada mais precisa ser alterado.

## Trocando as imagens placeholder pelas fotos reais

Todas as imagens do projeto (produtos, categorias, depoimentos) hoje usam placeholders (`picsum.photos`) apenas para você visualizar o layout funcionando. Quando tiver as fotos reais da loja:

- Produtos → troque `imagem` / `imagemHover` em `src/data/products.json` pelos caminhos das fotos em `public/roupas/`.
- Categorias/estilos → `src/data/categories.json`.
- Depoimentos/prints do Instagram → `src/data/testimonials.json` e a seção `InstagramGrid`.

Nenhuma mudança de código é necessária — a estrutura já foi pensada para isso.

## Configurando o WhatsApp e o Instagram

Edite `src/utils/config.js`:

```js
export const WHATSAPP_NUMBER = "5511999999999"; // 55 + DDD + número, sem espaços
export const INSTAGRAM_HANDLE = "@lajustore";
export const INSTAGRAM_URL = "https://instagram.com/lajustore";
```

Cada peça já tem um botão "Tenho interesse" que abre o WhatsApp com a mensagem preenchida automaticamente:

> Olá! Tenho interesse na peça [nome da peça] [cor]. Pode me enviar mais informações?

## Estrutura do projeto

```
src/
  components/     → peças reutilizáveis (Navbar, ProductCard, Reveal, SectionHeading, ProductModal, WhatsAppButton)
  sections/       → cada bloco da página (Hero, ModelShowcase, Collection, Categories, LooksOfWeek, MostLoved, BuildYourLook, Feedback, InstagramGrid, Footer)
  pages/          → composição final (Home.jsx)
  hooks/          → useFavorites (favoritos salvos no navegador)
  utils/          → whatsapp.js, config.js
  data/           → products.json, categories.json, testimonials.json
```

## Seções da experiência

1. **Hero** — headline, CTAs (WhatsApp e "Ver coleção") e o **ModelShowcase**: a modelo troca de look automaticamente a cada poucos segundos, com miniaturas clicáveis abaixo.
2. **Nova coleção** — carrossel infinito (Swiper) com hover no estilo Zara (foto de frente → foto de costas).
3. **Escolha seu estilo** — cards grandes que filtram o catálogo em tempo real, só com React (sem backend).
4. **Looks da semana** — carrossel editorial em fundo escuro.
5. **Mais amados** — grid bento assimétrico.
6. **Monte seu look** — combinações de peças pré-montadas, 100% visual.
7. **Depoimentos** — cards com avaliação, prontos para receber prints reais do Instagram.
8. **Instagram** — grade de fotos com link para o perfil.
9. **Footer + botão flutuante de WhatsApp**.

Todas as seções usam Framer Motion para entradas suaves ao rolar a página (fade, slide, scale, blur) e microinterações no hover — sem nada brusco ou exagerado.
