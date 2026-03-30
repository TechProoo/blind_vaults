# 🔒 Blind Vaults

> A privacy-preserving liquidity pool where swaps, deposits, and reserves remain encrypted until settlement — eliminating MEV entirely.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Network](https://img.shields.io/badge/network-Fhenix%20Testnet-purple)
![FHE](https://img.shields.io/badge/encryption-Fully%20Homomorphic-green)
![Status](https://img.shields.io/badge/status-In%20Development-orange)

---

## The Problem

MEV (Maximal Extractable Value) bots extract **over $500M annually** from DeFi users. On transparent AMMs like Uniswap:

- Pool reserves are fully public
- Pending trades are visible in the mempool
- Bots front-run, sandwich, and extract value before your trade settles

**75% of these losses hit trades under $20,000 — ordinary users pay the price.**

---

## The Solution

Blind Vaults uses **Fully Homomorphic Encryption (FHE)** via Fhenix to keep all pool data encrypted at every step:

- Pool reserves stay hidden
- Swap intents are encrypted until executed
- LP positions remain private
- Fees are computed on encrypted values

Bots see nothing. MEV becomes impossible.

---

## How It Works

| Step | What Happens                                   | Who Sees What                               |
| ---- | ---------------------------------------------- | ------------------------------------------- |
| 1    | User encrypts swap intent (amount in, min out) | Only the user                               |
| 2    | Encrypted intent submitted to contract         | Everyone sees encrypted data only           |
| 3    | FHE computes new reserves on encrypted values  | No one sees raw numbers                     |
| 4    | Contract updates encrypted state               | No one sees raw numbers                     |
| 5    | Settlement emits result event                  | After execution, only final outcome visible |

---

## Key Features

- **Encrypted Reserves** — Pool balances stored and computed in ciphertext
- **Encrypted Swaps** — Trades calculated on hidden data using FHE math ops
- **Encrypted LP Shares** — Position sizes hidden from public view
- **Permit System** — Delegated encrypted transaction support
- **Institutional Support** — Compliance-ready LP onboarding via Privara SDK

---

## Tech Stack

### Fhenix (FHE Layer)

| Component      | Usage                                           |
| -------------- | ----------------------------------------------- |
| `euint256`     | Encrypted reserves, balances, shares            |
| FHE math ops   | `add`, `multiply`, `divide` on encrypted values |
| `Cofhe.sol`    | Core encrypted smart contract library           |
| `@cofhe/sdk`   | Client-side encryption/decryption               |
| `@cofhe/react` | React hooks for wallet integration              |

### Privara (Institutional Layer)

| Component      | Usage                                              |
| -------------- | -------------------------------------------------- |
| Privara SDK    | Institutional LP onboarding with compliance checks |
| Payment Rails  | Private stablecoin flows for LP contributions      |
| Dev Automation | Hardhat setup, contract deployment scripts         |

### Frontend

| Tool                         | Usage         |
| ---------------------------- | ------------- |
| Next.js                      | App framework |
| Tailwind CSS                 | Styling       |
| Claymorphism + Glassmorphism | Design system |
| Space Grotesk + Inter        | Typography    |
| Framer Motion                | Animations    |

---

## Project Structure

```
blind-vaults/
├── contracts/
│   ├── BlindVault.sol          # Core FHE-encrypted AMM
│   ├── EncryptedLP.sol         # LP share management
│   └── interfaces/
├── scripts/
│   ├── deploy.ts               # Hardhat deployment
│   └── test-swap.ts            # CLI swap testing
├── frontend/
│   ├── components/
│   │   ├── SwapCard.tsx        # Encrypted swap UI
│   │   ├── PoolStats.tsx       # TVL, volume, APR display
│   │   └── NavBar.tsx          # Wallet connection
│   └── pages/
├── test/
│   └── BlindVault.test.ts
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js v18+
- A Fhenix-compatible wallet

### Installation

```bash
git clone https://github.com/your-username/blind-vaults
cd blind-vaults
npm install
```

### Environment Setup

```bash
cp .env.example .env
# Add your private key and Fhenix RPC URL
```

### Deploy to Fhenix Testnet

```bash
npx hardhat compile
npx hardhat deploy --network fhenix-testnet
```

### Run the Frontend

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

---

## Development Roadmap

| Wave   | Milestone                               | Prize Target           | Timeline |
| ------ | --------------------------------------- | ---------------------- | -------- |
| Wave 1 | Ideation + Architecture + MVP Prototype | $3,000                 | 8 days   |
| Wave 2 | Basic encrypted swap on Fhenix testnet  | $5,000                 | TBD      |
| Wave 3 | Full liquidity + React UI               | $12,000                | 30 days  |
| Wave 4 | Security review + gas optimization      | $14,000                | 10 days  |
| Wave 5 | Privara integration + mainnet prep      | $14,000 + $2,000 bonus | 10 days  |

---

## Market Opportunity

| Metric                   | Figure          |
| ------------------------ | --------------- |
| DeFi Total Value Locked  | ~$50B+          |
| MEV extracted annually   | $500M+          |
| Institutional crypto AUM | Rapidly growing |

**Target users:** Retail traders, institutional investors, DAOs, protocol treasuries.

**Revenue model:** Pool fees (0.05%–0.3% per swap), premium institutional features, future governance token.

---

## Resources

- [Fhenix Documentation](https://docs.fhenix.io)
- [Cofhe SDK](https://www.npmjs.com/package/@cofhe/sdk)
- [Cofhe React](https://www.npmjs.com/package/@cofhe/react)
- [Privara Docs](https://reineira.xyz/docs)
- [Privara SDK](https://www.npmjs.com/package/@reineira-os/sdk)
- [Dev Toolkit](https://github.com/ReineiraOS/reineira-code)
- [Fhenix Examples](https://github.com/FhenixProtocol/awesome-fhenix)
- [Builder Support (Telegram)](https://t.me/ReineiraOS)
