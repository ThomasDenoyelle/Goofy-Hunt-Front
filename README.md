# SAE 5.01 - Treasure Hunt (Frontend PWA)

A modern React 19 & TypeScript Progressive Web App (PWA) built with Vite, serving as the playable client application for the Treasure Hunt platform.

## Authors

| Name | Login |
| :--- | :--- |
| Betry Eliott | `betr0003` |
| Denoyelle Thomas | `deno0021` |
| Lor Anthony | `lor0041` |
| Lyfoung Constantin | `lyfo0002` |
| Gerardin Raphaël | `gera0109` |

## Tech Stack & Prerequisites

This app requires the REST API from sae5-01-back.

Before installing the project, ensure your environment meets the following requirements:

* **Node.js**: Latest LTS version recommended
* **npm**: Included with Node.js
* **Docker & Docker Compose**: Required if running the containerized environment or local backend services
* **Core Technologies**: React 19, TypeScript 6, Vite 8, Tailwind CSS v4, DaisyUI v5, Wouter, `html5-qrcode`, and `vite-plugin-pwa`.

## Installation & Configuration

1. **Clone the repository:**

   ```bash
   git clone https://iut-info.univ-reims.fr/gitlab/lor0041/sae5-01-front.git
   cd sae5-01-front
   ```

2. **Install Node dependencies:**

   ```bash
   npm install
   ```
3. **Start Docker containers:**

   ```bash
   docker compose up -d
   ```

4. **Start the development server:**

   ```bash
   npm run dev
   ```

## NPM Scripts

All development, build, and code quality workflows are managed via `package.json` scripts.

### Development & Build Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite local development server with Hot Module Replacement (HMR). |
| `npm run build` | Type-checks the project using TypeScript (`tsc -b`) and bundles the production application into the `dist/` directory, including PWA assets and the Service Worker. |
| `npm run preview` | Serves the production `dist/` build locally to test offline capabilities, service worker caching, and PWA installation before deployment. |

### Code Quality Scripts

| Command | Description |
| :--- | :--- |
| `npm run lint` | Runs ESLint across the entire codebase to detect TypeScript, React Hooks, and code style issues. |

## Default Test Accounts

Once the backend database and fixtures are initialized, you can log in using the following credentials:

| Role | Email | Password |
| :--- | :--- | :--- |
| **Standard User** | `user@user.com` | `test` |
| **Administrator** | `admin@admin.com` | `test` |

## Application Features

Once authenticated, players have access to the following features:

* **Progressive Web App (PWA):** Installable on mobile and desktop devices with offline asset caching via Service Workers.
* **Profile Management:** Update personal details (first name, last name, email, password) and change your profile avatar.
* **Community Hub (*Communauté*):** Search for and view detailed profiles of other players and teams.
* **Player Groups:** Create or join a player group to participate in treasure hunts collaboratively.
* **Treasure Hunt Browser (*Chasses*):** Browse all available hunts, resume ongoing sessions, and review completed hunts.
* **Interactive Gameplay & Fair-Play Mechanics:**
    * Solve riddles directly on your device, including native camera scanning for QR code riddles (`html5-qrcode`).
    * **Controlled Pausing:** Active hunt sessions can **only** be paused immediately after submitting a correct answer to a riddle.
    * **Anti-Cheat Limit:** To preserve leaderboard integrity and prevent time manipulation, each player is strictly limited to a single participation attempt per treasure hunt.

## Link for the production application

**Back** : http://10.31.32.65:8000

**Front** : http://10.31.32.65

**Mailpit** (pour le mail de vérification) : http://10.31.32.65:8025