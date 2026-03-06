# Claude Code Prompt — Olsera Owner App (React Native)

> Feed this entire prompt to Claude Code at the start of a new session.
> It includes project context, design specs, figma descriptions, and step-by-step build instructions.

---

## CONTEXT

You are building **Olsera Owner App** — a React Native mobile application for Indonesian micro-merchant owners (warungs/UMKM). This is a **business visibility companion app**, NOT a POS or banking app.

**Core philosophy:** The owner opens this app 2–3x per day for under 3 minutes to get clarity, safety, connection, confidence, and guidance about their business.

**Reference files in the repo:**
- `CLAUDE.md` — Full architecture, design system, and component specs
- `README.md` — Project overview and setup

---

## DESIGN REFERENCE (From Figma Screenshots)

### Global Header (appears on ALL screens)
```
Background: deep purple #3D2DB5
Height: ~80px (safe area aware)
Title: "Olsera Owner App" — white, 20px Bold, left-aligned
Subtitle: "SmartOps™ with Trustera" — white 70% opacity, 13px, below title
```

### Bottom Tab Bar
```
5 tabs: Hari Ini | Uang | Pelanggan | Tim & Toko | Aksi
Active tab: icon + label in #3D2DB5 purple
Inactive tab: grey #9CA3AF
Background: white, with light top border
Tab icons: Home, Wallet/Card, People, Store/Building, Sparkle-star
```

---

### SCREEN 1: Hari Ini (Tab: Home icon)

**Background:** #F4F6F9

**Component 1 — Hero Sales Card**
```
Background: gradient #4A3FD4 → #3D2DB5 (left to right or top-bottom)
Border radius: 16px
Padding: 20px
Margin: 16px horizontal

Label text: "Total Sales Today" — white, 14px
Value text: "Rp 10.500.000" — white, 36px Bold
Delta row:
  - Up arrow icon: color #2DD4BF (teal-green)
  - Text: "+15% vs yesterday (same time)" — #2DD4BF, 14px
```

**Component 2 — Stats Row (2 cards side by side)**
```
Each card:
  Background: white
  Border radius: 12px
  Padding: 16px
  Width: (screenWidth - 48) / 2

Left card (Transactions):
  Icon: shopping-cart, color #3D2DB5, size 24px in top-left
  Label: "Transactions" — grey #6B7280, 13px
  Value: "85" — #1A1A2E, 24px Bold

Right card (Avg Order):
  Icon: dollar-sign or attach-money, color #3D2DB5
  Label: "Avg Order" — grey
  Value: "Rp 123.500" — dark, 20px Bold
```

**Component 3 — Top Item Card**
```
Background: white, border radius 12px, padding 16px
Left: orange fire icon in peach circle background (#FEF3C7 bg, #F97316 icon)
Right column:
  "Top Item Today" — grey 13px
  "Es Kopi Susu" — dark 18px Bold
  "150 sold" — grey 13px
```

**Component 4 — Operating Mode Card**
```
Background: #EEF2FF (very light lavender)
Border radius: 12px, padding 16px

"Operating Mode Today:" — grey 13px
"Weekend – High Volume" — #3D2DB5 purple 18px Bold
"Rules enforced automatically" — grey 13px
"Powered by SmartOps™" — #3D2DB5 13px (like a link)
```

---

### SCREEN 2: Uang (Tab: Wallet/Card icon)

**Component 1 — Wallet Balance Card**
```
Background: solid #1E8C5E (forest green)
Border radius: 16px, padding: 20px

"My Trustera Wallet" — white 13px
"Rp 5.000.000" — white 36px Bold
Top Up button:
  - Outlined pill, white border, white text
  - Left icon: circle with up-arrow (green tint)
  - Text: "Top Up"
  - Width: auto (fit content), height 40px
"Funds secured via licensed partner" — white 70% opacity 12px
```

**Component 2 — Money On The Way**
```
Background: white, border radius 12px
Left: orange clock icon in yellow circle bg (#FEF9C3 bg)
Title: "Money On The Way" — dark 18px Bold
Subtitle: "You don't need to do anything." — grey 13px

Two rows (label + amount):
  "In Transit (Today)"    |  "Rp 1.000.000" Bold
  "Pending (T+1)"         |  "Rp 2.500.000" Bold
```

