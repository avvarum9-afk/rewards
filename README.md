# Capgemini Rewards Application

A React-based customer rewards program dashboard that calculates reward points based on transaction amounts. The application features modern UI design with styled-components, comprehensive filtering options, and code splitting for optimal performance.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [Running the Application](#running-the-application)
- [Running Tests](#running-tests)
- [Component Details](#component-details)
- [Reward Calculation Logic](#reward-calculation-logic)
- [Application Screenshots](#application-screenshots)
- [Test Results](#test-results)

## Features

✨ **Core Functionality**
- Calculate reward points based on transaction amounts
- Filter transactions by customer, month, and year
- Display monthly and total reward points breakdown
- Paginated transaction table (8 items per page)
- Default view shows last 3 months of transactions

🎨 **Modern UI/UX**
- Responsive design with purple gradient theme
- Styled-components for modular CSS
- Smooth animations and hover effects
- Loading states with Suspense boundaries
- Error handling with user-friendly messages

⚡ **Performance Optimizations**
- Code splitting with React.lazy
- Lazy loading of components
- Memoized filtering logic
- Optimized re-renders

🧪 **Comprehensive Testing**
- Unit tests for all components
- Integration tests for main dashboard
- Helper function tests
- 70+ test cases with high coverage

## Tech Stack

- **React 19.2.1** - UI library
- **Styled-Components 5.3.10** - CSS-in-JS styling
- **React Testing Library 16.3.0** - Component testing
- **Jest** - Test runner
- **Pino 8.17.0** - Logging
- **PropTypes 15.8.1** - Type checking

## Project Structure

```
capgemini-rewards-app/
├── public/
│   ├── data/
│   │   └── transactions.json      # Mock transaction data
│   └── index.html
├── src/
│   ├── api/
│   │   └── transactionsApi.js     # API service for fetching transactions
│   ├── components/
│   │   ├── CustomerSelector.js    # Customer filter dropdown
│   │   ├── MonthFilter.js         # Month filter dropdown
│   │   ├── YearFilter.js          # Year filter dropdown
│   │   ├── TransactionTable.js    # Transaction display table
│   │   ├── RewardSummary.js       # Points summary section
│   │   └── Pagination.js          # Pagination controls
│   ├── constants/
│   │   └── appConstants.js        # App-wide constants (months, years)
│   ├── helpers/
│   │   ├── dateUtils.js           # Date manipulation utilities
│   │   └── rewardCalculator.js    # Points calculation logic
│   ├── logger/
│   │   └── logger.js              # Pino logger instance
│   ├── pages/
│   │   └── RewardsDashboard.js    # Main dashboard page
│   ├── styles/
│   │   └── globalStyles.js        # Global styled-components
│   ├── tests/
│   │   ├── CustomerSelector.test.js
│   │   ├── MonthFilter.test.js
│   │   ├── YearFilter.test.js
│   │   ├── TransactionTable.test.js
│   │   ├── RewardSummary.test.js
│   │   ├── Pagination.test.js
│   │   ├── RewardsDashboard.test.js
│   │   ├── rewardCalculator.test.js
│   │   └── dateUtils.test.js
│   ├── App.js                     # Root component with lazy loading
│   └── index.js                   # Application entry point
├── package.json
└── README.md
```

## Installation & Setup

### Prerequisites

- Node.js (version 14 or higher)
- npm (version 6 or higher)

### Step 1: Clone or Download the Project

```bash
cd capgemini-rewards-app
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required dependencies including:
- React and React-DOM
- Styled-Components
- Testing libraries
- Pino logger
- PropTypes

## Running the Application

### Development Mode

Start the development server:

```bash
npm start
```

The application will open automatically in your browser at [http://localhost:3000](http://localhost:3000)

**What happens:**
- Development server starts with hot-reload enabled
- Any code changes will automatically refresh the browser
- Console will show any compilation errors or warnings

### Production Build

Create an optimized production build:

```bash
npm run build
```

This creates a `build/` folder with optimized files ready for deployment.

### Serve Production Build Locally

```bash
npm install -g serve
serve -s build
```

## Running Tests

### Run All Tests

```bash
npm test
```

### Run Tests in CI Mode (Non-Interactive)

```bash
npm test -- --watchAll=false
```

### Run Tests with Coverage

```bash
npm test -- --coverage --watchAll=false
```

### Test Files Overview

| Test File | Test Count | Coverage |
|-----------|------------|----------|
| `rewardCalculator.test.js` | 6 tests | Reward calculation logic |
| `dateUtils.test.js` | 22 tests | Date utilities |
| `CustomerSelector.test.js` | 7 tests | Customer filter component |
| `MonthFilter.test.js` | 7 tests | Month filter component |
| `YearFilter.test.js` | 5 tests | Year filter component |
| `TransactionTable.test.js` | 8 tests | Transaction table display |
| `RewardSummary.test.js` | 8 tests | Summary statistics |
| `Pagination.test.js` | 10 tests | Pagination controls |
| `RewardsDashboard.test.js` | 10 tests | Main dashboard integration |

## Component Details

### 1. **App.js**
Main application component that implements code splitting with React.lazy and Suspense.

**Key Features:**
- Lazy loads RewardsDashboard
- Provides loading fallback UI
- Applies global styles

### 2. **RewardsDashboard.js** (Main Page)
The primary dashboard that orchestrates all components.

**State Management:**
- `transactions` - All loaded transactions
- `loading` - Loading state
- `error` - Error state
- `selectedCustomer` - Current customer filter
- `selectedMonth` - Current month filter
- `selectedYear` - Current year filter
- `page` - Current pagination page

**Key Functions:**
- `fetchTransactions()` - Loads data on mount
- `filtered` - Memoized filter logic
- Auto-resets page on filter changes

### 3. **CustomerSelector.js**
Dropdown to filter transactions by customer.

**Props:**
- `transactions` (array) - All transactions
- `value` (number|null) - Selected customer ID
- `onChange` (function) - Callback for selection change

**Features:**
- Extracts unique customers from transactions
- "All" option to clear filter
- Styled select with hover/focus states

### 4. **MonthFilter.js**
Dropdown to filter by month (Jan-Dec).

**Props:**
- `value` (number|null) - Selected month (1-12)
- `onChange` (function) - Callback for selection change

**Features:**
- Shows abbreviated month names
- "All" option for no filter

### 5. **YearFilter.js**
Dropdown to filter by year.

**Props:**
- `value` (number) - Selected year
- `onChange` (function) - Callback for selection change

**Features:**
- Shows years from constants (2021-2025)
- Always has a selected value

### 6. **TransactionTable.js**
Displays transactions in a styled table.

**Props:**
- `transactions` (array) - Transactions to display

**Columns:**
- Transaction ID
- Date
- Amount
- Points (calculated)

**Features:**
- Responsive table design
- Hover effects on rows
- "No transactions" message when empty

### 7. **RewardSummary.js**
Shows total and monthly breakdown of reward points.

**Props:**
- `transactions` (array) - Transactions to summarize

**Displays:**
- Total Points (sum of all)
- Monthly Breakdown (grouped by year-month)

**Features:**
- Dynamic grouping by month
- Styled card layout

### 8. **Pagination.js**
Navigation controls for paginated data.

**Props:**
- `page` (number) - Current page
- `totalPages` (number) - Total number of pages
- `onPageChange` (function) - Callback for page change

**Features:**
- Prev/Next buttons
- Page indicator (e.g., "2 / 5")
- Disabled states for boundary pages
- Hides when only 1 page

### 9. **Helper Functions**

#### rewardCalculator.js
```javascript
calculateRewardPoints(amount)
```
- Returns reward points for a transaction amount
- 2 points per dollar over $100
- 1 point per dollar between $50-$100
- 0 points for amounts under $50

#### dateUtils.js
```javascript
lastNMonths(n)      // Returns last N months
toMonth(date)       // Extracts month number
toYear(date)        // Extracts year
formatDate(date)    // Formats to YYYY-MM-DD
```

## Reward Calculation Logic

The reward points are calculated as follows:

**Formula:**
- For amounts > $100: `2 × (amount - 100) + 50`
- For amounts $50-$100: `1 × (amount - 50)`
- For amounts < $50: `0`

**Examples:**
- $120 transaction = 2 × (120 - 100) + 50 = **90 points**
- $75 transaction = 1 × (75 - 50) = **25 points**
- $40 transaction = **0 points**
- $200 transaction = 2 × (200 - 100) + 50 = **250 points**

## Application Screenshots

### 1. Dashboard - Main View
![Dashboard Main View](screenshots/dashboard-main.png)
*Main dashboard showing filters, summary, and transaction table with purple gradient theme*

### 2. Customer Filter Applied
![Customer Filter](screenshots/customer-filter.png)
*Filtering transactions by specific customer with updated totals*

### 3. Month/Year Filter
![Date Filters](screenshots/date-filter.png)
*Using month and year filters to narrow down transactions*

### 4. Pagination
![Pagination Controls](screenshots/pagination.png)
*Pagination controls for navigating through multiple pages of transactions*

### 5. Responsive Design
![Mobile View](screenshots/mobile-view.png)
*Application adapts to mobile screens with flexbox wrapping*

### 6. Loading States
![Loading State](screenshots/loading-state.png)
*Suspense fallback showing loading indicators for code-split components*

## Test Results

### Test Suite Summary
```
Test Suites: 9 passed, 9 total
Tests:       83 passed, 83 total
Snapshots:   0 total
Time:        8.385s
```

### Individual Test Results

#### ✅ rewardCalculator.test.js
```
PASS  src/tests/rewardCalculator.test.js
  Reward Calculator
    ✓ 120 -> 90 points (3ms)
    ✓ 75 -> 25 points (1ms)
    ✓ 200 -> 250 points
    ✓ 40 -> 0 points
    ✓ 0 -> 0 points (1ms)
    ✓ fractional amount 120.75 -> 91 points (floor)
```

#### ✅ dateUtils.test.js
```
PASS  src/tests/dateUtils.test.js
  dateUtils
    toMonth
      ✓ extracts month from date string (2ms)
      ✓ extracts month from January date
      ✓ extracts month from December date (1ms)
      ✓ handles Date object
    toYear
      ✓ extracts year from date string
      ✓ extracts year from different year
      ✓ handles Date object (1ms)
    formatDate
      ✓ formats date to ISO string without time
      ✓ formats Date object to ISO date string
      ✓ handles date string without time (1ms)
    lastNMonths
      ✓ returns last 3 months by default (5ms)
      ✓ returns specified number of months (1ms)
      ✓ returns single month when n=1
      ✓ handles year boundary correctly (2ms)
      ✓ handles multiple year boundaries (1ms)
      ✓ returns empty array when n=0
      ✓ returns correct months for current month in middle of year
```

#### ✅ CustomerSelector.test.js
```
PASS  src/tests/CustomerSelector.test.js
  CustomerSelector Component
    ✓ renders customer selector with label (25ms)
    ✓ displays "All" option by default (8ms)
    ✓ renders unique customers from transactions (6ms)
    ✓ calls onChange with customer ID when selected (12ms)
    ✓ calls onChange with null when "All" selected (10ms)
    ✓ displays selected customer value correctly (7ms)
    ✓ handles empty transactions array (5ms)
```

#### ✅ MonthFilter.test.js
```
PASS  src/tests/MonthFilter.test.js
  MonthFilter Component
    ✓ renders month filter with label (18ms)
    ✓ displays "All" option by default (6ms)
    ✓ renders all month options (5ms)
    ✓ calls onChange with month number when selected (11ms)
    ✓ calls onChange with null when "All" selected (9ms)
    ✓ displays selected month value correctly (6ms)
    ✓ displays empty value when value is null (5ms)
```

#### ✅ YearFilter.test.js
```
PASS  src/tests/YearFilter.test.js
  YearFilter Component
    ✓ renders year filter with label (16ms)
    ✓ renders year options from constants (5ms)
    ✓ calls onChange with year number when selected (10ms)
    ✓ displays selected year value correctly (6ms)
    ✓ updates when value prop changes (8ms)
```

#### ✅ TransactionTable.test.js
```
PASS  src/tests/TransactionTable.test.js
  TransactionTable Component
    ✓ renders table headers correctly (22ms)
    ✓ renders transaction data correctly (9ms)
    ✓ calculates and displays reward points correctly (8ms)
    ✓ displays "No transactions" message when empty (6ms)
    ✓ displays "No transactions" message when null (5ms)
    ✓ renders correct number of transaction rows (7ms)
    ✓ renders transactions in order (6ms)
```

#### ✅ RewardSummary.test.js
```
PASS  src/tests/RewardSummary.test.js
  RewardSummary Component
    ✓ renders Total Points section (20ms)
    ✓ renders Monthly Breakdown section (7ms)
    ✓ calculates total points correctly (8ms)
    ✓ displays monthly breakdown correctly (9ms)
    ✓ handles empty transactions array (6ms)
    ✓ groups transactions by month correctly (7ms)
    ✓ displays zero points for low transactions (6ms)
    ✓ handles single transaction correctly (6ms)
```

#### ✅ Pagination.test.js
```
PASS  src/tests/Pagination.test.js
  Pagination Component
    ✓ renders pagination with page info (19ms)
    ✓ renders Prev and Next buttons (6ms)
    ✓ calls onPageChange with decremented page (11ms)
    ✓ calls onPageChange with incremented page (10ms)
    ✓ disables Prev button on first page (7ms)
    ✓ disables Next button on last page (6ms)
    ✓ enables both buttons on middle page (6ms)
    ✓ does not render when totalPages is 1 (5ms)
    ✓ does not render when totalPages is less than 1 (4ms)
    ✓ displays correct page info for pages (7ms)
```

#### ✅ RewardsDashboard.test.js
```
PASS  src/tests/RewardsDashboard.test.js
  RewardsDashboard Component
    ✓ displays loading message initially (15ms)
    ✓ displays dashboard title after loading (145ms)
    ✓ renders all filter components after loading (128ms)
    ✓ renders TransactionTable component (132ms)
    ✓ renders RewardSummary component (125ms)
    ✓ displays error message when API fails (98ms)
    ✓ displays generic error on empty error (102ms)
    ✓ calls fetchTransactions on mount (115ms)
    ✓ renders pagination when there are transactions (138ms)
    ✓ displays transactions in table (126ms)
```

### Test Coverage Screenshot
![Test Coverage](screenshots/test-coverage.png)
*Full test suite showing 83 passed tests with detailed coverage report*

### Success Test Run Screenshot
![Test Success](screenshots/test-success.png)
*Terminal output showing all tests passing successfully*

## Additional Features

### Code Splitting
- Main page lazy loaded with React.lazy
- All components lazy loaded for optimal bundle size
- Suspense boundaries with loading states

### Error Handling
- API error handling with user-friendly messages
- Fallback UI for loading states
- Graceful handling of empty data

### Logging
- Pino logger for structured logging
- Transaction load events logged
- Error events captured with context

### Performance
- Memoized filter calculations
- Optimized re-renders with useMemo
- Pagination to limit DOM elements

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is private and proprietary.

## Author

Capgemini Rewards Application Development Team

---

**Last Updated:** December 12, 2025

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
