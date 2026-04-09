# Galeria+

Aplicação full stack para organização de fotos em álbuns, com upload de imagens, filtros por álbum e busca por título.

Frontend em React + Vite e backend em Fastify, com persistência local em arquivo JSON.

## Demo do que o projeto entrega

- Listagem de fotos em grade
- Busca de fotos por título
- Filtro de fotos por álbum
- Criação de novas fotos com upload de imagem
- Criação de álbuns e associação de fotos
- Página de detalhes da foto
- Navegação entre foto anterior e próxima
- Exclusão de fotos

## Tecnologias

### Frontend

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- React Router 7
- TanStack Query
- React Hook Form + Zod
- Nuqs (estado de filtros na URL)
- Sonner (toasts)

### Backend

- Node.js
- Fastify
- Zod
- @fastify/multipart (upload)
- @fastify/static (arquivos de imagem)

## Arquitetura

- src/: aplicação React
- server/: API Fastify
- data/db.json: banco local (JSON)
- data/images/: imagens enviadas

## Pré-requisitos

- Node.js 18+
- pnpm

## Instalação

```bash
pnpm install
```

## Variáveis de ambiente

Crie ou ajuste o arquivo .env na raiz do projeto:

```env
VITE_API_URL=http://localhost:5799
VITE_IMAGES_URL=http://localhost:5799/images
```

## Como rodar (desenvolvimento)

Execute em dois terminais:

### Terminal 1 - API

```bash
pnpm dev-server
```

### Terminal 2 - Frontend

```bash
pnpm dev
```

Aplicação web: http://localhost:5173

API: http://localhost:5799

Health check: http://localhost:5799/health

## Scripts disponíveis

| Script            | Descrição                          |
| ----------------- | ---------------------------------- |
| pnpm dev          | Inicia frontend com Vite           |
| pnpm build        | Gera build de produção do frontend |
| pnpm preview      | Sobe preview da build de frontend  |
| pnpm lint         | Executa lint do projeto            |
| pnpm build-server | Faz build da API com tsup          |
| pnpm dev-server   | API em modo watch                  |
| pnpm run-server   | Executa API já compilada           |

## Endpoints principais da API

### Álbuns

- GET /albums
- GET /albums/:id
- POST /albums
- DELETE /albums/:id

### Fotos

- GET /photos
- GET /photos/:id
- POST /photos
- POST /photos/:id/image
- PATCH /photos/:id
- DELETE /photos/:id
- PUT /photos/:id/albums

## Fluxos de uso

1. Criar uma foto (título + upload)
2. Opcionalmente associar a foto a um ou mais álbuns
3. Filtrar fotos por álbum
4. Buscar por título
5. Abrir detalhes e navegar entre fotos
6. Excluir foto quando necessário

## Estrutura resumida de pastas

```text
.
├── data/
│   ├── db.json
│   └── images/
├── server/
│   ├── albums/
│   ├── photos/
│   ├── services/
│   └── main.ts
└── src/
    ├── components/
    ├── context/
    ├── helpers/
    ├── pages/
    └── App.tsx
```

## Build para produção

```bash
pnpm build
pnpm build-server
pnpm run-server
```

## Licença

Este projeto é para fins educacionais.
