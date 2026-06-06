import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet'
import L from 'leaflet'
import { NODES } from '../data/mockData'
import { routeColor } from '../lib/scoring'

// Fix default marker icons for bundlers
import icon from 'leaflet/dist/images/marker-icon.png'
import iconShadow from 'leaflet/dist/images/marker-shadow.png'
L.Marker.prototype.options.icon = L.icon({ iconUrl: icon, shadowUrl: iconShadow, iconAnchor: [12, 41] })

const LINE_COLOR = { green: '#16a34a', yellow: '#ca8a04', red: '#dc2626', gray: '#6b7280' }

export default function MapView({ routes, highlightId }) {
  const center = NODES.sangam_ghat.coords
  return (
    <div className="rounded-xl overflow-hidden border border-gray-200" style={{ height: 420 }}>
      <MapContainer center={center} zoom={13} style={{ height: '100%', width: '100%' }} scrollWheelZoom>
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {Object.values(NODES).map((n) => (
          <Marker key={n.id} position={n.coords}>
            <Popup>{n.name}</Popup>
          </Marker>
        ))}
        {routes.map((r) => {
          const positions = r.path.map((id) => NODES[id]?.coords).filter(Boolean)
          const color = LINE_COLOR[routeColor(r)]
          const isHi = r.id === highlightId
          return (
            <Polyline key={r.id} positions={positions}
              pathOptions={{ color, weight: isHi ? 7 : 4, opacity: isHi ? 1 : 0.7, dashArray: r.blocked ? '8 8' : null }}>
              <Popup>{r.name} — {r.blocked ? 'Blocked' : `${r.congestion}% congestion`}</Popup>
            </Polyline>
          )
        })}
      </MapContainer>
    </div>
  )
}
