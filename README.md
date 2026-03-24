# Analytics Dashboard

  A modern, production-ready analytics dashboard built with React, Vite, Tailwind CSS, and Recharts. This project demonstrates best practices in frontend architecture with clean code organization, performance optimizations, and a beautiful responsive UI.

![React](https://img.shields.io/badge/React-19.x-61DAFB?style=flat&logo=react)
![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?style=flat&logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.x-38B2AC?style=flat&logo=tailwind-css)
![Recharts](https://img.shields.io/badge/Recharts-3.x-FF6F61?style=flat)

---

## 📊 Project Overview

### What Problem Does It Solve?

This analytics dashboard solves the challenge of visualizing and exploring complex relational data in an intuitive, user-friendly interface. Specifically:

1. **Data Visualization**: Transforms raw API data into meaningful visual charts (bar charts for posts, pie charts for comment distribution)
2. **Hierarchical Data Exploration**: Allows users to drill down from users → posts → comments in a smooth accordion-style interface
3. **Real-time Analytics**: Displays key metrics (total users, posts, comments) with trend indicators
4. **Performance**: Optimized rendering with memoization to handle large datasets efficiently

### Target Users

- **Data Analysts**: Need quick visual insights into user activity
- **Product Managers**: Want to understand content distribution across users
- **Developers**: Looking for a reference implementation of React + modern tooling

---

## 🛠 Tech Stack Explanation

| Technology | Purpose | Why It Matters |
|------------|---------|----------------|
| **React 19** | UI Framework | Latest React with automatic batching, better error boundaries, and concurrent features |
| **Vite 8** | Build Tool | Lightning-fast dev server (under 300ms), optimized production builds, native ESM |
| **Tailwind CSS 4** | Styling | Utility-first CSS, zero runtime overhead, consistent design system |
| **Recharts 3** | Data Visualization | Composable React chart components, built on D3.js, highly customizable |
| **JSONPlaceholder API** | Mock Data Source | Free REST API for testing, provides users/posts/comments relational data |

### Architecture Pattern

The project follows the **Component-Based Architecture** with clear separation of concerns:

```
UI Components → Business Logic (Hooks) → Data Layer (API Services)
```

---

## 📁 Folder Structure

```
analytics-dashboard/
├── public/                    # Static assets
│   ├── favicon.svg           # Website favicon
│   └── icons.svg             # Custom icon sprites
├── src/
│   ├── assets/               # Images and static media
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/           # Reusable UI components
│   │   ├── AccordionTable.jsx    # Hierarchical data explorer
│   │   ├── Charts.jsx            # Visualization components
│   │   └── Dashboard.jsx         # Main dashboard layout
│   ├── services/             # API communication layer
│   │   └── api.js             # HTTP requests to JSONPlaceholder
│   ├── utils/                 # Helper functions and hooks
│   │   └── dataUtils.js       # Data transformation & memoization
│   ├── App.jsx               # Root component & routing
│   ├── main.jsx              # Application entry point
│   └── index.css             # Global styles & Tailwind imports
├── index.html                # HTML template
├── package.json              # Dependencies & scripts
├── vite.config.js            # Vite configuration
├── tailwind.config.js       # Tailwind customization
└── eslint.config.js          # Code quality rules
```

---

## 📝 Detailed File Explanations

### Entry Point & Configuration

| File | Responsibility |
|------|----------------|
| [`src/main.jsx`](src/main.jsx:1) | Application bootstrap - renders React app into DOM with StrictMode for development safety |
| [`index.html`](index.html:1) | HTML shell - defines root element and loads Vite entry script |
| [`vite.config.js`](vite.config.js:1) | Build configuration - enables React Fast Refresh and Tailwind processing |
| [`tailwind.config.js`](tailwind.config.js:1) | Design token customization - extends colors for the dark theme |
| [`package.json`](package.json:1) | Project metadata - lists dependencies and npm scripts |

### Core Application

| File | Responsibility |
|------|----------------|
| [`src/App.jsx`](src/App.jsx:1) | **Main application** - Contains Header, StatCards, Charts, and AccordionTable. Manages state (users, posts, comments), fetches data from API, normalizes relational data, and computes derived chart data. This is a monolithic component that includes all UI sub-components inline for simplicity. |
| [`src/index.css`](src/index.css:1) | Global Tailwind imports - enables all utility classes |

### Components Layer

| File | Responsibility |
|------|----------------|
| [`src/components/Dashboard.jsx`](src/components/Dashboard.jsx:1) | **Alternative dashboard layout** - Uses the services/api.js and utils/dataUtils.js for cleaner separation. Displays stats cards, renders Charts and AccordionTable components. Manages loading/error states. |
| [`src/components/Charts.jsx`](src/components/Charts.jsx:1) | **Visualization wrapper** - Contains PostsBarChart and CommentsPieChart. Renders Recharts components with custom tooltips and responsive containers. Handles empty data states gracefully. |
| [`src/components/AccordionTable.jsx`](src/components/AccordionTable.jsx:1) | **Hierarchical data explorer** - Three-level accordion (User → Post → Comment). Manages expanded state for each level independently. Renders nested data with smooth animations. |

### Data Layer

| File | Responsibility |
|------|----------------|
| [`src/services/api.js`](src/services/api.js:1) | **API communication** - Defines BASE_URL for JSONPlaceholder. Exports fetchUsers(), fetchPosts(), fetchComments(), and fetchAllData() that uses Promise.all() for parallel requests. Handles HTTP error checking. |
| [`src/utils/dataUtils.js`](src/utils/dataUtils.js:1) | **Data transformation & optimization** - Contains normalizeData() to join users→posts→comments, calculatePostsPerUser() and calculateCommentsPerUser() for chart data. Provides useNormalizedData() custom hook with useMemo for performance. |

---

## 🔄 Data Flow

### How Data Moves Through the Application

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              EXTERNAL API                                    │
│                    JSONPlaceholder (jsonplaceholder.typicode.com)           │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                          src/services/api.js                                │
│  • fetchAllData() makes parallel fetch() requests                           │
│  • Returns { users: [], posts: [], comments: [] }                           │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                       src/App.jsx (useState/useEffect)                      │
│  • useState stores raw API data                                             │
│  • useEffect triggers fetch on component mount                             │
│  • Loading & error states managed here                                     │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                    Data Transformation (normalizeData)                      │
│  • Groups posts by userId                                                   │
│  • Groups comments by postId                                                │
│  • Enriches users with their posts and comments                            │
└─────────────────────────────────────────────────────────────────────────────┘
                                      │
                    ┌─────────────────┴─────────────────┐
                    ▼                                   ▼
┌─────────────────────────────────┐   ┌─────────────────────────────────────────┐
│        Chart Data              │   │         Accordion Data                 │
│  • postsPerUser: [{name, posts}]│   │  • Users → Posts → Comments hierarchy  │
│  • commentsPerUser: [{name,     │   │  • Nested structure for accordion      │
│      comments}]                 │   │    rendering                           │
└─────────────────────────────────┘   └─────────────────────────────────────────┘
                    │                                   │
                    ▼                                   ▼
┌─────────────────────────────────┐   ┌─────────────────────────────────────────┐
│    src/components/Charts.jsx    │   │   src/components/AccordionTable.jsx    │
│  • BarChart: Posts per user     │   │  • UserRow → PostRow → CommentRow      │
│  • PieChart: Comments dist.     │   │  • Expandable sections                 │
│  • ResponsiveContainer         │   │  • State for expanded sections         │
└─────────────────────────────────┘   └─────────────────────────────────────────┘
                    │                                   │
                    └─────────────────┬─────────────────┘
                                      ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                              USER SCREEN                                     │
│  • Stats cards show totals                                                  │
│  • Charts visualize trends                                                  │
│  • Accordion allows drilling into detail                                    │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 🏗 Component Hierarchy

```
App
├── Header
│   ├── Logo
│   └── User Profile
├── StatCard (×3)
│   ├── Total Users
│   ├── Total Posts
│   └── Total Comments
├── ChartCard (×2)
│   ├── BarChart (Posts per User)
│   └── PieChart (Comments Distribution)
└── AccordionTable
    ├── UserRow (×10)
    │   └── [expanded: PostRow (×n)]
    │       └── [expanded: CommentRow (×n)]
    └── ... (more users)
```

---

## ✨ Key Features Implemented

### 1. Real-time Data Fetching
- Parallel API calls using `Promise.all()` for optimal performance
- Loading skeletons provide visual feedback during fetch
- Error handling with retry functionality

### 2. Interactive Charts (Recharts)
- **Bar Chart**: Visualizes posts per user with custom tooltips
- **Pie Chart**: Shows comment distribution across users
- Responsive containers that adapt to screen size
- Smooth animations on data load

### 3. Three-Level Accordion Table
- **Level 1**: Users (expand to see posts)
- **Level 2**: Posts (expand to see comments)
- **Level 3**: Comments
- Smooth expand/collapse animations
- Visual indicators for items with nested content

### 4. Beautiful UI/UX
- Dark theme with carefully chosen color palette
- Glassmorphism effects (backdrop blur)
- Gradient backgrounds and accents
- Hover states and micro-interactions
- Loading spinners and skeletons

### 5. Responsive Design
- Mobile-first approach
- Grid layouts that adapt from 1 to 3 columns
- Collapsible sidebar-ready structure
- Touch-friendly tap targets

---

## ⚡ Performance Optimizations

### 1. `useMemo` for Derived Data

```javascript
// src/utils/dataUtils.js - Line 75-88
const normalizedData = useMemo(() => {
  if (!users || !posts || !comments) return [];
  return normalizeData(users, posts, comments);
}, [users, posts, comments]);

const postsPerUser = useMemo(() => {
  if (!normalizedData.length) return [];
  return calculatePostsPerUser(normalizedData);
}, [normalizedData]);
```

**Why**: Prevents expensive data transformations from running on every render. Only recalculates when source data changes.

### 2. `Promise.all` for Parallel Requests

```javascript
// src/services/api.js - Line 44-48
export const fetchAllData = async () => {
  const [users, posts, comments] = await Promise.all([
    fetchUsers(),
    fetchPosts(),
    fetchComments()
  ]);
  return { users, posts, comments };
};
```

**Why**: Fetches all data concurrently instead of sequentially, reducing total fetch time by ~66%

### 3. ResponsiveContainer for Charts

```javascript
// src/components/Charts.jsx - Line 69
<ResponsiveContainer width="100%" height="100%">
```

**Why**: Charts automatically resize with container, preventing layout shifts

### 4. Conditional Rendering

```javascript
// src/components/Dashboard.jsx - Line 74-88
if (isLoading) return <LoadingSpinner />;
if (error) return <ErrorMessage />;
```

**Why**: Prevents unnecessary renders and shows appropriate UI for each state

---

## 🚀 How to Run the Project

### Prerequisites

- **Node.js** 18.x or higher
- **npm** 9.x or higher (comes with Node.js)

### Installation Steps

```bash
# 1. Navigate to project directory
cd analytics-dashboard

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (usually http://localhost:5173) |
| `npm run build` | Create production build in `dist/` folder |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint to check code quality |

### Building for Production

```bash
# Create optimized production build
npm run build

# Preview the production build
npm run preview
```

The production build will be in the `dist/` folder, ready to deploy to any static hosting service (Vercel, Netlify, GitHub Pages, etc.).

---

## 🔮 Future Improvements

### Short-term Enhancements

1. **State Management** - Replace prop drilling with React Context or Zustand for cleaner architecture
2. **Date Filtering** - Add date range picker to filter data by time period
3. **Export Functionality** - Add CSV/PDF export for charts and tables
4. **Search & Filter** - Global search across users, posts, and comments
5. **Pagination** - Implement virtual scrolling for large datasets

### Long-term Vision

1. **Authentication** - Add login/logout with protected routes
2. **Real-time Updates** - WebSocket integration for live data
3. **Multiple Data Sources** - Connect to custom REST/GraphQL APIs
4. **Customizable Dashboard** - Drag-and-drop widget arrangement
5. **Multi-language Support** - i18n implementation for internationalization
6. **PWA Support** - Add service worker for offline capability

### Code Quality

1. **TypeScript Migration** - Add type safety with TypeScript
2. **Unit Tests** - Add Jest + React Testing Library
3. **E2E Tests** - Add Playwright for browser automation
4. **Storybook** - Component documentation and visual testing

---

## 📖 Code Flow Explanation

### Step-by-Step Application Lifecycle

#### 1. Application Bootstrap
```
User opens browser
    │
    ▼
index.html loads
    │
    ▼
src/main.jsx executes
    │
    ▼
React creates root and renders <App />
```

#### 2. Initial Render
```
<App /> component mounts
    │
    ├── useState: users = [], posts = [], comments = [], loading = true
    │
    ▼
useEffect runs (empty dependency array = runs once)
    │
    ▼
fetchAllData() called from src/services/api.js
```

#### 3. Data Fetching
```
fetchAllData() executes parallel requests:
    │
    ├── fetch('.../users')   ─┐
    ├── fetch('.../posts')   ──┼─► Promise.all()
    └── fetch('.../comments') ─┘
    │
    ▼
JSON responses received
    │
    ▼
State updated: setUsers, setPosts, setComments, setLoading(false)
    │
    ▼
Re-render triggered with new data
```

#### 4. Data Transformation
```
normalizeData() processes raw API data:
    │
    ├── Step 1: Group posts by userId
    │   { userId: 1: [post1, post2], userId: 2: [post3] }
    │
    ├── Step 2: Group comments by postId
    │   { postId: 1: [comment1, comment2] }
    │
    └── Step 3: Merge into enriched user objects
        [{ id: 1, name: 'User', posts: [{...comments: [...] }] }]
```

#### 5. Chart Data Preparation
```
calculatePostsPerUser():
    │
    └── Maps users to [{ name: 'John', posts: 10 }, ...]
        │
        ▼
calculateCommentsPerUser():
    │
    └── Maps users to [{ name: 'John', comments: 25 }, ...]
```

#### 6. Component Rendering
```
App renders:
    │
    ├── <Header /> - Static, renders immediately
    │
    ├── <StatCard /> (×3) - Display totals with trend indicators
    │
    ├── <Charts /> - Receives postsPerUser & commentsPerUser
    │   │
    │   ├── <BarChart /> - Renders with Recharts
    │   └── <PieChart /> - Renders with Recharts
    │
    └── <AccordionTable /> - Receives normalizedData
        │
        └── Renders UserRow for each user
            └── [if expanded] Renders PostRow
                └── [if expanded] Renders CommentRow
```

#### 7. User Interactions
```
User clicks accordion to expand:
    │
    ▼
onClick handler updates state:
    │
    ├── toggleUser(userId) OR togglePost(postId)
    │
    ▼
State change triggers re-render
    │
    ▼
Accordion section shows/hides with CSS transition
```

#### 8. Error Handling Flow
```
API request fails:
    │
    ▼
catch block sets error state
    │
    ▼
App renders ErrorMessage component
    │
    ▼
User clicks "Try Again" button
    │
    ▼
fetchData() called again
    │
    ▼
If successful: normal flow continues
If fails: error state set again
```

---

## 📄 License

MIT License - Feel free to use this project for learning or commercial purposes.

---

## 🙏 Acknowledgments

- [JSONPlaceholder](https://jsonplaceholder.typicode.com/) - Free fake API for testing
- [Recharts](https://recharts.org/) - Beautiful React charting library
- [Tailwind CSS](https://tailwindcss.com/) - Amazing utility-first CSS framework
- [Vite](https://vitejs.dev/) - Next generation frontend tooling
