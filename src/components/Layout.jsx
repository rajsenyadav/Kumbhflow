import { NavLink } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const tabs = [
  { to: '/', label: 'Pilgrim' },
  { to: '/parking', label: 'Parking' },
  { to: '/admin', label: 'Admin' },
]

export default function Layout({ children }) {
  const { emergency } = useApp()
  return (
    <div className="min-h-full flex flex-col">
      <header className="bg-kumbh text-white shadow">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between flex-wrap gap-2">
          <div>
            <h1 className="text-xl font-bold leading-tight">🟠 KumbhFlow</h1>
            <p className="text-xs text-orange-100">Smart Mobility, Parking &amp; Crowd Guidance · Mahakumbh</p>
          </div>
          <nav className="flex gap-1 bg-kumbh-dark/40 rounded-lg p-1">
            {tabs.map((t) => (
              <NavLink key={t.to} to={t.to} end={t.to === '/'}
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-md text-sm font-medium ${isActive ? 'bg-white text-kumbh' : 'text-orange-50 hover:bg-white/10'}`}>
                {t.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      {emergency && (
        <div className="bg-red-600 text-white text-center text-sm font-semibold py-1.5 animate-pulse">
          🚨 EMERGENCY DIVERSION MODE ACTIVE — high-risk routes are being avoided
        </div>
      )}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-5">{children}</main>
      <footer className="text-center text-xs text-gray-400 py-4">
        KumbhFlow · Civic-tech demo · All data is simulated for demonstration purposes only.
      </footer>
    </div>
  )
}
