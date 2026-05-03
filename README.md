# 🥷 NINJA MASTER: The Ultimate AI Chess Dojo

<p align="center">
  <img src="./public/images/media__1777807470163.png" width="200" alt="Ninja Master Logo" />
</p>

**Experience a world-class strategic environment.** Ninja Master is a premium, responsive, and feature-rich chess platform designed for the modern grandmaster. Combining industrial cyberpunk aesthetics with high-performance AI, we've built more than just a game—we've built a training ground.

---

## 🌟 Level 4 (Great) Capabilities

Ninja Master isn't just about moving pieces; it's a full-featured product ecosystem:

### 🧠 1. The 4 Ninja Grandmasters (Custom AI)
We integrated a custom heuristic chess engine with four distinct playstyles, each mapped to a legendary grandmaster:
*   **🟣 Donatello (Magnus style):** Positional, safe, and precise.
*   **🔴 Raphael (Kasparov style):** Violent attacking style, prioritizing initiative.
*   **🔵 Leonardo (Fischer style):** Relentless pressure and centralized control.
*   **🟠 Michelangelo (Tal style):** Chaos-driven intuitive sacrifices.

### 🎓 2. AI SENSEI (Game Analysis)
The **Sensei Analysis** engine reviews your matches via PGN input. It identifies blunders, provides centipawn evaluation, and offers a board preview of critical positions to help you improve your game.

### ⚔️ 3. Real-Time Multiplayer
Built on **WebSockets**, our multiplayer system supports seamless room creation and live tactical duels with friends worldwide.

### 🏆 4. Global Leaderboard
A live-tracking system for the Dojo's elite. Rankings include W/L ratios, ELO ratings, and performance streaks to fuel competition.

### 💎 5. Pro Dojo (Monetization Architecture)
A tiered subscription system (Apprentice, Ninja Pro, Grandmaster) with dynamic monthly/yearly billing logic and feature gating for premium AI depth and custom board themes.

---

## 🛠️ Technology Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | [Next.js 14](https://nextjs.org/) (App Router), TypeScript |
| **Styling** | Vanilla CSS (Glassmorphism, Neon UI System) |
| **Logic** | [Chess.js](https://github.com/jhlywa/chess.js), Heuristic Minimax Engine |
| **Real-time** | [Socket.io](https://socket.io/) (Custom Node Server) |
| **Database** | [Prisma ORM](https://www.prisma.io/), SQLite (Production-ready for Postgres) |
| **Icons** | Lucide React |

---

## 🚀 Getting Started

### 1. Installation
```bash
npm install
```

### 2. Launch the Dojo
Because we use custom WebSockets, we run the app through a custom server:
```bash
npm run dev
```
> [!IMPORTANT]
> Always use `npm run dev` (running `server.mjs`). Standard `next dev` will not enable multiplayer features.

### 3. Open in Browser
Visit [http://localhost:3000](http://localhost:3000)

---

## 📱 Responsive for All Gadgets
Ninja Master is fully optimized for all screen sizes:
- **Desktop:** Full immersive grid experience.
- **Tablets:** Stacked layouts for Pro cards and tables.
- **Mobile:** Scaled-down portraits and optimized touch-controls for board interaction.

---

## 🎯 Architecture Decisions
*   **Client-Side Engine:** AI calculations currently run on the main thread for zero-config deployment. For production, we suggest offloading to **Web Workers**.
*   **Database:** Prisma is initialized with **SQLite** for instant "clonability" without requiring external database keys, but the schema is 100% compatible with **PostgreSQL/Supabase**.

---

<p align="center">
  <i>"Choose Ninja Master, Master the chess."</i><br>
  Built with 💚 for the 2026 nFactorial Challenge by Birkhanym Kazhymukhamet.
</p>
