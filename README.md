# Site profissional — Theylon Augusto | Engenharia de Software

Landing page de serviços (React 19 + Vite + MUI + framer-motion), pensada para receber tráfego pago e converter em contatos pelo WhatsApp.

## Rodar

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera dist/ para publicar (Netlify, Vercel...)
npm run lint
```

## Onde editar o conteúdo

Tudo que é texto, link e lista está em **`src/config/site.js`**:
nome da marca, telefone/WhatsApp, e-mail, redes, serviços, ferramentas da seção Stack, projetos e etapas do processo.
Para trocar o nome pela marca nova, altere `site.brand` (e o `<title>`/meta em `index.html`).

## Como o efeito do mouse fica atrás do conteúdo

A página usa camadas fixas (ver `src/index.css`):

| z-index | O quê |
|---|---|
| 0 | fundo de cada seção (`.section__bg`) |
| 1 | canvas do mouse (`PlexusCanvas`, fixo na tela) |
| 2 | primeiro plano (`.layer`, `ParallaxLayer`) |
| 100 | nav e botão flutuante |

Regras para não quebrar: seções **não** podem ter `z-index`, `transform`, `filter` ou `isolation`
(isso cria um contexto de empilhamento e o canvas passa para cima ou para baixo da seção inteira);
todo elemento de primeiro plano com `transform` precisa de `z-index: 2` (o `ParallaxLayer` já faz isso).

## Parallax

`src/components/Parallax/Parallax.jsx`: `ParallaxScene` envolve a seção, `ParallaxLayer` é cada camada.
`scroll` (px): positivo = mais rápido que a página (parece mais perto), negativo = mais lento.
`mouse` (px): deslocamento com o cursor. `rotate`: inclinação 3D. Respeita `prefers-reduced-motion`.

## Anúncios e métricas

- `src/lib/analytics.js` envia eventos (`whatsapp_click`, `generate_lead`, `github_click`...) para
  `dataLayer` (GTM), `gtag` (GA4) e `fbq` (Meta Pixel), se esses scripts estiverem na página.
- Se a URL tiver `utm_source` / `utm_campaign`, a origem vai junto na mensagem do WhatsApp.
- Instale o GTM/GA4/Pixel no `index.html`. Ao usar cookies de rastreamento, inclua aviso de privacidade (LGPD).

## Imagens

Versões otimizadas (WebP) estão em `public/imagens/`. Os arquivos originais pesados ficam em `originais/`
(fora do build). Ao trocar a foto, gere WebP de ~560 e ~960 px.
