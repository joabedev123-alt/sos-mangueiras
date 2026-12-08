# SOS Mangueiras e Conexões

Site institucional multipágina (Next.js App Router + TypeScript + Bootstrap 5).

## Como rodar

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Build de produção

```bash
npm run build
npm start
```

## Catálogo

O arquivo `src/data/catalog.json` é gerado a partir de `Catalago empresa.pdf`:

```bash
python scripts/parse_catalog.py
```

## Domínio

Defina `NEXT_PUBLIC_SITE_URL` (veja `.env.example`) antes de publicar, para canonical, sitemap e Open Graph.
