# CLAUDE.md — Olsera Owner App

## Project Overview

**Olsera Owner App** is a React Native mobile application (iOS & Android) for Indonesian micro-merchant owners. It is a **business visibility layer**, not a POS or banking app. Core philosophy: owners open this app 2–3x/day in under 3 minutes to get clarity, safety, connection, confidence, and guidance about their business.

**Tagline:** SmartOps™ with Trustera

---

## Architecture

### Tech Stack
- **Framework:** React Native (Expo SDK 51+ or bare workflow)
- **Navigation:** React Navigation v6 (Bottom Tab + Stack)
- **State Management:** Zustand
- **Data Fetching:** React Query (TanStack Query v5)
- **UI Components:** Custom components (no heavy UI library — design is custom per Figma)
- **Styling:** StyleSheet (no Tailwind; custom design system)
- **Icons:** react-native-vector-icons (MaterialCommunityIcons + Feather)
- **Push Notifications:** Expo Notifications / OneSignal
- **Storage:** AsyncStorage (for auth tokens, preferences)
- **HTTP Client:** Axios
- **Charts:** react-native-svg + victory-native (for sparklines)
- **Testing:** Jest + React Native Testing Library

### API Integrations
- **Olsera POS API** — sales data, transactions, inventory, staff
- **Trustera Wallet API** (via DOKU) — wallet balance, settlement status, top-up
- **Billing API** — subscription status, renewal flow
- **SERA.AI API** — 3 personalized daily nudges

---

## Design System

### Colors
```
Primary Purple:  #3D2DB5  (header, primary CTA, active tab)
Panel Blue:      #4A3FD4  (Hari Ini card background)
Panel Green:     #1E8C5E  (Uang wallet card)
Panel Purple:    #7B2FBE  (Pelanggan card)
Accent Teal:     #2DD4BF  (positive delta indicators)
Background:      #F4F6F9  (app background)
Surface:         #FFFFFF  (card background)
Text Primary:    #1A1A2E
Text Secondary:  #6B7280
Text Muted:      #9CA3AF
Border:          #E5E7EB
Success:         #10B981
Warning:         #F59E0B
Error:           #EF4444
```

### Typography
```
Display Large:  SF Pro Display / Roboto Bold, 32px
Display Medium: 24px Bold
Heading:        18px SemiBold
Body Large:     16px Regular
Body:           14px Regular
Caption:        12px Regular
```

### Spacing Scale
```
xs: 4, sm: 8, md: 16, lg: 24, xl: 32, 2xl: 48
```

### Card Styles
- Border radius: 16px (large cards), 12px (small cards)
- Shadow: `elevation: 2` (Android), `shadowOpacity: 0.08` (iOS)
- Padding: 20px standard

---

## 5-Panel Navigation System

```
Bottom Tab Navigator:
├── Hari Ini     (Home icon)      — Today's snapshot
├── Uang         (Wallet icon)    — Money / Trustera
├── Pelanggan    (Users icon)     — Customers
├── Tim & Toko   (Store icon)     — Team & Store
└── Aksi         (Sparkle icon)   — SERA.AI Insights
```

---

## Screen-by-Screen Specification

### Global Header (All Screens)
```
Background: #3D2DB5 (deep purple)
Title: "Olsera Owner App" — white, 20px Bold
Subtitle: "SmartOps™ with Trustera" — white, 13px Regular, 70% opacity
Height: ~80px (safe area aware)
```

---

### Panel 1: Hari Ini (Today)

**Purpose:** Answer "Apa yang terjadi hari ini?"

**Components:**
1. **Hero Sales Card** (blue-purple gradient `#4A3FD4 → #3D2DB5`)
   - Label: "Total Sales Today" — white, 14px
   - Amount: "Rp 10.500.000" — white, 36px Bold
   - Delta: "+15% vs yesterday (same time)" — teal `#2DD4BF`, 14px with up arrow icon

