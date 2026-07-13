# SafeMatch

Privacy-first identity verification UI and Midnight Compact contract. The browser deploy flow targets Midnight **preprod** and uses the **1AM browser extension** for wallet access, proving, balancing, signing, and submission.

## Preprod deploy

Deployed SafeMatch V2 contract: `f74f2eb5148f7c705b467321c52af8929030c3cb7f841bb207ecc36eefb7ae89`  
[View on Midnight preprod explorer](https://preprod.midnight.network/contract/f74f2eb5148f7c705b467321c52af8929030c3cb7f841bb207ecc36eefb7ae89)

Prerequisites:

- Node.js 22+ and npm
- 1AM browser extension installed and set to Midnight preprod
- 1AM ProofStation available for preprod fee sponsorship

Install dependencies and build contract assets:

```bash
npm install
npm run contract:compile
npm run contract:sync-assets
```

Start the app:

```bash
npm run dev
```

Open [http://localhost:3000/deploy](http://localhost:3000/deploy), connect 1AM, then choose **Deploy SafeMatch V2 contract**. Approve the wallet prompts. The deployed contract address appears in the success card.

Deployment is browser-only. No funded server-side deployer wallet, deploy script, or local proof server is used. 1AM supplies the proving provider through its extension API.

If 1AM returns `1010: Invalid Transaction` / `Custom error: 196`, treat it as a stale or already-spent DUST UTXO. Do not resubmit the same transaction. Manually resync 1AM while set to preprod, wait for the sync banner to reach 100%, reload the dApp, reconnect, and create a fresh deployment transaction.

## Contract development

Compile directly:

```bash
npm run contract:compile
```

Artifacts go to `artifacts/safematch-v2`. Build syncs proving assets to `public/zk/safematch-v2` automatically:

```bash
npm run build
```

The generated bundle requires `@midnight-ntwrk/compact-runtime@0.16.0`. The browser deployment stack matches the working ProofFolio deployment row: Midnight.js `4.1.1`, ledger-v8 `8.1.0`, and compact-js `2.5.1`.
Compilation is pinned to Compact `0.31.0`. Override with `COMPACT_VERSION=...` only when intentionally upgrading the complete SDK row.

## Routes

- `/` — SafeMatch landing and verification experience
- `/deploy` — 1AM browser-extension deployment flow
