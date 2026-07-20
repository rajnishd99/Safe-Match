# SafeMatch

Privacy-first identity verification UI and Midnight Compact contract. The browser deploy flow targets Midnight **preprod** and uses the **1AM browser extension** for wallet access, proving, balancing, signing, and submission.

## Preprod deploy

Current SafeMatch V2 registry: `8e0308828b5f5ce5ec629f75760dfdb25e7d7de06a65835d00c182fb18966fd7`<br />
[View on Midnight preprod explorer](https://preprod.midnight.network/contract/8e0308828b5f5ce5ec629f75760dfdb25e7d7de06a65835d00c182fb18966fd7)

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

Open [http://localhost:3000/deploy](http://localhost:3000/deploy), connect 1AM, then choose **Deploy SafeMatch V2 contract**. Approve the wallet prompts. The deployed contract address is selected for this browser’s proof flow.

Deployment creates a random owner authorization secret and shows it once in the success card. Copy and store it offline before leaving. It is required by an operator to manage trusted issuers; it never appears on-chain.

The home-page wallet and proof flow is also preprod-only. Connect uses the 1AM extension, checks `networkId === "preprod"`, loads `/zk/safematch-v2/`, invokes the selected Compact proof circuit, asks 1AM to prove and balance it, then submits the transaction. It never displays success from a timer or copies a fake proof string.

Proof generation requires a real credential witness state provisioned by an approved issuer (`secretId`, `dob`, `salt`, and `providerId`). If no such state exists, the UI disables proving and explains what is missing; it never claims the user is verified. This repository does not yet include an issuer onboarding service, so a fresh wallet cannot successfully prove until that issuer flow provisions state and matching commitment is on-chain.

For preprod smoke testing, open `/issuer`, paste the owner secret from `.env`, and issue the synthetic credential. Keep the same browser tab, return to `/`, reconnect 1AM, and choose `25–35`. This demo uses generated values only; it is not identity verification.

The registry protects owner and issuer actions with commitments to private authorization secrets. An issuer must register its provider identifier and authorization commitment with the registry owner, then prove knowledge of its provider secret when issuing or revoking a credential. Do not use the preprod demo with real identity documents.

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
