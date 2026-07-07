import { createContext, useContext, useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import Hotels from './pages/Hotels'
import Buses from './pages/Buses'
import Rentals from './pages/Rentals'
import Booking from './pages/Booking'
import About from './pages/About'
import Contact from './pages/Contact'
import ErrorPage from './pages/ErrorPage'

/* ── Theme context ─────────────────────────── */
export const ThemeContext = createContext({ isDark: false, toggleTheme: () => {} })
export const useTheme = () => useContext(ThemeContext)

function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('rentpar-theme')
    if (saved) return saved === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light')
    localStorage.setItem('rentpar-theme', isDark ? 'dark' : 'light')
  }, [isDark])

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme: () => setIsDark(p => !p) }}>
      {children}
    </ThemeContext.Provider>
  )
}

/* ── Scroll to top on route change ────────── */
function RouteScrollReset() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [pathname])
  return null
}

/* ── App shell ─────────────────────────────── */
function AppShell() {
  return (
    <>
      <RouteScrollReset />
      <Navbar />
      <Routes>
        <Route path="/"        element={<Home />} />
        <Route path="/hotels"  element={<Hotels />} />
        <Route path="/buses"   element={<Buses />} />
        <Route path="/rentals" element={<Rentals />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/about"   element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*"        element={<ErrorPage />} />
      </Routes>
      <Footer />
      <ScrollToTop />
    </>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <AppShell />
      </Router>
    </ThemeProvider>
  )
}
