# base-commerce

[![Next.js](https://img.shields.io/badge/Next.js-14-000?logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![MUI](https://img.shields.io/badge/MUI-5-007FFF?logo=mui&logoColor=white)](https://mui.com/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

**Base Commerce v1** — Next.js 14 foundation for CodeCrafterrs e-commerce projects. Ships with authentication (NextAuth), drag-and-drop interactions, MUI design tokens, PDF generation, and Brazilian CPF/CNPJ validation out of the box.

## Highlights

- **Next.js 14** with both App Router (`app/`) and Pages Router (`pages/`).
- **NextAuth.js** for authentication flows.
- **Material UI 5** + **styled-components** for theming.
- **react-dnd + react-beautiful-dnd + react-multi-carousel** for interactive UX.
- **pdf-lib** for in-browser PDF generation.
- **cpf-cnpj-validator** for Brazilian document validation.

## Getting started

```bash
git clone https://github.com/lucasdcorrea1/base-commerce.git
cd base-commerce
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available scripts

| Script             | What it does                              |
| ------------------ | ----------------------------------------- |
| `npm run dev`      | Starts Next.js in development mode.       |
| `npm run build`    | Builds the production bundle.             |
| `npm start`        | Serves the production build.              |
| `npm run lint`     | Runs `next lint`.                         |

## Environment variables

Create a `.env.local` at the project root (git-ignored):

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=replace-with-a-strong-random-secret
NEXT_PUBLIC_API_URL=https://api.example.com
```

## Project structure

```
.
├── app/             # Next.js App Router
├── pages/           # Legacy Pages Router routes
├── components/      # Reusable UI components
├── contexts/        # React Context providers
├── models/          # Domain models
├── public/          # Static assets
├── service/         # API clients
├── themes/          # MUI theme overrides
├── types/           # TypeScript types
└── utils/           # Helpers
```

## Author

**Lucas Damas Correa**
- GitHub: [@lucasdcorrea1](https://github.com/lucasdcorrea1)
- LinkedIn: [lucas-damas](https://www.linkedin.com/in/lucas-damas/)

Released under the [MIT License](LICENSE).
