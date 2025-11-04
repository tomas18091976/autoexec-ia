# AutoExec IA – Edição Estática (pronto para publicar)
Esta versão funciona **sem backend** (sem Firebase/OpenAI). Podes hospedar em qualquer alojamento estático (Netlify Drop, Vercel via upload, GitHub Pages, etc.).

## Como publicar rapidamente
1. Faz download do ZIP abaixo e extrai a pasta.
2. Sobe a pasta para um serviço de alojamento estático (Netlify Drop ou Vercel - Import via Upload).
3. Abre o domínio que te for dado.

## Ficheiros
- `index.html` – carrega React e Tailwind via CDN e o `app.jsx` (JSX) via Babel standalone.
- `app.jsx` – aplicação React completa no browser (IA demo, serviços, VIN, OS, etc.).
- `assets/` – reservado para imagens/estilos adicionais.

## Limitações desta edição
- O botão **Analisar com IA** usa um *mock* local (não chama OpenAI real).
- Conta e OS não gravam na nuvem (apenas alertas/impressão).

## Atualizar para versão com backend
- Usa o projeto React/Vite com Firebase e endpoint `/api/ai-diagnose` (versão PRO+ do canvas).
- Publica na Vercel e adiciona variáveis de ambiente.
