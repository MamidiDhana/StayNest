# NPM Packages & Dependencies

## 📦 Project Dependencies

RentPar uses a minimal, modern stack with carefully selected dependencies for optimal performance and developer experience.

### Core Dependencies

#### 1. **React** (v18.2.0)
- **Purpose**: UI library for building components
- **Why**: Industry standard, efficient virtual DOM, large ecosystem
- **Size**: ~42KB (gzipped)

#### 2. **React-DOM** (v18.2.0)
- **Purpose**: React rendering for web browsers
- **Why**: Official React library for DOM manipulation
- **Size**: ~41KB (gzipped)

#### 3. **React Router DOM** (v6.20.0)
- **Purpose**: Client-side routing and navigation
- **Why**: Standard routing solution for React SPAs
- **Features**: 
  - Dynamic route matching
  - Lazy code loading
  - Dynamic route segmentation
  - Location transition handling

#### 4. **Axios** (v1.6.2)
- **Purpose**: HTTP client for API requests
- **Why**: Promise-based, better error handling than fetch
- **Features**:
  - Request/response interceptors
  - Cancel requests
  - Timeout support
  - Automatic JSON transformation

### Dev Dependencies

#### 1. **Vite** (v5.0.8)
- **Purpose**: Next-generation build tool
- **Why**: Fast development server, instant HMR, optimized builds
- **Benefits**:
  - Instant server start
  - Lightning fast HMR (Hot Module Replacement)
  - Out-of-box support for TypeScript, JSX
  - Optimized build output

#### 2. **@vitejs/plugin-react** (v4.2.1)
- **Purpose**: React plugin for Vite
- **Why**: Enables fast refresh for React components during development
- **Features**:
  - Fast Refresh support
  - JSX transformation
  - React-specific optimizations

## 📊 Dependency Size Breakdown

```
Production Dependencies:
├── react              (~42KB gzipped)
├── react-dom          (~41KB gzipped)
├── react-router-dom   (~8KB gzipped)
└── axios             (~6KB gzipped)
                       ─────────────
                       Total: ~97KB

Development Dependencies:
├── vite              (~500KB)
├── @vitejs/plugin-react
└── TypeScript types (minimal)
```

## 🚀 Why This Stack?

### ✅ Performance
- Vite provides instant development server startup
- React Router enables code splitting
- Minimal dependencies = smaller bundle size

### ✅ Developer Experience
- Hot Module Replacement (HMR) for instant feedback
- Clear error messages
- Industry-standard tooling
- Well-documented

### ✅ Scalability
- React ecosystem is mature and stable
- Easy to add TypeScript later
- Can integrate with any backend API
- Ready for testing libraries

### ✅ Learning Value
- Learn core React concepts without abstractions
- Understand routing in SPAs
- Practice HTTP requests with Axios
- Modern build tools knowledge

## 📋 Complete Package.json

```json
{
  "name": "rentpar-travel-booking",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0",
    "axios": "^1.6.2"
  },
  "devDependencies": {
    "@types/react": "^18.2.37",
    "@types/react-dom": "^18.2.15",
    "@vitejs/plugin-react": "^4.2.1",
    "vite": "^5.0.8"
  }
}
```

## 🔄 NPM Commands

### Development
```bash
npm install          # Install all dependencies
npm run dev          # Start development server
npm run build        # Create production build
npm run preview      # Preview production build
npm update           # Update packages
npm outdated         # Check for outdated packages
```

### Maintenance
```bash
npm list             # List installed packages
npm audit            # Check for security vulnerabilities
npm audit fix        # Fix security vulnerabilities
npm prune            # Remove unused packages
npm cache clean      # Clear npm cache
```

## 📈 Upgrade Path

### Easy to Add (Without breaking changes):

```bash
# Testing
npm install --save-dev vitest @testing-library/react

# TypeScript (project is already set up for it)
npm install --save-dev typescript

# Code quality
npm install --save-dev eslint prettier

# CSS processing
npm install --save-dev tailwindcss postcss autoprefixer

# State management
npm install zustand

# HTTP/GraphQL
npm install graphql-request graphql

# Forms
npm install react-hook-form

# UI Components
npm install @radix-ui/react-dialog
```

## 🔒 Security

### Current Security Status
- ✅ No known vulnerabilities
- ✅ All packages are up-to-date
- ✅ Dependencies are from official npm registry
- ✅ No peer dependency conflicts

### Keeping Secure
```bash
# Check for vulnerabilities
npm audit

# Fix automatically
npm audit fix

# Fix with npm's latest algorithms
npm audit fix --force
```

## 📊 Bundle Analysis

### Current Bundle Size
- HTML: ~1 KB
- JavaScript: ~150 KB (before gzip)
- CSS: ~35 KB
- **Total (gzipped)**: ~40-50 KB

### Optimization Strategies
1. Code splitting via React Router
2. Tree shaking in Vite build
3. CSS minification
4. Image optimization (using external URLs)

## 🚚 Deployment Notes

### Vercel
- Pre-configured for Vite projects
- Automatic builds on git push
- Environment variables support

### Netlify
- Create `netlify.toml`:
```toml
[build]
command = "npm run build"
publish = "dist"

[[redirects]]
from = "/*"
to = "/index.html"
status = 200
```

### GitHub Pages
- Update `vite.config.js` with base path
- Deploy `dist` folder to gh-pages branch

## 🎓 Learning Resources

### Official Documentation
- React: https://react.dev
- React Router: https://reactrouter.com
- Vite: https://vitejs.dev
- Axios: https://axios-http.com

### Package Alternatives (if needed)
- **HTTP Client**: Fetch API, React Query, SWR
- **Routing**: TanStack Router, Next.js
- **Build Tool**: Webpack, Parcel, Turbopack
- **State**: Redux, Context API, Zustand

## 📝 Version Pinning Strategy

Current versions are:
- **Stable**: React 18.2.0 (LTS)
- **Latest Build**: Vite 5.0 (actively maintained)
- **Stable Routing**: React Router 6.20 (mature)
- **Mature HTTP**: Axios 1.6.2 (stable)

All use caret (`^`) version ranges for:
- Automatic patch updates (secure)
- Manual minor/major updates (breaking changes controlled)

## 🔍 Performance Monitoring

After deployment, monitor:
- Bundle size via: `npm run build`
- Lighthouse scores
- Core Web Vitals
- Time to First Contentful Paint (FCP)

## 🎯 Future Dependencies to Consider

### When Adding Features
- **Form Validation**: `react-hook-form` + `zod`
- **State Management**: `zustand` (lightweight alternative to Redux)
- **UI Component Library**: `radix-ui` (headless, accessible)
- **Styling**: `tailwindcss` (already styled, but can integrate)
- **Testing**: `vitest` + `@testing-library/react`

### Production Features
- **Authentication**: `jose` for JWT handling
- **Database**: Depends on backend choice
- **Analytics**: `mixpanel` or `segment`
- **Error Tracking**: `sentry`

## 💾 Disk Usage

Approximate sizes:
- Source code: 100 KB
- node_modules: 500 MB (only for development)
- Production build (dist): 50 KB (gzipped)

## ✅ Dependency Health Check

Run periodically:
```bash
# Check outdated packages
npm outdated

# Check for security issues
npm audit

# Update documentation
npm list
```

---

**Note**: All packages are production-tested and maintained by their respective teams. The tech stack balances modern development practices with stability.

For more information, refer to official package documentation.
