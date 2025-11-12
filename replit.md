# Health Emergency Monitor - Blockchain-Verified Healthcare

## Overview

A real-time health monitoring system that detects medical emergencies and records critical events immutably on the Polkadot blockchain. The application monitors patient heart rate data, automatically classifies risk levels (NORMAL, HIGH, CRITICAL), and registers emergency events on the Westend testnet for tamper-proof verification.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Tooling**
- React with TypeScript for type safety
- Vite as the build tool and development server
- React Router (Wouter) for client-side routing
- TanStack Query for server state management and data fetching

**UI Component Strategy**
- Shadcn/UI component library built on Radix UI primitives
- Material Design approach for healthcare monitoring dashboard
- Tailwind CSS for styling with custom design tokens
- Component library includes: Cards, Alerts, Badges, Buttons, Charts, Dialogs, Forms, and Tables

**Design System**
- Typography: Inter (primary), Roboto Mono (metrics)
- Color scheme based on HSL values with CSS variables
- Responsive grid layouts (mobile-first approach)
- Custom spacing primitives and elevation system

### Backend Architecture

**Server Framework**
- Express.js for HTTP server and API routing
- TypeScript throughout for type safety
- Session-based architecture (though authentication not actively used)

**API Design**
- RESTful endpoints for health data and emergency management
- Real-time emergency detection based on heart rate thresholds
- Blockchain integration endpoints for transaction verification
- Stats aggregation endpoints for dashboard metrics

**Core Business Logic**
- Automatic risk classification: CRITICAL (HR > 120 or < 50), HIGH (HR > 100 or < 60), NORMAL (otherwise)
- Emergency events trigger blockchain recording for CRITICAL cases
- SHA-256 hashing of emergency data before blockchain storage
- Transaction ID tracking for immutable verification

### Data Storage

**Database**
- PostgreSQL via Neon serverless
- Drizzle ORM for type-safe database queries
- Connection pooling with @neondatabase/serverless

**Schema Design**
- `users` table: Basic user authentication structure (id, username, password)
- `health_data` table: Time-series health metrics with risk levels and optional blockchain transaction IDs
- `emergencies` table: Critical event log with blockchain verification links

**Key Fields**
- All tables use auto-generated IDs
- Timestamps for temporal tracking
- `txId` fields store Polkadot transaction hashes
- `explorerUrl` provides direct links to blockchain verification

### External Dependencies

**Blockchain Integration**
- Polkadot.js API for Westend testnet connectivity
- WebSocket connection to `wss://westend-rpc.polkadot.io`
- SR25519 keypair cryptography via @polkadot/keyring
- Requires `POLKADOT_SEED` environment variable (12 or 24-word mnemonic)
- Crypto utilities from @polkadot/util-crypto for key generation and signing

**Database Service**
- Neon PostgreSQL (serverless)
- Requires `DATABASE_URL` environment variable
- WebSocket support via `ws` package for Neon's connection protocol

**Development Tools**
- Replit-specific plugins for development banner, cartographer, and error overlay
- Drizzle Kit for database migrations and schema management
- ESBuild for server-side bundling in production

**Testing & Verification**
- Polkadot Westend faucet for testnet tokens (https://faucet.polkadot.io/)
- Polkadot.js Apps for account management and transaction verification
- Test endpoints for blockchain connectivity validation

**Security Considerations**
- Blockchain seed phrase stored as environment variable (testnet only)
- All emergency data hashed before blockchain submission
- No production keys or real funds should be used
- Session secrets required for future authentication features