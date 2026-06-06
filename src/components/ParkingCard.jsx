import Badge from './Badge'

export default function ParkingCard({ zone, isBest }) {
  const tone = zone.status
  const recommended = zone.status === 'green' && isBest
  return (
    <div className={`rounded-xl border p-4 bg-white ${isBest ? 'ring-2 ring-green-400 border-green-300' : 'border-gray-200'}`}>
      <div className="flex items-start justify-between">
        <div className="font-semibold text-gray-800 text-sm">🅿️ {zone.name}</div>
        <Badge tone={tone}>{tone === 'green' ? 'Available' : tone === 'yellow' ? 'Filling' : 'Full'}</Badge>
      </div>
      <div className="grid grid-cols-2 gap-2 mt-3 text-sm">
        <Stat label="Capacity" value={zone.capacity} />
        <Stat label="Occupied" value={zone.occupancy} />
        <Stat label="Availability" value={`${zone.availability}%`} />
        <Stat label="Distance" value={`${zone.distanceKm} km`} />
      </div>
      <div className="mt-3 h-2 bg-gray-100 rounded-full overflow-hidden">
        <div className={`h-full ${tone === 'green' ? 'bg-green-500' : tone === 'yellow' ? 'bg-yellow-500' : 'bg-red-500'}`}
          style={{ width: `${Math.min(100, (zone.occupancy / zone.capacity) * 100)}%` }} />
      </div>
      <p className={`text-xs mt-2 font-medium ${recommended ? 'text-green-600' : 'text-gray-500'}`}>
        {recommended ? '✅ Recommended parking zone' : zone.status === 'red' ? '⛔ Not recommended — nearly full' : 'Open, but a better option may exist'}
      </p>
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