2. **Stats Row** (2 equal cards side by side)
   - Left: Shopping cart icon (purple), "Transactions", value in bold
   - Right: Dollar icon (purple), "Avg Order", value in bold

3. **Top Item Card** (white card, orange fire icon with circle bg)
   - Label: "Top Item Today"
   - Item name: Bold 18px
   - Count: "150 sold" — muted

4. **Operating Mode Card** (light blue-grey bg `#EEF2FF`)
   - "Operating Mode Today:" — grey label
   - Mode name: `#3D2DB5` Bold (e.g., "Weekend – High Volume")
   - "Rules enforced automatically" — muted
   - "Powered by SmartOps™" — purple link style

**Data source:** Olsera POS API → `/api/v1/dashboard/today`

---

### Panel 2: Uang (Money)

**Purpose:** Answer "Apakah uang saya aman?"

**Components:**
1. **Wallet Balance Card** (solid green `#1E8C5E`)
   - "My Trustera Wallet" — white 13px
   - Balance: "Rp 5.000.000" — white 36px Bold
   - Top Up button (outlined white pill)
   - "Funds secured via licensed partner" — white 70% opacity

2. **Money On The Way Card** (white, orange clock icon)
   - Title: "Money On The Way"
   - Subtitle: "You don't need to do anything."
   - Row: "In Transit (Today)" + amount bold
   - Row: "Pending (T+1)" + amount bold

3. **Smart Settlement Card** (light lavender bg `#EEF2FF`)
   - Shield icon (purple)
   - "Smart Settlement Active"
   - Description text
   - "Optimized by Trustera" — purple link

4. **Upcoming Subscription Card** (white, calendar icon purple)
   - Label: "Upcoming Subscription"
   - Name: "POS Pro — Toko Kemang"
   - Due date + amount in purple
   - "Renew Now" — full-width purple CTA button

**Data source:** Trustera Wallet API → `/api/v1/wallet/balance`, `/api/v1/settlement/status`

---

### Panel 3: Pelanggan (Customers)

**Purpose:** Answer "Apakah pelanggan saya senang?"

**Components:**
1. **Repeat Rate Hero Card** (solid magenta/purple `#7B2FBE`)
   - "Repeat Customers This Week" — white 14px
   - Percentage: "60%" — white 48px Bold
   - Delta: "↑ from 55%" — teal with arrow

2. **Recent Feedback Section**
   - Section title: "Recent Feedback" — 18px Bold
   - Feedback cards: star rating (filled/empty stars, yellow), review text quoted, customer name `— Name`
   - Low rating cards: orange border left `#F59E0B`

3. **VIP Visit Alert Card** (light yellow bg `#FFFBEB`)
   - Orange crown icon in circle
   - "VIP Visit Today" — orange-gold label
   - Customer name + store: bold 18px
   - "Customer since 2022 • 150+ visits" — muted

**Data source:** Olsera API → `/api/v1/customers/insights`

---

### Panel 4: Tim & Toko (Team & Store)

**Purpose:** Answer "Apakah toko berjalan lancar?"

**Components:**
1. **Section Title:** "Outlet Health" — 22px Bold

2. **Outlet Cards** (one per outlet)
   - Outlet name: Bold 18px
   - Status badges row:
     - Open: green pill `#10B981` bg-light + dot
     - Closed: grey pill
     - Online: teal pill with wifi icon
     - Offline: orange pill with wifi-off icon
   - "Manager on Duty: [Name]" — muted
   - Status row:
     - All good: green dot + "All systems operational" on green-light bg
     - Issue: orange exclamation + "POS Offline (15 min)" + subtitle on orange-light bg

**States:**
- OPEN + ONLINE + All Good → clean white card
- OPEN + OFFLINE → orange-bordered card with warning
- CLOSED → greyed out card, "Opens tomorrow at HH:MM"

**Data source:** Olsera API → `/api/v1/stores/health`

---

### Panel 5: Aksi (SERA.AI Insights)

**Purpose:** Answer "3 hal apa yang perlu saya fokuskan?"

