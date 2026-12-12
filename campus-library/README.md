# Campus Library — Full-Stack Management App

Campus Library is a small web application for managing a campus book collection. It combines a REST API and a React client in one project. The application supports account registration, sign-in, book catalogue management, member records, book loans, returns, dashboard statistics and basic live updates.

## Features

- User registration and JWT-based sign-in.
- Protected library API routes.
- Book catalogue with create, read, update and delete operations.
- Member directory and member registration.
- Loan creation and book return tracking.
- Search and pagination for the book catalogue.
- Dashboard counters for books, members, active loans and overdue loans.
- Socket.IO event notifications when books or loans change.
- Swagger UI API reference.
- React Router, TypeScript, Zustand and TanStack Query on the client.
- Lazy-loaded application pages and a basic PWA manifest/service worker.

## Application Screenshots

The following screenshots show the main pages and common workflows of Campus Library.

### Dashboard

![Campus Library dashboard](screenshots/dashboard.webp)

### Book catalogue

![Book catalogue](screenshots/books.webp)

### Members

![Member directory](screenshots/members.webp)

### Loans

![Loan register](screenshots/loans.webp)

### Add a book

![Add a book form](screenshots/add-book.webp)

### Add a member

![Add a member form](screenshots/add-member.webp)

### Create a loan

![Create a loan form](screenshots/create-loan.webp)

## Technology Stack

**Backend:** Node.js, Express, PostgreSQL, Prisma ORM, JWT, bcryptjs, Socket.IO and Swagger UI.

**Frontend:** React 19, TypeScript, Vite, Tailwind CSS 4, React Router, Axios, Zustand and TanStack Query. 

## Requirements

- Node.js 20.19+ (Node.js 22 LTS is also suitable)
- npm
- Docker Desktop with Docker Compose, or a local PostgreSQL 16 installation

## Run the application locally

### 1. Start PostgreSQL

From the project root, run:

```bash
docker compose up -d database
```

The Compose file creates a database named `campus_library` and exposes PostgreSQL on port `5432`.

### 2. Configure the backend

Copy `.env.example` to `.env` in the project root:

```bash
cp .env.example .env
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

The default values work with the included Docker Compose database. Change `JWT_SECRET` to a long random value before using the application outside a local demo environment.

### 3. Install backend dependencies and prepare the database

Run these commands from the project root:

```bash
npm install
npm run db:generate
npm run db:push
npm run db:seed
```

The seed command creates a demo administrator, sample categories, books and a member.

**Demo account**

- Email: `admin@campus.test`
- Password: `library123`

### 4. Start the backend

In the project root:

```bash
npm run dev
```

The API will be available at `http://localhost:3000`.

Useful endpoints:

- Health check: `http://localhost:3000/api/health`
- Swagger UI: `http://localhost:3000/api-docs`
- API reference JSON is represented by the Swagger UI definition in `src/app.js`.

### 5. Configure and start the frontend

Open a second terminal and move into the client folder:

```bash
cd client
npm install
```

Copy the frontend environment file:

```bash
cp .env.example .env
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Start the Vite development server:

```bash
npm run dev
```

Open the URL printed by Vite, normally `http://localhost:5173`.

## Useful frontend commands

Run a TypeScript check:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project structure

```text
campus-library/
├── client/
│   ├── public/                 # PWA manifest and service worker
│   └── src/
│       ├── components/         # Shared UI components
│       ├── layout/             # Main application shell
│       ├── pages/              # Dashboard, books, members, loans, auth
│       ├── services/           # Axios client and API configuration
│       ├── stores/             # Zustand authentication state
│       ├── types/              # TypeScript models
│       ├── App.tsx
│       └── main.tsx
├── prisma/
│   ├── schema.prisma           # PostgreSQL data model
│   └── seed.js                 # Demo data
├── docs/                       # Implementation mapping
├── reports/                    # Combined and per-lab reports
├── src/
│   ├── controllers/            # Authentication controller
│   ├── docs/                   # API documentation
│   ├── lib/                    # Prisma client and shared helpers
│   ├── middleware/             # JWT authentication
│   ├── routes/                 # REST endpoints
│   ├── services/               # Reserved for service modules
│   ├── socket/                  # Real-time integration area
│   ├── app.js
│   └── server.js
├── uploads/                    # Reserved for uploaded files
├── API_DOCUMENTATION.md
├── .env.example
├── docker-compose.yml
├── package.json
└── README.md
```

## Main data entities

- **User** — application account.
- **Category** — book category.
- **Book** — title, author, ISBN and copy availability.
- **Member** — registered library reader.
- **Loan** — checkout and return record linking a book and a member.

## Real-time events

The backend broadcasts a `library:changed` Socket.IO event after book and loan changes. The React client listens for this event and invalidates its TanStack Query cache so the displayed data can be refreshed.

## Notes and limitations

This is an educational project with a deliberately small feature set. It does not include online payments, email delivery, advanced role management or production-grade token refresh. The demo credentials are intended only for local testing. Do not expose the seeded account or default database password on a public server.

## Reports

The `reports/` directory contains a combined project report and six short laboratory sections describing how the same application addresses the supplied course tasks.

## Deployment configuration

The repository includes a `render.yaml` blueprint for the API and PostgreSQL database, plus `client/vercel.json` for the Vite single-page application. These files provide a starting configuration; deployment still requires your own Render and Vercel accounts and environment settings.

For a hosted setup:

1. Deploy the backend blueprint from the repository on Render.
2. Set `CLIENT_URL` on the backend to the deployed frontend origin.
3. Set `VITE_API_URL` on the frontend to the backend URL followed by `/api`.
4. Set `VITE_SOCKET_URL` to the backend origin.
5. Deploy the `client` directory as the Vercel project root.

The application is prepared for deployment but is not published to a hosting account by this archive.
