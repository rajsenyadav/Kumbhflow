// Rule-based natural-language guidance. Mimics an AI assistant, fully offline.
import { rankRoutes, rankParking, filterRoutes } from './scoring'

export function generateInsights({ routes, parking, emergency, filter = {} }) {
  const msgs = []
  const considered = filterRoutes(routes, filter)
  const ranked = rankRoutes(considered.length ? considered : routes, { emergency })
  const viable = ranked.filter((r) => r.score > 0)
  const best = viable[0]
  const worst = ranked[ranked.length - 1]

  if (emergency) {
    msgs.push('🚨 Emergency Diversion Mode is ACTIVE. Blocked and heavily congested routes are excluded from all recommendations.')
  }

  if (best) {
    msgs.push(`✅ Recommended route: ${best.name} — ${best.distanceKm} km, ~${best.eta} min, congestion ${best.congestion}% (${best.color}). Safety score ${best.safety}/100.`)
  } else {
    msgs.push('⚠️ No viable route available for the current selection. All matching routes are blocked or critically congested.')
  }

  if (worst && worst.id !== best?.id) {
    if (worst.blocked) msgs.push(`⛔ Avoid ${worst.name} — currently BLOCKED.`)
    else if (worst.congestion >= 70) msgs.push(`⚠️ Avoid ${worst.name} due to ${worst.congestion}% congestion. Expect heavy delays.`)
  }

  const pranked = rankParking(parking)
  const bestP = pranked[0]
  if (bestP) {
    msgs.push(`🅿️ Best parking: ${bestP.name} with ${bestP.availability}% availability (${bestP.distanceKm} km from Sangam). Recommended.`)
  }
  const fullP = pranked.find((p) => p.status === 'red')
  if (fullP) msgs.push(`🔴 ${fullP.name} is nearly full (${fullP.availability}% free). Not recommended.`)

  return msgs
}
