# JoinEazy

JoinEazy is a responsive assignment management portal for staff and students. The demo supports role-based login, assignment creation and review, external Google Drive submission links, and student submission confirmations.

This project is a front-end-only demo. Authentication and assignment data are simulated locally and are not connected to a backend or database.

## Features

### Staff

- View assignments created by the signed-in staff member
- Create, edit, and delete assignments
- Assign work to all students or selected students
- Add an external submission link
- Review individual student submission status
- View class completion progress

### Students

- View assignments assigned to the signed-in student
- Search and filter assignments by pending, overdue, or submitted status
- View assignment details and due dates
- Open an external submission link
- Confirm external submission from the portal
- Track total and pending assignment progress

## Tech Stack

- React 19
- React Router DOM 7
- Vite 8
- Tailwind CSS 4
- Lucide React
- ESLint 10

## Prerequisites

- Node.js
- npm

Use a Node.js version supported by the installed Vite package. For the safest setup, use the latest Long Term Support (LTS) release.

## Setup

1. Clone the repository and enter the project directory:

   ```bash
   git clone https://github.com/Arvind-Goyal/joineasy
   cd joineazy
   ```

2. Install dependencies:

   ```bash
   npm ci
   ```

   Use `npm install` instead if dependencies need to be resolved or the lockfile is not available.

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL printed by Vite, usually:

   ```text
   http://localhost:4173
   ```

## Demo Accounts

The app accepts any non-empty password. Enter a name, email, or ID listed below as the username.

### Staff

| Username / Email | ID | Name |
| --- | --- | --- |
| `sharma@joineazy.com` | `admin-1` | Dr. Sharma |
| `mehta@joineazy.com` | `admin-2` | Prof. Mehta |

### Students

| Username / Email | ID | Name |
| --- | --- | --- |
| `arjun@joineazy.com` | `student-1` | Arjun Patel |
| `priya@joineazy.com` | `student-2` | Priya Shah |
| `rahul@joineazy.com` | `student-3` | Rahul Mehta |
| `neha@joineazy.com` | `student-4` | Neha Joshi |
| `dev@joineazy.com` | `student-5` | Dev Shah |

Select the matching role, enter one of the values above, and provide any non-empty password.

## Available Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

## Folder Structure

```text
joineazy/
├── public/                 # Static public assets
├── src/
│   ├── assets/             # Images and bundled static assets
│   ├── components/
│   │   ├── admin/          # Staff-only assignment form components
│   │   ├── common/         # Shared dialogs, error, and not-found UI
│   │   ├── layout/         # Header, sidebar, and application layout
│   │   └── routes/         # Authentication and role guards
│   ├── context/            # Authentication and assignment state providers
│   ├── data/               # Mock user records
│   ├── pages/              # Route-level staff and student screens
│   ├── routes/             # Top-level route definitions
│   ├── App.jsx             # Provider composition and router shell
│   ├── main.jsx            # React entry point
│   └── index.css           # Global styles and Tailwind import
├── eslint.config.js        # ESLint configuration
├── vite.config.js          # Vite and Tailwind configuration
├── package.json
└── package-lock.json
```

## Component Architecture

### Entry and Provider Composition

`src/main.jsx` mounts the React application. `src/App.jsx` composes the application-level providers in this order:

1. `ErrorBoundary`
2. `BrowserRouter`
3. `AuthProvider`
4. `AssignmentProvider`
5. `AppRoutes`

This keeps global authentication and assignment state available throughout the route tree while allowing a route-level error boundary to catch application failures.

### Routing

`src/routes/AppRoutes.jsx` defines the public login route and role-protected staff and student routes.

- Public route: `/login`
- Staff routes: `/admin`, `/admin/assignments`, `/admin/assignments/:assignmentId`
- Student routes: `/student`, `/student/assignments`, `/student/assignments/:assignmentId`

`ProtectedRoute` redirects unauthenticated users to login and redirects users who enter a route for another role to their own dashboard.

### Layout

`AppLayout` combines the responsive `Sidebar` and `Header` with the route `Outlet`. The sidebar navigation changes based on the authenticated role and includes a mobile drawer.

### State and Context

`AuthContext` owns the current user and exposes `login` and `logout` operations.

`AssignmentContext` owns assignment records and exposes operations to create, update, delete, and mark assignments as submitted.

### Pages and Components

- Page components under `src/pages/` coordinate route behavior and present role-specific dashboards and workflows.
- Shared UI under `src/components/common/` includes confirmation dialogs, the not-found page, and the error boundary.
- `src/components/admin/AssignmentForm.jsx` handles assignment creation and editing.
- Layout components under `src/components/layout/` provide the authenticated shell.

## Data and Persistence

The demo uses browser `localStorage`, with separate keys for authentication and assignments:

- `joineazy_user` stores the current signed-in mock user.
- `joineazy_assignments` stores created assignments and student submission confirmations.

Stored values are validated or discarded when they are invalid or cannot be parsed.

Assignment records include:

- Assignment ID and creator
- Title and description
- Due date
- Optional external Drive URL
- Assigned student IDs
- Per-student submission status and timestamp

There is no server-side authorization, real login validation, file upload, or database persistence. Clearing browser storage resets demo state.

## Key Design Decisions

- **Context for shared state:** React context avoids extra state-management dependencies for the two small areas of global state: authentication and assignments.
- **Role-protected routing:** Routes are nested by role so that staff and student experiences remain separated in both navigation and authorization checks.
- **External submission model:** The portal tracks only an external submission confirmation rather than uploading or storing submitted files.
- **Browser persistence:** `localStorage` makes the demo usable across page refreshes without requiring a backend.
- **Mock user source:** `src/data/mockUsers.js` is the single source for demo staff and students, allowing the login, assignment form, and review screens to use consistent IDs.
- **Tailwind utility styling:** Reusable visual styles are expressed directly in JSX through Tailwind utilities, with a small global base stylesheet for Tailwind and document defaults.
- **Responsive layout:** Navigation switches to a mobile drawer below the `md` breakpoint, and route content uses responsive spacing and grids.

## Production Build

Build the application with:

```bash
npm run build
```

The generated static site is written to `dist/`. Serve it with any static web server:

```bash
npm run preview
```

Vercel uses the root `vercel.json` rewrite to serve the SPA entry point for client-side routes such as `/admin` and `/student`. This is required so refreshing or opening those URLs directly does not return a server-side 404.
