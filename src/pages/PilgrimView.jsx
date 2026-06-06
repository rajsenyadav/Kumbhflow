import { useMemo, useState } from 'react'
import { useApp } from '../context/AppContext'
import { rankRoutes, filterRoutes } from '../lib/scoring'
import { NODE_LIST, TRAVEL_MODES } from '../data/mockData'
import RouteCard from '../components/RouteCard'
import MapView from '../components/MapView'
import AIPanel from '../components/AIPanel'

export default function PilgrimView() {
  const { routes, emergency } = useApp()
  const [from, setFrom] = useState('prayagraj_junction')
  const [to, setTo] = useState('sangam_ghat')
  const [mode, setMode] = useState('')

  const filter = { from, to, mode: mode || undefined }
  const ranked = useMemo(() => {
    const subset = filterRoutes(routes, filter)
    return rankRoutes(subset.length ? subset : routes, { emergency })
  }, [routes, from, to, mode, emergency])

  const best = ranked.find((r) => r.score > 0)

  return (
    <div className="space-y-5">
      <section className="bg-white border border-gray-200 rounded-xl p-4">
        <h2 className="font-bold text-gray-800 mb-3">Plan your journey</h2>
        <div className="grid sm:grid-cols-3 gap-3">
          <Select label="From" value={from} onChange={setFrom} options={NODE_LIST} />
          <Select label="To" value={to} onChange={setTo} options={NODE_LIST} />
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1">Travel mode</label>
            <select value={mode} onChange={(e) => setMode(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm capitalize">
              <option value="">Any mode</option>
              {TRAVEL_MODES.map((m) => <option key={m} value={m} className="capitalize">{m}</option>)}
            </select>
          </div>
        </div>
      </section>

      <AIPanel filter={filter} />

      <div className="grid lg:grid-cols-2 gap-5">
        <div className="space-y-3">
          <h2 className="font-bold text-gray-800">Route options</h2>
          {ranked.length === 0 && <p className="text-sm text-gray-500">No routes match this selection.</p>}
          {ranked.map((r) => <RouteCard key={r.id} route={r} isBest={best && r.id === best.id} />)}
        </div>
        <div>
          <h2 className="font-bold text-gray-800 mb-3">Live map</h2>
          <MapView routes={ranked} highlightId={best?.id} />
        </div>
      </div>
    </div>
  )
}

function Select({ label, value, onChange, options }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-500 mb-1">{label}</label>
      <select value={value} onChange={(e) => onChange(e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm">
        {options.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
      </select>
    </div>
  )
}
