// Deterministic scoring — the "AI" core. No external API.

export function congestionLevel(c) {
  if (c >= 70) return 'red'
  if (c >= 40) return 'yellow'
  return 'green'
}

export function routeColor(route) {
  if (route.blocked) return 'gray'
  return congestionLevel(route.congestion)
}

// effective time grows with congestion
export function effectiveTime(route) {
  return Math.round(route.baseTimeMin * (1 + route.congestion / 100))
}

// Higher score = better. Range roughly 0-100. Blocked = 0.
export function scoreRoute(route, { emergency = false } = {}) {
  if (route.blocked) return 0
  if (emergency && route.congestion >= 70) return 0
  const safety = route.safety // 0-100
  const flow = 100 - route.congestion // 0-100
  const speed = Math.max(0, 100 - effectiveTime(route)) // faster = higher
  const access = route.accessibility ? 100 : 60
  const score = safety * 0.35 + flow * 0.35 + speed * 0.2 + access * 0.1
  return Math.round(score)
}

export function rankRoutes(routes, opts = {}) {
  return [...routes]
    .map((r) => ({ ...r, score: scoreRoute(r, opts), color: routeColor(r), eta: effectiveTime(r) }))
    .sort((a, b) => b.score - a.score)
}

export function filterRoutes(routes, { from, to, mode }) {
  return routes.filter((r) => {
    if (from && r.from !== from) return false
    if (to && r.to !== to) return false
    if (mode && r.mode !== mode) return false
    return true
  })
}

// Parking
export function availabilityPct(p) {
  return Math.round(((p.capacity - p.occupancy) / p.capacity) * 100)
}

export function parkingStatus(p) {
  const a = availabilityPct(p)
  if (a >= 50) return 'green'
  if (a >= 20) return 'yellow'
  return 'red'
}

export function scoreParking(p) {
  const avail = availabilityPct(p) // 0-100
  const flow = 100 - p.congestionToDest
  const proximity = Math.max(0, 100 - p.distanceKm * 12)
  return Math.round(avail * 0.5 + flow * 0.3 + proximity * 0.2)
}

export function rankParking(zones) {
  return [...zones]
    .map((p) => ({ ...p, availability: availabilityPct(p), status: parkingStatus(p), score: scoreParking(p) }))
    .sort((a, b) => b.score - a.score)
}
