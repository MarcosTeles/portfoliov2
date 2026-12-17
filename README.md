# marcosteles.digital · Portfolio V2

Site estático em **Astro 5 + TypeScript + Tailwind CSS v4**, desenhado para publicação incremental no servidor **Oracle ARM64**, com tokens alinhados ao Figma (`Tailwind - Primitives`), bilíngue nativo (`PT-BR` / `EN-US`), Light/Dark automático (`WCAG 2.2 AA`) e PostHog para análise comportamental pós-ATS.

## Comandos Principais

```bash
pnpm install              # Instala dependências
pnpm dev                  # Servidor local (apenas itens publicados)
pnpm check                # Validação de tipos Astro + TypeScript
pnpm build                # Build estático limpo de produção (em ./dist)
pnpm preview:showcase     # Preview local ativando blocos/rotas ainda em rascunho
```

## Publicação Incremental (Zero HTML Escondido)

Todas as seções e rotas futuras são controladas em `src/config/releases.ts` usando o campo `published: boolean` em:
- `src/data/cases.ts`
- `src/data/wips.ts`
- `src/data/gallery.ts`
- `src/data/feed.ts`

Quando `published: false` (padrão antes de finalizar cada peça), o Astro **não gera nem compila** as rotas, cards ou seções para `dist/` — nunca usando `display: none`. O botão **"Ver todos os cases"** e `/cases/` passam a existir automaticamente apenas quando houver `>= 3` cases publicados.

## Variáveis de Ambiente e PostHog

Copie `.env.example` para `.env`:

```env
PUBLIC_POSTHOG_KEY=phc_sua_chave_aqui
PUBLIC_POSTHOG_HOST=https://us.i.posthog.com
PUBLIC_SHOWCASE_PREVIEW=false
```

### Excluir seu próprio tráfego do PostHog
Acesse uma vez no seu navegador: `https://marcosteles.digital/?internal=1` (grava `mt_ignore_analytics=1` no `localStorage`). Para reativar a coleta, use `?internal=0`.

## Deploy Estático na Oracle ARM64

Como o build gera apenas HTML/CSS/JS puros em `dist/` (sem runtime Node), basta sincronizar `dist/` para o diretório estático do Caddy/Nginx na VPS:

```bash
pnpm build
rsync -avz --delete dist/ ubuntu@seu-servidor:/var/www/marcosteles.digital/
```