**Components:**
1. **Header Row**
   - Sparkle ✦ icon (purple)
   - "SERA.AI Insights" — 22px Bold
   - "Your personalized insights for today" — muted 14px

2. **Insight Cards** (max 3 per day)
   - Each card has: icon in colored circle, bold title, body text, category tag

   **Card Types & Colors:**
   - Safety (green bg `#DCFCE7`): green checkmark, "Settlement Complete"
   - Connection (yellow bg `#FEF9C3`): yellow lightbulb, "Customer Insight"
   - Opportunity (lavender bg `#EDE9FE`): purple trend arrow, "Opportunity"

3. **Footer Disclaimer** (light grey card at bottom)
   - "These insights are generated automatically based on your business patterns and customer feedback."

**Data source:** SERA.AI API → `/api/v1/sera/insights/today`

---

## Authentication Flow

```
Stack Navigator (unauthenticated):
├── SplashScreen       — logo + loading
├── OnboardingScreen   — value prop slides (3 screens)
├── LoginScreen        — phone number + OTP
└── (BiometricScreen)  — optional after first login

Stack Navigator (authenticated):
└── MainTabNavigator   — 5-panel bottom tabs
    └── (nested stacks per panel for drill-down)
```

### Auth Storage
- JWT token → AsyncStorage `@owner_app/token`
- Merchant profile → AsyncStorage `@owner_app/merchant`
- Biometric preference → AsyncStorage `@owner_app/biometric`

---

## Folder Structure

```
owner-app/
├── src/
│   ├── api/                    # API layer
│   │   ├── client.ts           # Axios instance + interceptors
│   │   ├── endpoints.ts        # API endpoint constants
│   │   ├── dashboard.ts        # Hari Ini API
│   │   ├── wallet.ts           # Uang/Trustera API
│   │   ├── customers.ts        # Pelanggan API
│   │   ├── stores.ts           # Tim & Toko API
│   │   └── sera.ts             # SERA.AI API
│   ├── components/             # Reusable UI components
│   │   ├── common/
│   │   │   ├── AppHeader.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Button.tsx
│   │   │   ├── LoadingSkeleton.tsx
│   │   │   ├── ErrorState.tsx
│   │   │   └── EmptyState.tsx
│   │   ├── hari-ini/
│   │   │   ├── SalesHeroCard.tsx
│   │   │   ├── StatsRow.tsx
│   │   │   ├── TopItemCard.tsx
│   │   │   └── OperatingModeCard.tsx
│   │   ├── uang/
│   │   │   ├── WalletBalanceCard.tsx
│   │   │   ├── MoneyOnTheWayCard.tsx
│   │   │   ├── SettlementCard.tsx
│   │   │   └── SubscriptionCard.tsx
│   │   ├── pelanggan/
│   │   │   ├── RepeatRateCard.tsx
│   │   │   ├── FeedbackCard.tsx
│   │   │   └── VIPAlertCard.tsx
│   │   ├── tim-toko/
│   │   │   └── OutletCard.tsx
│   │   └── aksi/
│   │       └── InsightCard.tsx
│   ├── screens/                # Screen-level components
│   │   ├── auth/
│   │   │   ├── SplashScreen.tsx
│   │   │   ├── OnboardingScreen.tsx
│   │   │   └── LoginScreen.tsx
│   │   ├── HariIniScreen.tsx
│   │   ├── UangScreen.tsx
│   │   ├── PelangganScreen.tsx
│   │   ├── TimTokoScreen.tsx
│   │   └── AksiScreen.tsx
│   ├── navigation/
│   │   ├── AppNavigator.tsx    # Root navigator
│   │   ├── AuthNavigator.tsx
│   │   └── MainTabNavigator.tsx
│   ├── store/                  # Zustand stores
│   │   ├── authStore.ts
│   │   ├── merchantStore.ts
│   │   └── notificationStore.ts
│   ├── hooks/                  # Custom React hooks
│   │   ├── useDashboard.ts
│   │   ├── useWallet.ts
│   │   ├── useCustomers.ts
│   │   ├── useStores.ts
│   │   └── useSeraInsights.ts
│   ├── theme/                  # Design system
│   │   ├── colors.ts
│   │   ├── typography.ts
│   │   ├── spacing.ts
│   │   └── index.ts
│   ├── utils/
│   │   ├── currency.ts         # IDR formatting (Rp 10.500.000)
│   │   ├── date.ts             # Indonesian date formatting
│   │   └── storage.ts          # AsyncStorage helpers
│   └── types/
│       ├── api.types.ts
│       ├── navigation.types.ts
│       └── domain.types.ts
├── assets/
│   ├── images/
│   │   └── logo.png
│   └── fonts/
├── __tests__/
├── app.json
├── App.tsx
├── babel.config.js
├── tsconfig.json
├── package.json
├── .env.example
├── CLAUDE.md                   # This file
└── README.md
```

