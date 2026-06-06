import { useMemo } from 'react'
import { useApp } from '../context/AppContext'
import { rankParking } from '../lib/scoring'
import ParkingCard from '../components/ParkingCard'
import AIPanel from '../components/AIPanel'

export default function ParkingView() {
  const { parking } = useApp()
  const ranked = useMemo(() => rankParking(parking), [parking])
  const best = ranked[0]

  return (
    <div className="space-y-5">
      <section>
        <h2 className="font-bold text-gray-800">Parking guidance</h2>
        <p className="text-sm text-gray-500">Zones ranked by availability, distance to Sangam, and congestion.</p>
      </section>
      <AIPanel filter={{}} />
      <div className="grid sm:grid-cols-2 gap-4">
        {ranked.map((z) => <ParkingCard key={z.id} zone={z} isBest={best && z.id === best.id} />)}
      </div>
    </div>
  )
}
