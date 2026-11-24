# SAE 5.01 Front : Treasure Hunt

## Authors

| Name               | login     |
|--------------------|-----------|
| Betry Eliott       | betr0003  |
| Denoyelle Thomas   | deno0021  |
| Lor Anthony        | lor0041   |
| Lyfoung Constantin | lyfo0002  |
| Gerardin Raphaël   | gera0109  |

## Installation / Configuration

1. Clone the project :

```
git clone https://iut-info.univ-reims.fr/gitlab/lor0041/sae5-01-back.git
```

2. Install dependances :
```
npm install
```

3. Launch the docker containers :
```
docker compose up -d
```

## Scripts

- `npm run dev` : Starts the development server.
- `npm run build` : Builds the application for production. It generates optimized files in the `dist` folder, including the PWA assets and service worker.
- `npm run preview`: Starts a local server to preview the production build. It allows you to test the application and its PWA features (such as installation and caching) before deployment.

## Examples of users

| Email            | Password      |
|------------------|---------------|
| user@user.com    | test          |
| admin@admin.com  | test          |

## Application features

When you're logged in, you can :
- change your profile (avatar, firstname, lastname, email, password).
- see details and search a specific user or a specific team in the "Communauté" tab.
- join or create a group of player, to play later as a group.
- In the "Chasses" tab you can see all available hunts, your ongoing hunts and your finished hunts.
- When you're playing, you can pause your session ONLY after you answer correctly at one riddle.
- To prevent participants from cheating on their time (and their ranking), we have limited each player to a single entry per hunt. 