# Como cadastrar as roupas pela Planilha do Google (sem programar)

Este guia é para a pessoa que vai cuidar do catálogo no dia a dia — nenhuma etapa aqui exige saber programação.

## 1. Crie a planilha

1. Acesse [sheets.google.com](https://sheets.google.com) e crie uma planilha em branco.
2. Na **primeira linha**, cole exatamente estes títulos de coluna (uma palavra em cada célula, na ordem):

```
id	nome	preco	categoria	estilos	imagem	imagemHover	tamanhos	novo	maisAmado	semana	destaqueHero	ordemHero	cor	descricao
```

> Dica: copie a linha acima e cole na célula A1 — o Google Sheets separa automaticamente em colunas.

3. A partir da **linha 2**, cadastre uma peça por linha. Exemplo:

| id | nome | preco | categoria | estilos | imagem | imagemHover | tamanhos | novo | maisAmado | semana | destaqueHero | ordemHero | cor | descricao |
|----|------|-------|-----------|---------|--------|--------------|----------|------|-----------|--------|--------------|-----------|-----|-----------|
| 1 | Vestido Elegance Rosé | R$ 189,90 | Vestidos | Elegante, Festa | https://link-da-foto-de-frente.jpg | https://link-da-foto-de-costas.jpg | P, M, G | SIM | SIM | SIM | SIM | 1 | Rosé | Vestido midi fluido, ideal para o dia a noite. |

### O que colocar em cada coluna

- **id** — um número único para cada peça (1, 2, 3...). Nunca repita.
- **nome** — nome da peça, como vai aparecer no site.
- **preco** — sempre no formato `R$ 129,90`.
- **categoria** — o "tipo" da peça: Vestidos, Cropped, Conjuntos, Blazers, Saias, Calças, Casacos, Básicos...
- **estilos** — pode colocar mais de um, separado por vírgula: `Casual, Elegante, Festa, Inverno, Básicos, Trabalho`. É o que controla a seção "Escolha seu estilo".
- **imagem** — link da foto principal (de frente).
- **imagemHover** — link da segunda foto (costas ou detalhe), que aparece quando o cliente passa o mouse. Se não tiver, repita o mesmo link da coluna imagem.
- **tamanhos** — separados por vírgula: `P, M, G`.
- **novo** — escreva `SIM` se a peça deve aparecer na seção "Nova coleção", ou `NAO`.
- **maisAmado** — `SIM` para aparecer em "Mais amados".
- **semana** — `SIM` para aparecer em "Looks da semana".
- **destaqueHero** — `SIM` para essa peça entrar no showcase animado da modelo, na primeira tela do site.
- **ordemHero** — só preencha se destaqueHero for SIM: um número (1, 2, 3, 4) definindo a ordem em que a modelo troca de roupa.
- **cor** — cor da peça (aparece na mensagem do WhatsApp).
- **descricao** — uma frase curta sobre a peça.

## 2. Onde colocar as fotos

A forma mais simples: subir as fotos numa pasta do **Google Drive** ou no **Imgur** ([imgur.com](https://imgur.com), grátis e sem cadastro obrigatório) e usar o "link direto da imagem" nas colunas `imagem` e `imagemHover`.

> No Google Drive: clique com o botão direito na foto → Compartilhar → Qualquer pessoa com o link → Copiar link. Se o link não abrir a imagem direto no navegador, use o Imgur, que é mais simples para isso.

## 3. Publique a planilha na web (só precisa fazer isso uma vez)

1. No Google Sheets, vá em **Arquivo → Compartilhar → Publicar na web**.
2. Em "Link", escolha a aba com os produtos (geralmente "Página1").
3. Em "Formato de incorporação", troque de "Página da web" para **"Valores separados por vírgula (.csv)"**.
4. Clique em **Publicar** e confirme.
5. Copie o link gerado (algo como `https://docs.google.com/spreadsheets/d/e/2PACX.../pub?output=csv`).

## 4. Conecte o link ao site (essa parte é técnica — peça para quem cuida do código)

Abra `src/utils/config.js` e cole o link publicado:

```js
export const GOOGLE_SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX.../pub?output=csv";
```

Salve. Pronto — a partir daqui, **toda vez que uma linha nova for adicionada na planilha, o site atualiza sozinho**, sem precisar mexer em nenhum código de novo.

## Resumindo o dia a dia

Depois de configurado uma vez, a dona da loja só precisa:

1. Abrir a planilha (no computador ou no app do Google Sheets no celular).
2. Adicionar uma linha nova com os dados da peça nova.
3. Pronto — na próxima vez que alguém abrir o site, a peça já aparece.

Se algo não aparecer como esperado, o motivo mais comum é: falta de `SIM`/`NAO` em alguma coluna, um link de imagem quebrado, ou uma vírgula faltando entre os tamanhos/estilos.
