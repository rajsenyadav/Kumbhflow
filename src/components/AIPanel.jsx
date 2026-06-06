import { generateInsights } from '../lib/aiInsights'
import { useApp } from '../context/AppContext'

export default function AIPanel({ filter }) {
  const { routes, parking, emergency } = useApp()
  const msgs = generateInsights({ routes, parking, emergency, filter })
  return (
    <div className="bg-gradient-to-br from-indigo-50 to-white border border-indigo-200 rounded-xl p-4">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-lg">🧠</span>
        <h3 className="font-bold text-indigo-900">AI Insights</h3>
        <span className="text-[10px] uppercase tracking-wide text-indigo-400 font-semibold">rule-based</span>
      </div>
      <ul className="space-y-1.5">
        {msgs.map((m, i) => (
          <li key={i} className="text-sm text-gray-700 leading-snug">{m}</li>
        ))}
      </ul>
    </div>
  )
}
