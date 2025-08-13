# Overview

This is an onchain achievement badge dApp built on Base Sepolia testnet. The application allows users to mint non-transferable NFT badges (soulbound tokens) that represent achievements in their onchain journey. The system features a React frontend with wallet connectivity and a Node.js backend for badge data management.

The project implements a complete Web3 application stack with smart contract integration, database persistence, and a polished user interface for minting and viewing achievement badges.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for development
- **UI Library**: Radix UI components with shadcn/ui design system
- **Styling**: TailwindCSS with custom CSS variables for theming
- **State Management**: TanStack Query for server state, React hooks for local state
- **Routing**: Wouter for lightweight client-side routing
- **Web3 Integration**: Wagmi for Ethereum interactions, supporting multiple wallet connectors (Coinbase Wallet, MetaMask, WalletConnect)

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints for badge and contract management
- **Database Layer**: Drizzle ORM with PostgreSQL support
- **Development**: Memory storage fallback for development/testing

## Smart Contract Integration
- **Network**: Base Sepolia testnet
- **Contract Type**: ERC-721 non-transferable (soulbound) NFT
- **Features**: One badge per address, custom metadata URIs, mint tracking
- **ABI Integration**: Type-safe contract interactions through Wagmi

## Database Schema
- **Badges Table**: Stores minted badge data (tokenId, owner, metadata URI, transaction details)
- **Contract Info Table**: Tracks contract deployment and statistics
- **Migration Support**: Drizzle Kit for schema management and migrations

## Development Tooling
- **Build System**: Vite with React plugin and TypeScript support
- **Code Quality**: TypeScript strict mode, path mapping for clean imports
- **Development Server**: Hot module replacement with Vite dev server
- **Database Management**: Drizzle migrations and schema synchronization

# External Dependencies

## Blockchain Infrastructure
- **Base Sepolia Testnet**: Primary blockchain network for smart contract deployment
- **Neon Database**: Serverless PostgreSQL database with connection pooling
- **IPFS**: Decentralized storage for NFT metadata (referenced in default token URIs)

## Web3 Services
- **WalletConnect**: Cross-platform wallet connectivity protocol
- **Ethereum JSON-RPC**: Blockchain interaction through standard RPC endpoints
- **wagmi/viem**: Ethereum interaction libraries for React applications

## UI/UX Dependencies
- **Radix UI**: Accessible component primitives for complex UI patterns
- **Lucide React**: Icon library with consistent design language
- **Google Fonts**: Inter and JetBrains Mono fonts for typography
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens

## Development Tools
- **Replit Integration**: Development environment integration with runtime error overlay
- **PostCSS**: CSS processing with Tailwind and Autoprefixer plugins
- **ESBuild**: Fast JavaScript/TypeScript bundling for production builds