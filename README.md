# Planeta Animal Pet Shop — site multipage

React + TypeScript + Tailwind CSS v4 + React Router + Lucide.

O catálogo é **estático no código** (sem banco de dados). O cliente monta o
carrinho e finaliza o pedido pelo WhatsApp da unidade escolhida, com a mensagem
já preenchida. O formulário de contato também cai no WhatsApp quando não há
endpoint configurado.

## Rodar

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # produção (pasta dist/)
```

## Onde editar o conteúdo

| O quê | Arquivo |
| --- | --- |
| Cores oficiais (provisórias) | `src/index.css` (bloco `@theme`) |
| Unidades, WhatsApp, horários, fotos, Instagram | `src/data/site.ts` |
| Produtos e preços | `src/data/products.ts` |
| Serviços | `src/data/services.ts` |
| Textos da página Sobre | `src/pages/Sobre.tsx` (objeto `content`) |
| Envio do formulário por API (opcional) | `src/lib/submitContact.ts` (`VITE_CONTACT_ENDPOINT`) |

Campos `null` significam "ainda não confirmado": os botões ficam desabilitados e o texto mostra "em breve".

## Catálogo e filtros

Os filtros ficam na URL (compartilhável e sem recarregar a página):

- `/produtos?categoria=alimentacao`
- `/produtos?pet=gato` (aceita `cachorro` ou `gato`)
- `/produtos?q=ração` (busca por nome/descrição; combina com os demais)

## Como o pedido funciona

1. O cliente adiciona produtos ao carrinho (fica salvo no `localStorage`).
2. Escolhe a unidade e a forma de recebimento (a unidade escolhida é lembrada).
3. O botão abre `wa.me` **da unidade escolhida** com itens, quantidades,
   subtotais, total e observações já formatados.

O número de WhatsApp de cada unidade vem de `src/data/site.ts`. Se
`brand.whatsapp` for preenchido, ele passa a ser o contato geral usado nos
botões de produto/serviço; o pedido continua indo para a unidade escolhida.

## Imagens

Arquivos em `public/` são servidos a partir da raiz. Use sempre caminhos com
barra inicial:

- `public/hero.jpg` → `'/hero.jpg'`
- `public/produtos/caixa.jpg` → `'/produtos/caixa.jpg'`

Não use `/public/...` nem caminhos relativos: eles quebram no build de produção.

## Formulário de contato

- **Sem** `VITE_CONTACT_ENDPOINT`: o formulário abre o WhatsApp com a mensagem
  pronta (nada é simulado).
- **Com** `VITE_CONTACT_ENDPOINT`: envia um `POST` JSON para esse endpoint.
- E-mail e telefone são opcionais; quando preenchidos, entram na mensagem e no
  JSON enviado.

## Pendências para o conteúdo oficial

- Logotipo oficial em alta resolução.
- Cores oficiais.
- Horários e WhatsApp de cada unidade — **conferir os números** em `site.ts`.
- Fotos reais (hero, unidades, feed do Instagram) — hoje há arquivos grandes
  (até ~2 MB); vale converter para WebP e redimensionar.
- Revisão dos produtos, serviços e textos institucionais. Serviços com
  `confirmed: false` não aparecem no site.
- Endpoint do formulário de contato (opcional).

## Deploy

`public/_redirects` já cobre o fallback de SPA (Netlify/Cloudflare Pages). Em outras hospedagens, redirecione todas as rotas para `index.html`.

Depois do deploy, troque as URLs relativas de Open Graph em `index.html` por
URLs absolutas (`https://seu-dominio/hero.jpg`) para o preview de link ficar
correto no WhatsApp.
