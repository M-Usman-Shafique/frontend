# E-Shop Frontend

The frontend application for an e-commerce project, built with Next.js and React. It uses Redux Toolkit for application state, TanStack Query for server-state management, and Axios for API communication.

## Tech stack

- **Framework:** Next.js 15
- **UI:** React 18
- **State management:** Redux Toolkit and React Redux
- **State persistence:** Redux Persist
- **Server state:** TanStack React Query
- **API communication:** Axios
- **Forms:** React Hook Form
- **Validation:** Zod and Hook Form Resolvers
- **Animation:** Framer Motion and Lottie
- **Notifications:** Sonner
- **Utilities:** js-cookie and React Icons

## Technical capabilities

- Centralized application state with Redux Toolkit
- Persistent state support through Redux Persist
- API requests using Axios
- Server-state and asynchronous data management with TanStack Query
- Form handling with React Hook Form
- Schema-based validation with Zod
- UI animation and notification support

## Getting started

### Prerequisites

- Node.js
- npm
- A running instance of the E-Shop backend API

### Installation

```bash
git clone https://github.com/M-Usman-Shafique/frontend.git
cd frontend
npm install
```

### Environment configuration

Create a `.env.local` file in the project root and configure the values required by the application.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_API_URL` | Backend API base URL |
| `NODE_ENV` | Application environment |
| `JWT_SECRET` | Authentication-related secret, if required by server-side code |
| `NEXT_PUBLIC_ADMIN_EMAIL` | Admin email configuration currently listed in the example file |

Refer to `.env.example` for the current variable list.

**Security warning:** The existing environment example also contains `NEXT_PUBLIC_ADMIN_PASSWORD`. Next.js exposes variables prefixed with `NEXT_PUBLIC_` to browser-side code. Do not put an admin password or other secret in a public variable. If this credential is needed, handle it only on the server using a non-public environment variable and appropriate server-side authorization.

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build and run for production

```bash
npm run build
npm run start
```

## Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the production application |
| `npm run start` | Start the production server |
| `npm run lint` | Run the configured lint command |

## Backend integration

The environment example configures the backend base URL as:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Make sure the backend is running and that this value matches the URL for your local or deployed API.

## License

No repository license has been confirmed.
