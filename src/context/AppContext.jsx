import { createContext, useContext, useEffect, useState } from 'react'
import { INITIAL_ROUTES, INITIAL_PARKING } from '../data/mockData'

const AppContext = createContext(null)
const LS_KEY = 'kumbhflow_state_v1'

function load() {
  try {
    const raw = localStorage.getItem(LS_KEY)
    if (raw) return JSON.parse(raw)
  } catch (e) { /* ignore */ }
  return null
}

export function AppProvider({ children }) {
  const saved = load()
  const [routes, setRoutes] = useState(saved?.routes ?? INITIAL_ROUTES)
  const [parking, setParking] = useState(saved?.parking ?? INITIAL_PARKING)
  const [emergency, setEmergency] = useState(saved?.emergency ?? false)

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify({ routes, parking, emergency }))
  }, [routes, parking, emergency])

  const updateRoute = (id, patch) =>
    setRoutes((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)))
  const updateParking = (id, patch) =>
    setParking((ps) => ps.map((p) => (p.id === id ? { ...p, ...patch } : p)))
  const reset = () => {
    setRoutes(INITIAL_ROUTES); setParking(INITIAL_PARKING); setEmergency(false)
  }

  return (
    <AppContext.Provider value={{ routes, parking, emergency, setEmergency, updateRoute, updateParking, reset }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
