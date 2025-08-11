# Insomnus - Somnia v1 Mini-Games Hackathon Entry

A high-performance Web3 survival game built for the Somnia Testnet, featuring fast-paced combat, skill progression, and fully on-chain mechanics.

## 🏆 Hackathon Information

**Somnia v1 Mini-Games Hackathon**
- **Timeline:** July 21, 2025 - August 4, 2025
- **Prize Pool:** $5,000 USDC
- **Network:** Somnia Testnet
- **Focus:** Bite-sized sports showdowns, high-stakes betting experiences, and adrenaline-charged mini games

## 🎮 Game Overview

Insomnus is a top-down survival game where players fight waves of enemies, collect experience and gold, upgrade their skills, and survive as long as possible. The game features:

- **Real-time Combat:** Fast-paced action with various enemy types and attack patterns
- **Skill Progression:** RPG-style character development with multiple upgrade paths
- **Web3 Integration:** Full Somnia blockchain integration for achievements and player progression
- **Multiple Biomes:** Beach, Dark Forest, Lava, and Boss Fight environments

## 🚀 How to Play

1. **Connect Wallet:** Use your Web3 wallet to connect to Somnia Testnet
2. **Choose Character:** Select your character and enter the game world
3. **Survive:** Fight waves of enemies using WASD movement and mouse/click to attack
4. **Collect & Upgrade:** Gather XP orbs and gold, then upgrade your skills between waves
5. **Progress:** Unlock achievements and climb the leaderboard

## 🛠 Technical Stack

### Frontend
- **Phaser 3:** Game engine for high-performance 2D graphics
- **React:** Modern UI framework for game interface
- **Vite:** Fast development build tool
- **Ethers.js:** Blockchain interaction library

### Backend
- **AdonisJS:** Node.js framework for API development
- **Prisma:** Type-safe database ORM
- **PostgreSQL:** Primary database
- **Redis:** Caching and session management

### Blockchain
- **Somnia Testnet:** High-performance EVM-compatible L1
- **Smart Contracts:** Achievement NFTs and game mechanics
- **Account Kit:** Wallet integration and user management

## 🏗 Architecture

The game follows a hybrid architecture:
- **Frontend:** Handles game rendering, UI, and user interactions
- **Backend:** Manages player data, leaderboards, and game sessions
- **Blockchain:** Stores achievements, NFTs, and permanent game state

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+
- PostgreSQL
- Redis
- Web3 wallet (MetaMask recommended)

### Frontend Setup
```bash
cd frontend+phaser
npm install
npm run dev
```

### Backend Setup
```bash
cd backend
npm install
npm run dev
```

### Environment Configuration
Configure your `.env` files for both frontend and backend with:
- Somnia Testnet RPC endpoints
- Database connections
- API keys

## 🌐 Somnia Network Integration

This game is built specifically for the Somnia ecosystem:
- **High TPS:** Leverages Somnia's 1.05M+ TPS capability
- **Sub-second Finality:** Real-time blockchain interactions
- **Cost Efficient:** Minimal transaction costs for gameplay
- **Full On-chain:** All game state and achievements stored on Somnia

## 🏅 Achievements

The game features an on-chain achievement system with NFT rewards:
- Combat achievements (kills, survival time)
- Collection achievements (gold, experience)
- Progression achievements (levels, upgrades)
- Special event achievements

---

*Built for the Somnia v1 Mini-Games Hackathon - Showcasing the power of high-performance blockchain gaming*
