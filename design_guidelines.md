# Health Emergency Monitoring Dashboard - Design Guidelines

## Design Approach

**Selected Approach:** Design System (Material Design)
**Justification:** Healthcare monitoring dashboard requiring clear information hierarchy, real-time data visualization, and immediate recognition of critical states. Material Design provides robust patterns for data density and status communication.

---

## Core Design Elements

### A. Typography

**Font Family:** Inter (primary), Roboto Mono (data/metrics)

**Hierarchy:**
- Dashboard Title: text-3xl font-bold
- Section Headers: text-xl font-semibold
- Metric Labels: text-sm font-medium uppercase tracking-wide
- Metric Values: text-4xl font-bold (Roboto Mono)
- Body Text: text-base
- Timestamps/Meta: text-xs font-medium

### B. Layout System

**Spacing Primitives:** Tailwind units 2, 4, 6, 8, 12, 16
- Card padding: p-6
- Section gaps: gap-6 or gap-8
- Component margins: mb-4, mb-6
- Inline spacing: space-x-2, space-x-4

**Grid Structure:**
- Main container: max-w-7xl mx-auto px-4
- Dashboard grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Metrics row: grid-cols-2 lg:grid-cols-4 gap-4

---

## Component Library

### Core Dashboard Components

**Status Cards (Critical Health Metrics)**
- Rounded containers (rounded-lg)
- Heart rate display with large typography
- Risk level badge (pill-shaped, uppercase text-xs font-bold)
- Timestamp indicator
- Border treatment for critical states (border-2)

**Emergency Alert Banner**
- Full-width notification bar
- Icon + message + action buttons
- Dismissible or persistent based on severity
- Prominent placement at top of dashboard

**Blockchain Transaction Cards**
- Transaction ID display (monospace font)
- Explorer link button
- Timestamp
- Hash preview (truncated with ellipsis)
- Status indicator

**Health Data Table**
- Striped rows for readability
- Sortable columns
- Risk level indicator column
- Responsive: card layout on mobile, table on desktop

### Navigation

**Top Navigation Bar**
- Logo/Brand area
- Quick status indicators (connection status, last sync)
- User menu/settings
- Height: h-16
- Sticky positioning: sticky top-0

**Sidebar (Optional for extended features)**
- Dashboard, Emergencies, History, Settings navigation
- Collapsible on mobile
- Icon + label pattern
- Width: w-64

### Data Visualization

**Real-time Heart Rate Monitor**
- Large metric display card
- Trend indicator (arrow up/down)
- Mini sparkline or live graph
- Last updated timestamp

**Emergency Timeline**
- Vertical timeline component
- Event cards with transaction links
- Date separators
- Infinite scroll or pagination

**Statistics Dashboard**
- Metric cards in grid layout
- Icon + label + value pattern
- Comparison indicators (vs previous period)

---

## Page Layouts

### Main Dashboard View

**Structure:**
```
- Top Alert Bar (if active emergency)
- Navigation Header
- Hero Stats Row (3-4 large metric cards)
- Emergency Status Card (prominent)
- Recent Activity Grid
- Blockchain Transactions Section
```

**Key Sections:**
1. **Live Metrics Panel** (top priority)
   - Current heart rate (hero display)
   - Risk level status
   - Connection status to Polkadot

2. **Emergency Detection Panel**
   - Real-time alert display
   - Emergency trigger history
   - Quick action buttons (simulate, view all)

3. **Blockchain Verification Section**
   - Recent transactions list
   - Transaction ID with copy function
   - Explorer links
   - Hash verification status

### Emergency History Page

**Layout:**
- Filter bar (date range, risk level)
- Emergency cards in reverse chronological order
- Each card shows: timestamp, HR value, risk level, TX ID, explorer link
- Pagination or infinite scroll

---

## State Management & Feedback

**Loading States**
- Skeleton screens for data cards
- Shimmer effect on loading
- Spinner for blockchain operations

**Empty States**
- Illustration + message
- Call to action (e.g., "No emergencies detected")
- Helper text for new users

**Error States**
- Alert boxes with icon
- Error message with retry action
- Fallback UI if blockchain connection fails

**Success States**
- Toast notifications for successful operations
- Checkmark animations
- Transaction confirmation feedback

---

## Interactive Elements

**Buttons**
- Primary action: px-6 py-3 rounded-lg font-medium
- Secondary: outlined style
- Icon buttons: p-2 rounded-full
- Danger actions: specific styling for emergency-related actions

**Links**
- Underline on hover
- External link icon for explorer URLs
- Distinct treatment for transaction IDs (monospace, copyable)

**Status Badges**
- Pill-shaped: rounded-full px-3 py-1 text-xs font-bold
- CRITICAL, HIGH, NORMAL states with distinct visual weight
- Border variants for emphasis

---

## Responsive Behavior

**Breakpoints:**
- Mobile: Single column, stacked cards
- Tablet (md): 2-column grid where appropriate
- Desktop (lg): 3-4 column layouts for metrics

**Mobile Optimizations:**
- Hamburger menu for navigation
- Full-width cards
- Simplified metric displays
- Bottom action bar for critical actions

---

## Accessibility & Usability

**Critical Requirements:**
- High contrast for all text (WCAG AA minimum)
- Clear focus indicators on all interactive elements
- Keyboard navigation support
- Screen reader labels for status indicators
- Auto-refresh with pause option for accessibility

**Healthcare-Specific:**
- Large, readable metric displays
- Clear critical state differentiation (not relying on color alone)
- Immediate alert visibility
- Consistent placement of emergency information

---

## Animations (Minimal Use)

**Permitted Animations:**
- Live pulse indicator on active monitoring
- Smooth transitions for alerts appearing (fade in)
- Loading state animations
- Toast notification slide-ins

**Avoid:**
- Distracting effects during critical alerts
- Auto-playing background animations
- Heavy transitions that delay information display

---

## Professional Healthcare Aesthetic

- Clean, clinical interface
- Generous whitespace for clarity
- Professional sans-serif typography
- Card-based organization
- Subtle shadows for depth (shadow-sm, shadow-md)
- Rounded corners (rounded-lg) for approachability
- Trust indicators (blockchain verified badge, connection status)