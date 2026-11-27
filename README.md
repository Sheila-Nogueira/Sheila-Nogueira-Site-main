# Sheila Nogueira — Site Institucional

Site institucional da fisioterapeuta **Sheila Nogueira** (Pós-Operatório, Drenagem Linfática, Depilação a Laser LightSheer e Body Glow), construído com React, TypeScript, Vite e Tailwind CSS, pronto para deploy na Vercel.

## Desenvolvimento local

```bash
npm install
npm run dev
```

O servidor local sobe em `http://localhost:3000` servindo o frontend (Vite) e as rotas de API (`/api/instagram` e `/api/instagram/image`).

## Scripts disponíveis

- `npm run dev` — inicia o servidor de desenvolvimento local
- `npm run build` — gera o build de produção em `dist/`
- `npm run preview` — pré-visualiza o build de produção
- `npm run lint` — verifica os tipos TypeScript (`tsc --noEmit`)

## Deploy na Vercel

1. Suba este repositório para o GitHub.
2. Na [Vercel](https://vercel.com), clique em **Add New Project** e importe o repositório.
3. A Vercel detectará automaticamente as configurações definidas em `vercel.json` (Vite + Serverless Functions em `api/`).
4. *(Opcional)* Em **Settings → Environment Variables**, adicione `INSTAGRAM_ACCESS_TOKEN` caso queira conectar diretamente à Meta Instagram Graph API. Sem essa variável, o feed utiliza o fallback configurado automaticamente.
5. Clique em **Deploy**.