**Component 3 — Smart Settlement Active**
```
Background: #EEF2FF (light lavender)
Shield icon (purple stroke) in circle
Title: "Smart Settlement Active" — dark 18px Bold
Body: "Weekend transactions are pooled to optimize fees. 
      Settlement scheduled automatically." — grey 14px
"Optimized by Trustera" — #3D2DB5 13px link style
```

**Component 4 — Upcoming Subscription**
```
Background: white, border radius 12px
Calendar icon in purple circle
Small label: "Upcoming Subscription" — grey 12px
Title: "POS Pro — Toko Kemang" — dark 18px Bold
"Due: 20 Nov" — grey 13px
"Rp 300.000" — #3D2DB5 purple 16px Bold

"Renew Now" button:
  - Full width
  - Background: #3D2DB5 purple
  - Text: white Bold
  - Border radius: 12px
  - Height: 48px
```

---

### SCREEN 3: Pelanggan (Tab: People icon)

**Component 1 — Repeat Rate Hero**
```
Background: solid #7B2FBE (magenta-purple)
Border radius: 16px, padding: 20px

"Repeat Customers This Week" — white 14px
"60%" — white 52px Bold
Delta: up-arrow icon + "from 55%" in #2DD4BF teal
```

**Component 2 — Recent Feedback Section**
```
Section header: "Recent Feedback" — dark 18px Bold, margin top 20px

Feedback Card (white, border radius 12px):
  - Star rating: 5 filled yellow stars OR partial (yellow filled + grey empty)
  - Review text: italic grey "Pelayanannya ramah sekali."
  - Customer: "— Siti" grey 12px
  - For LOW ratings (1-2 stars): left border 3px solid #F59E0B orange
```

**Component 3 — VIP Alert Card**
```
Background: #FFFBEB (light warm yellow)
Border radius: 12px, padding 16px

Left: orange crown icon in golden-yellow circle
"VIP Visit Today" — #D97706 amber/orange, 12px Bold uppercase
Customer name + store: "Doni S. just visited Toko Kemang" — dark 18px Bold
"Customer since 2022 • 150+ visits" — grey 13px
```

---

### SCREEN 4: Tim & Toko (Tab: Store/Building icon)

**Section Title:** "Outlet Health" — dark 22px Bold, padding 16px

**Outlet Card Template:**
```
Background: white, border radius 12px, margin 8px 16px
Padding: 16px

Top row:
  Left: Outlet name — dark 18px Bold
  Right: Status badges (horizontal pill chips)

Status Badge styles:
  Open:   bg #DCFCE7, text #15803D, green dot left — "● Open"
  Closed: bg #F3F4F6, text #6B7280, grey dot — "● Closed"  
  Online: bg #CCFBF1, text #0D9488, wifi icon — "⊙ Online"
  Offline: bg #FEF3C7, text #D97706, wifi-off icon — "⊗ Offline"

Middle row:
  "Manager on Duty: [Name]" — grey 13px

Bottom status bar:
  ALL GOOD (green):
    bg #DCFCE7, green dot, "All systems operational" — #15803D
  
  WARNING (orange):
    bg #FEF3C7, warning circle icon #D97706
    "POS Offline (15 min)" — #D97706 Bold 14px
    "Sales data may be delayed." — #D97706 13px

CLOSED card:
  Entire card slightly greyed (opacity 0.7)
  "Currently closed" — grey
  "● Opens tomorrow at 08:00" — grey dot, small text
```

---

### SCREEN 5: Aksi (Tab: Sparkle/Star icon)

**Header:**
```
Row: sparkle ✦ icon (purple) + "SERA.AI Insights" 22px Bold
Below: "Your personalized insights for today" — grey 14px
Margin bottom: 20px
```

**Insight Card Template (3 cards max):**
```
Background varies by type (see below)
Border radius: 16px, padding 20px

Left: Icon in colored circle (48px circle, icon 24px)
Right column:
  Title: dark 18px Bold
  Body: grey 14px (2-3 lines)
  Category tag: colored small text (13px)

SAFETY card:
  bg: #DCFCE7 (light green)
  icon: checkmark-circle, color #10B981 green, circle bg #A7F3D0
  title: "Settlement Complete"
  tag: "✓ Safety" — #10B981

CONNECTION/INSIGHT card:
  bg: #FEF9C3 (light yellow)  
  icon: lightbulb, color #F59E0B, circle bg #FDE68A
  title: "Customer Insight"
  tag: "💡 Connection" — #D97706

OPPORTUNITY card:
  bg: #EDE9FE (light lavender)
  icon: trending-up arrow, color #7C3AED, circle bg #DDD6FE
  title: "Opportunity"
  tag: "📈 Opportunity" — #7C3AED
```

