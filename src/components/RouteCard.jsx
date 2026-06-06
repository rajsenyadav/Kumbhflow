import Badge from './Badge'

const MODE_ICON = { walking: '🚶', shuttle: '🚌', car: '🚗' }
const TONE_LABEL = { green: 'Smooth', yellow: 'Moderate', red: 'Congested', gray: 'Blocked' }

export default function RouteCard({ route, isBest }) {
  return (
    <div className={`rounded-xl border p-4 bg-white ${isBest ? 'ring-2 ring-green-400 border-green-300' : 'border-gray-200'}`}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="font-semibold text-gray-800 text-sm flex items-center gap-1">
            <span>{MODE_ICON[route.mode]}</span> {route.name}
          </div>
          <div className="text-xs text-gray-500 mt-0.5 capitalize">{route.mode}</div>
        </div>
        {isBest && <Badge tone="green">⭐ Best</Badge>}
      </div>

      <div className="grid grid-cols-2 gap-2 mt-3 text-sm">
        <Stat label="Distance" value={`${route.distanceKm} km`} />
        <Stat label="Est. time" value={`${route.eta} min`} />
        <Stat label="Safety" value={`${route.safety}/100`} />
        <Stat label="Score" value={route.score} />
      </div>

      <div className="flex items-center gap-2 mt-3 flex-wrap">
        <Badge tone={route.color}>{TONE_LABEL[route.color]} · {route.congestion}%</Badge>
        {route.blocked && <Badge tone="red">⛔ Blocked</Badge>}
      </div>
      <p className="text-xs text-gray-500 mt-2">♿ {route.accessibility}</p>
      {(route.blocked || route.congestion >= 70) && (
        <p className="text-xs text-red-600 font-medium mt-2">⚠️ {route.blocked ? 'Route blocked — choose an alternative.' : 'Heavy congestion — expect delays.'}</p>
      )}
    </div>
  )
}

function Stat({ label, value }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-wide text-gray-400">{label}</div>
      <div className="font-semibold text-gray-800">{value}</div>
    </div>
  )
}
