# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

BurnYourEx.games — "burn your shitty ex." A gamified companion site to **undateable.me**: users submit "burns" (toxic-ex stories) scored by category (ghosting 10pts ... abusive 50pts, each with multipliers), and metro areas compete in week-long city-vs-city battles with population-based scoring bonuses and 90-day seasons. Burns can be minted as NFTs. See README.md for the full scoring tables and feature list.

## Commands

Root (Vite/React frontend tooling):

```bash
npm run dev       # vite dev server
npm run build     # vite production build
npm run preview   # preview the build
npm run lint      # eslint src --ext .js,.jsx,.ts,.tsx
npm run test      # vitest
```

CLI (`cli/`, separate package — doubles as the test harness against a running platform):

```bash
cd cli && npm start                 # node burn-cli.js (bins: burn-cli, burn)
cd cli && npm test                  # burn-cli test --all
cd cli && npm run test:unit         # also: test:integration, test:e2e, test:stress
```

Docker: root `Dockerfile` is a multi-stage build (vite build → nginx serving `dist/` with `nginx.conf`). Terraform lives in `terraform/`.

## Architecture

Important: despite the React/Vite dependency set, **there is no React UI in the tree yet** — no `index.html` or components exist, so `npm run dev`/`build` won't produce the app described in the README. What actually exists:

- **`src/services/`** — the domain logic:
  - `BurnBattlesService.js`: battle/season state, burn scoring (`calculateBurnScore` combines category points/multipliers from the undateable.me config with rating, community votes, and evidence count), metro leaderboards.
  - `BurnToNFTService.js` + `src/api/nft-routes.js` + `contracts/BurnNFT.sol`: burn-to-NFT pipeline (web3: both Ethereum via ethers and Solana via @solana/web3.js + Metaplex, IPFS for assets).
  - `PaymentService.js`: payments/credits.
- **`src/config/undateable-api.js`** — the integration point with undateable.me (API endpoints, `BURN_CATEGORIES`, `METRO_BONUSES`); cross-platform sessions/JWT auth and profile sync depend on it.
- **`config/metro-areas.js`** — metro area registry (populations, city lookup) that drives battle matchmaking and scoring bonuses.
- **`cli/`** — commander-based Node CLI (`BurnCLIClient.js` plus User/Admin/NFT command modules and a `TestRunner.js` that implements the unit/integration/e2e/stress test modes).