---

## Key Conventions

### Currency Formatting (IDR)
```typescript
// Always use Indonesian dot-separator format
// Rp 10.500.000 (NOT Rp 10,500,000)
const formatIDR = (amount: number): string => {
  return `Rp ${amount.toLocaleString('id-ID')}`;
};
```

### API Response Pattern
All API responses follow:
```typescript
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: string;
}
```

### Error Handling
- Network errors → show `ErrorState` component with retry button
- Stale data (>24h) → show `DataFreshnessWarning` banner
- Auth expired → redirect to LoginScreen, clear AsyncStorage

### Loading States
- Always use `LoadingSkeleton` components that match the actual card shape
- Never show blank screens; skeleton should match card dimensions exactly

### Offline Support
- Cache last successful API response with React Query `staleTime: 5 * 60 * 1000`
- Show "Data from X minutes ago" badge when offline
- Core panels (Hari Ini, Tim & Toko) must render from cache when offline

---

## Mock Data (for development)

Use `src/api/__mocks__/` directory with realistic Indonesian merchant data:
- Merchant name: "Toko Kemang", "Toko Senayan", "Toko PIK"
- Customer names: Siti, Budi, Doni, Rina, Ahmad
- Products: "Es Kopi Susu", "Croissant", "Nasi Goreng"
- Sales range: Rp 5.000.000 – Rp 25.000.000/day

---

## Environment Variables (.env)
```
API_BASE_URL=https://api.olsera.com/v1
TRUSTERA_API_URL=https://api.trustera.id/v1
SERA_AI_URL=https://api.sera.ai/v1
ONESIGNAL_APP_ID=
SENTRY_DSN=
APP_ENV=development
```

---

## Do's and Don'ts

### DO
- Keep screens glanceable — owner reads in <3 min
- Use Indonesian language for all user-facing labels
- Show loading skeletons that match card shapes
- Handle empty states gracefully (no data yet for new merchants)
- Support multi-outlet (merchant may have 1–10 outlets)
- Animate number changes (sales counter updates)

### DON'T
- Add POS/transaction entry features — this is READ-ONLY visibility
- Add complex forms or multi-step flows (except renewal)
- Use "Warning!", "Critical!", "Failure!" in SERA.AI copy — use encouraging language
- Show raw API errors to users — always show human-readable messages in Indonesian
- Build features outside the 5-panel scope without explicit approval

---

## Current Build Scope (Phase 1 MVP)

Focus on these screens first:
1. ✅ SplashScreen + OnboardingScreen (3 slides)
2. ✅ LoginScreen (phone + OTP)
3. ✅ HariIniScreen — all 4 components
4. ✅ UangScreen — all 4 components  
5. ✅ PelangganScreen — all 3 components
6. ✅ TimTokoScreen — outlet list
7. ✅ AksiScreen — 3 insight cards
8. ✅ MainTabNavigator with active state
9. ✅ AppHeader (shared)
10. ✅ Mock data mode (no real API needed for Phase 1)

Phase 2+ (Trustera wallet integration, real API, SERA.AI) comes later.
