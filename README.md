# Olsera Owner App

> **Daily Business Companion for Indonesian Micro-Merchant Owners**  
> SmartOps™ with Trustera

---

## What is This?

Owner App is a mobile application (iOS & Android) built with React Native for the owners of businesses using Olsera's POS ecosystem. It is **not** a POS, not a banking app, and not an operations tool. It is a **business visibility layer** — a companion app that an owner opens 2–3 times per day in under 3 minutes.

It answers 5 fundamental questions every owner has:

| Panel | Question |
|-------|----------|
| 🏠 **Hari Ini** | Apa yang terjadi hari ini? *(What's happening today?)* |
| 💳 **Uang** | Apakah uang saya aman? *(Is my money safe?)* |
| 👥 **Pelanggan** | Apakah pelanggan saya senang? *(Are my customers happy?)* |
| 🏪 **Tim & Toko** | Apakah toko berjalan lancar? *(Is my store running smoothly?)* |
| ✨ **Aksi** | 3 hal apa yang perlu saya fokuskan? *(3 things to focus on today?)* |

---

## Screenshots

| Hari Ini | Uang | Pelanggan | Tim & Toko | Aksi |
|----------|------|-----------|------------|------|
| Sales snapshot, top item, operating mode | Trustera wallet, settlement status, renewal | Repeat rate, feedback, VIP visits | Outlet health, manager on duty | SERA.AI daily nudges |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React Native (Expo) |
| Language | TypeScript |
| Navigation | React Navigation v6 |
| State | Zustand |
| Data Fetching | TanStack Query v5 |
| Icons | react-native-vector-icons |
| Notifications | Expo Notifications |
| Testing | Jest + React Native Testing Library |

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Expo CLI: `npm install -g expo-cli`
- iOS: Xcode 14+ (Mac only)
- Android: Android Studio + JDK 17

### Installation

```bash
# Clone the repository
git clone https://github.com/olsera/owner-app.git
cd owner-app

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
# Edit .env with your API keys

# Start development server
npx expo start
```

### Running on Device/Simulator

```bash
# iOS Simulator
npx expo run:ios

# Android Emulator
npx expo run:android

# Expo Go (for quick testing, limited native features)
npx expo start --tunnel
```

### Mock Mode (No API Required)

For Phase 1 development, the app runs entirely on mock data:

```bash
# In .env
APP_ENV=development
USE_MOCK_DATA=true
```

All screens will use realistic Indonesian merchant mock data from `src/api/__mocks__/`.

---

## Project Structure

```
owner-app/
├── src/
│   ├── api/          # API calls + mock data
│   ├── components/   # Reusable UI (grouped by panel)
│   ├── screens/      # Screen-level views
│   ├── navigation/   # React Navigation setup
│   ├── store/        # Zustand global state
│   ├── hooks/        # Custom React Query hooks
│   ├── theme/        # Design system (colors, typography, spacing)
│   ├── utils/        # IDR formatting, date helpers
│   └── types/        # TypeScript type definitions
├── assets/           # Images, fonts
├── __tests__/        # Test files
├── CLAUDE.md         # AI development instructions
└── App.tsx           # Entry point
```

---

## Design System

### Brand Colors

```
Primary:    #3D2DB5  — Deep Purple (header, primary CTA)
Sales:      #4A3FD4  — Blue-Purple (Hari Ini card)
Wallet:     #1E8C5E  — Forest Green (Uang/Trustera)
Customer:   #7B2FBE  — Magenta Purple (Pelanggan)
Background: #F4F6F9  — Light Grey
```

### Key Design Principles
- Cards are the primary UI unit
- Border radius: 16px (large), 12px (small)
- Every panel should be readable in under 60 seconds
- No tables, no data grids, no complex forms
- Indonesian language for all user-facing copy

---

## API Integrations

| Service | Purpose | Status |
|---------|---------|--------|
| Olsera POS API | Sales, transactions, staff, outlets | Phase 2 |
| Trustera Wallet API | Wallet balance, settlement tracking | Phase 2 |
| Billing API | Subscription status, renewal | Phase 2 |
| SERA.AI API | Daily AI nudges (max 3/day) | Phase 2 |

> Phase 1 uses mock data. Real API integration begins in Phase 2.

---

## Development Phases

### Phase 1 — MVP Foundation (Current)
- [ ] Auth flow (Onboarding → OTP Login)
- [ ] All 5 panels with mock data
- [ ] Bottom tab navigation
- [ ] Shared header component
- [ ] Offline-ready architecture
- [ ] Theme/design system

### Phase 2 — Financial & Customer Layer
- [ ] Trustera Wallet integration (Panel 2)
- [ ] Real Olsera POS API (Panels 1, 3, 4)
- [ ] SERA.AI nudges (Panel 5)
- [ ] Subscription renewal flow
- [ ] Push notifications

### Phase 3 — Polish & Launch
- [ ] Performance optimization (cold start <3s)
- [ ] Beta testing with 100 merchants
- [ ] App Store + Google Play submission
- [ ] Multi-outlet support

---

## Key Business Rules

1. **SERA.AI shows max 3 insights per day** — never more
2. **Currency always in IDR with dot-separator**: `Rp 10.500.000` (not `Rp 10,500,000`)
3. **Data freshness**: Warn user if data is >24 hours old
4. **Stale SERA.AI**: Never generate insights on stale data (>24h)
5. **Offline**: App must render last-cached data when offline
6. **No write operations** (Phase 1): App is read-only except Renewal flow

---

## Testing

```bash
# Unit tests
npm test

# With coverage
npm test -- --coverage

# Watch mode
npm test -- --watch
```

---

## Contributing

This project follows the Olsera internal development guidelines. See `CLAUDE.md` for AI-assisted development instructions.

**Branch naming:**
- `feature/panel-hari-ini`
- `fix/wallet-card-display`
- `chore/update-dependencies`

**Commit format:** `feat: add repeat rate card to pelanggan panel`

---

## Product References

- **BRD:** Owner App V2 — Business Requirements Document v2.0 (November 2025)
- **Proposal:** Proposal Product Owner App 2026 v3 (March 2026)
- **Design:** Figma — Olsera Owner App UI Kit

---

## Contact

**Product Owner:** Head of Product — PT Olsera Indonesia Pratama  
**Engineering Lead:** Engineering Division  
**Design:** UI/UX Team  

www.olsera.com