**Footer disclaimer:**
```
Background: #F9FAFB, border radius 12px, padding 16px
Text: "These insights are generated automatically based on 
your business patterns and customer feedback." — grey 13px, centered
```

---

## BUILD INSTRUCTIONS

### Step 1: Initialize Project

```bash
npx create-expo-app@latest owner-app --template expo-template-blank-typescript
cd owner-app
```

Install dependencies:
```bash
npm install @react-navigation/native @react-navigation/bottom-tabs @react-navigation/stack
npm install react-native-screens react-native-safe-area-context
npm install zustand @tanstack/react-query axios
npm install @react-native-async-storage/async-storage
npm install react-native-vector-icons
npm install expo-linear-gradient expo-notifications expo-secure-store
npx expo install expo-status-bar expo-font expo-splash-screen
```

### Step 2: Set Up Theme

Create `src/theme/colors.ts`, `src/theme/typography.ts`, `src/theme/spacing.ts` exactly matching the design system in `CLAUDE.md`.

### Step 3: Build Shared Components

Build in this order:
1. `AppHeader` — purple header, title + subtitle
2. `Card` — base card with configurable bg, radius, padding
3. `Badge` — status pill (Open/Closed/Online/Offline)
4. `Button` — primary (purple filled) + outlined variants
5. `LoadingSkeleton` — grey animated placeholders matching card shapes

### Step 4: Build Each Panel (Bottom-up)

For each panel, build leaf components first, then compose the screen:

**Hari Ini:**
- `SalesHeroCard` → `StatsRow` → `TopItemCard` → `OperatingModeCard` → `HariIniScreen`

**Uang:**
- `WalletBalanceCard` → `MoneyOnTheWayCard` → `SettlementCard` → `SubscriptionCard` → `UangScreen`

**Pelanggan:**
- `RepeatRateCard` → `FeedbackCard` → `VIPAlertCard` → `PelangganScreen`

**Tim & Toko:**
- `OutletCard` (with all 3 states) → `TimTokoScreen`

**Aksi:**
- `InsightCard` (3 types) → `AksiScreen`

### Step 5: Navigation

```typescript
// MainTabNavigator — bottom tabs
// AuthNavigator — splash + onboarding + login  
// AppNavigator — root, switches between auth and main
```

### Step 6: Mock Data

Create `src/api/__mocks__/index.ts` with realistic data:
- 3 outlets (Toko Kemang, Toko Senayan, Toko PIK)
- Sales: Rp 10.500.000 today, +15% delta
- Wallet: Rp 5.000.000 balance
- 3 SERA.AI insights (1 safety, 1 connection, 1 opportunity)
- 2 feedback entries + 1 VIP

### Step 7: Wire Up Data Flow

Use React Query hooks pattern:
```typescript
// src/hooks/useDashboard.ts
export const useTodaySales = () => useQuery({
  queryKey: ['dashboard', 'today'],
  queryFn: () => dashboardApi.getToday(),
  staleTime: 5 * 60 * 1000, // 5 min
});
```

---

## QUALITY CHECKLIST

Before considering a panel complete:

- [ ] Matches Figma screenshots (colors, spacing, typography)
- [ ] Shows LoadingSkeleton while data loads
- [ ] Shows ErrorState with retry on API failure  
- [ ] Shows EmptyState for merchants with no data yet
- [ ] Works in both light mode (only, for now)
- [ ] Currency formatted as `Rp 10.500.000` (Indonesian dots)
- [ ] Indonesian language labels
- [ ] Safe area insets handled (notch, home indicator)
- [ ] ScrollView wraps content that might overflow

---

## IMPORTANT CONSTRAINTS

1. This is **read-only** (no write operations except Renewal button — which opens a flow)
2. **No POS features** — no transaction entry, no inventory editing
3. **Max 3 SERA.AI insights** per day
4. **Mock data in Phase 1** — don't hardcode API calls that will fail
5. Keep TypeScript strict — no `any` types
6. All IDR amounts use Indonesian format: `Rp 10.500.000` not `Rp 10,500,000`
7. Error messages shown to user must be in **Indonesian**
8. Refer to `CLAUDE.md` in the repo for full design system and component specs
