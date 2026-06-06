// KumbhFlow simulated dataset. All data is fictional for demo purposes.
// Coordinates are approximate around Prayagraj (Mahakumbh region).

export const NODES = {
  prayagraj_junction: { id: 'prayagraj_junction', name: 'Prayagraj Junction', coords: [25.4486, 81.8214] },
  bus_stand:          { id: 'bus_stand',          name: 'Civil Lines Bus Stand', coords: [25.4530, 81.8290] },
  civil_lines_parking:{ id: 'civil_lines_parking',name: 'Civil Lines Parking',  coords: [25.4565, 81.8330] },
  jhunsi_parking:     { id: 'jhunsi_parking',     name: 'Jhunsi Parking',       coords: [25.4300, 81.9000] },
  sangam_ghat:        { id: 'sangam_ghat',        name: 'Sangam Ghat',          coords: [25.4220, 81.8870] },
  sector_gate:        { id: 'sector_gate',        name: 'Sector Entry Gate 4',  coords: [25.4350, 81.8650] },
}

export const NODE_LIST = Object.values(NODES)

// Routes connect node ids. distanceKm + baseTimeMin are static; congestion/blocked are mutable via admin.
export const INITIAL_ROUTES = [
  {
    id: 'R1', name: 'Route R1 · Junction → Sangam (Main Road)',
    from: 'prayagraj_junction', to: 'sangam_ghat',
    mode: 'car', distanceKm: 7.2, baseTimeMin: 28,
    congestion: 45, safety: 80, accessibility: 'Wheelchair accessible main road', blocked: false,
    path: ['prayagraj_junction', 'bus_stand', 'sector_gate', 'sangam_ghat'],
  },
  {
    id: 'R2', name: 'Route R2 · Junction → Sangam (City Centre)',
    from: 'prayagraj_junction', to: 'sangam_ghat',
    mode: 'car', distanceKm: 6.1, baseTimeMin: 22,
    congestion: 88, safety: 60, accessibility: 'Narrow lanes, limited access', blocked: false,
    path: ['prayagraj_junction', 'civil_lines_parking', 'sangam_ghat'],
  },
  {
    id: 'R3', name: 'Route R3 · Shuttle via Sector Gate',
    from: 'prayagraj_junction', to: 'sangam_ghat',
    mode: 'shuttle', distanceKm: 8.0, baseTimeMin: 26,
    congestion: 30, safety: 90, accessibility: 'Low-floor shuttle, fully accessible', blocked: false,
    path: ['prayagraj_junction', 'sector_gate', 'sangam_ghat'],
  },
  {
    id: 'R4', name: 'Route R4 · Pedestrian Pathway',
    from: 'sector_gate', to: 'sangam_ghat',
    mode: 'walking', distanceKm: 2.4, baseTimeMin: 32,
    congestion: 55, safety: 85, accessibility: 'Paved walkway with rest points', blocked: false,
    path: ['sector_gate', 'sangam_ghat'],
  },
  {
    id: 'R5', name: 'Route R5 · Jhunsi Approach',
    from: 'jhunsi_parking', to: 'sangam_ghat',
    mode: 'car', distanceKm: 5.5, baseTimeMin: 20,
    congestion: 40, safety: 75, accessibility: 'Bridge crossing, accessible', blocked: false,
    path: ['jhunsi_parking', 'sangam_ghat'],
  },
]

export const INITIAL_PARKING = [
  { id: 'P1', name: 'Civil Lines Parking', node: 'civil_lines_parking', capacity: 1200, occupancy: 540, distanceKm: 3.1, congestionToDest: 50 },
  { id: 'P2', name: 'Jhunsi Parking',      node: 'jhunsi_parking',      capacity: 2000, occupancy: 760, distanceKm: 5.5, congestionToDest: 40 },
  { id: 'P3', name: 'Sector Gate Lot',     node: 'sector_gate',        capacity: 800,  occupancy: 736, distanceKm: 2.0, congestionToDest: 65 },
  { id: 'P4', name: 'Bus Stand Overflow',  node: 'bus_stand',          capacity: 600,  occupancy: 120, distanceKm: 4.2, congestionToDest: 35 },
]

export const TRAVEL_MODES = ['walking', 'shuttle', 'car']
