import { useApp } from '../context/AppContext'
import { congestionLevel, availabilityPct } from '../lib/scoring'
import Badge from '../components/Badge'

export default function AdminView() {
  const { routes, parking, emergency, setEmergency, updateRoute, updateParking, reset } = useApp()

  return (
    <div className="space-y-6">
      <section className="bg-white border border-gray-200 rounded-xl p-4 flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="font-bold text-gray-800">Traffic Control Dashboard</h2>
          <p className="text-sm text-gray-500">Changes apply instantly to all pilgrim recommendations.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setEmergency(!emergency)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold ${emergency ? 'bg-red-600 text-white' : 'bg-red-50 text-red-700 border border-red-300'}`}>
            {emergency ? '🚨 Deactivate Emergency Mode' : 'Activate Emergency Diversion Mode'}
          </button>
          <button onClick={reset} className="px-4 py-2 rounded-lg text-sm font-semibold bg-gray-100 text-gray-700 border border-gray-300">
            Reset demo data
          </button>
        </div>
      </section>

      <section>
        <h3 className="font-bold text-gray-800 mb-2">Routes</h3>
        <div className="space-y-2">
          {routes.map((r) => (
            <div key={r.id} className="bg-white border border-gray-200 rounded-lg p-3 flex items-center gap-4 flex-wrap">
              <div className="flex-1 min-w-[200px]">
                <div className="text-sm font-semibold text-gray-800">{r.name}</div>
                <div className="text-xs text-gray-500 capitalize">{r.mode} · {r.distanceKm} km</div>
              </div>
              <Badge tone={r.blocked ? 'gray' : congestionLevel(r.congestion)}>
                {r.blocked ? 'Blocked' : `${r.congestion}%`}
              </Badge>
              <label className="flex items-center gap-1 text-xs text-gray-600">
                Congestion
                <input type="range" min="0" max="100" value={r.congestion}
                  onChange={(e) => updateRoute(r.id, { congestion: Number(e.target.value) })} />
                <span className="w-8 text-right">{r.congestion}%</span>
              </label>
              <button onClick={() => updateRoute(r.id, { blocked: !r.blocked })}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold ${r.blocked ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {r.blocked ? 'Unblock' : 'Block'}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="font-bold text-gray-800 mb-2">Parking zones</h3>
        <div className="space-y-2">
          {parking.map((p) => (
            <div key={p.id} className="bg-white border border-gray-200 rounded-lg p-3 flex items-center gap-4 flex-wrap">
              <div className="flex-1 min-w-[180px]">
                <div className="text-sm font-semibold text-gray-800">{p.name}</div>
                <div className="text-xs text-gray-500">Capacity {p.capacity} · {availabilityPct(p)}% free</div>
              </div>
              <label className="flex items-center gap-1 text-xs text-gray-600">
                Occupancy
                <input type="range" min="0" max={p.capacity} value={p.occupancy}
                  onChange={(e) => updateParking(p.id, { occupancy: Number(e.target.value) })} />
                <span className="w-12 text-right">{p.occupancy}</span>
              </label>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
