# KumbhFlow - Complete Documentation

> **Tagline:** KumbhFlow helps pilgrims move safely and helps administrators prevent congestion before it becomes a crisis.

An AI-assisted Smart Mobility, Parking, and Crowd Guidance Dashboard for Mahakumbh.

Live repo: https://gitlab.com/meee-group2/kumbhflow

---

## 1. Problem statement

Mahakumbh involves the large-scale movement of millions of pilgrims through roads, railways, buses, parking areas, and pedestrian pathways. Without coordinated planning, this leads to severe congestion, unsafe crowding, and parking chaos. Administrators lack a single tool to see mobility conditions and steer crowds in real time, and pilgrims lack trustworthy, data-driven guidance on the safest, fastest way to reach the Sangam.

## 2. Solution overview

KumbhFlow is a frontend-only web application that delivers:

- A **public pilgrim view** that recommends the best route by mode (walking, shuttle, car) using a transparent scoring algorithm.
- **Parking guidance** that ranks zones by availability, proximity, and congestion.
- An **admin traffic-control dashboard** where operators block routes, adjust congestion, and update parking occupancy, instantly changing public recommendations.
- A **live Leaflet/OpenStreetMap map** with colour-coded route lines.
- A **rule-based AI Insights panel** that produces natural-language guidance, with no paid AI API.
- An **Emergency Diversion Mode** that excludes blocked/critically congested routes and surfaces the safest alternative.

## 3. Features

1. Public pilgrim view with source/destination/mode selection and scored route cards (distance, ETA, congestion, safety, accessibility).
2. Parking guidance with Green/Yellow/Red status and a recommended zone.
3. Admin dashboard with live block/unblock, congestion sliders, and occupancy controls.
4. Map view with green/yellow/red/gray route lines and key nodes.
5. AI-style recommendation panel (deterministic, offline).
6. Emergency Diversion Mode.
7. Persistent admin changes via localStorage.

## 4. Tech stack

- **React 18 + Vite** - fast SPA tooling
- **Tailwind CSS** - utility-first styling
- **Leaflet + react-leaflet + OpenStreetMap** - free maps, no API key
- **React Router** - client-side routing
- **localStorage** - persistence, no backend
- **Deployment**: Netlify / Vercel free tier

## 5. Architecture

Frontend-only SPA. A single AppContext holds routes, parking zones, and emergency state, persisted to localStorage. Pure functions in lib/scoring.js derive rankings; lib/aiInsights.js turns rankings into natural language. Every view reads derived data, so any admin edit re-scores the whole app instantly.

```
mockData.js -> AppContext (state + localStorage)
                 |
     scoring.js -+- aiInsights.js
                 |
  PilgrimView / ParkingView / AdminView / MapView / AIPanel
```

## 6. Data model

**Route**: id, name, from, to, mode, distanceKm, baseTimeMin, congestion (0-100), safety (0-100), accessibility, blocked, path[].

**Parking zone**: id, name, node, capacity, occupancy, distanceKm, congestionToDest.

**Node**: id, name, coords[lat,lng].

## 7. Route scoring logic

```
score = safety*0.35 + (100-congestion)*0.35 + speed*0.20 + accessibility*0.10
```

- speed = max(0, 100 - effectiveTime), where effectiveTime = baseTime * (1 + congestion/100).
- Blocked routes score 0.
- In Emergency Mode, routes with congestion >= 70% are also forced to 0.
- Highest score = recommended. Congestion maps to colour: <40 green, 40-69 yellow, >=70 red; blocked = gray.

**Parking score**: availability%*0.5 + (100-congestionToDest)*0.3 + proximity*0.2. Status: >=50% green, 20-49% yellow, <20% red.

## 8. AI-assisted workflow explanation

No paid model is used. generateInsights() ranks routes and parking, then fills natural-language templates: it recommends the top route, warns against the worst (blocked or >70% congestion), names the best parking zone, and flags full lots. Emergency Mode prepends a safety notice. The result reads like an assistant while remaining fully deterministic and offline.

## 9. Setup instructions

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to /dist
npm run preview  # preview the build
```

## 10. Deployment instructions

**Netlify**: Import from Git -> GitLab -> select the kumbhflow repo. Build command `npm run build`, publish directory `dist`, base directory blank. public/_redirects handles SPA routing.

**Vercel**: Import the repo; framework auto-detected as Vite. vercel.json handles SPA rewrites.

Both free tiers work with no paid services or API keys.

## 11. Security note

Admin access is currently unauthenticated for demo purposes so judges can reach the control panel easily. Production would use GitLab/OAuth login with role-based access control (RBAC), so only authorized traffic controllers can modify routes and parking.

## 12. Future scope

- Real-time feeds from CCTV/IoT crowd sensors and GPS shuttle tracking.
- Multi-language pilgrim interface and SMS/IVR guidance for feature phones.
- Predictive congestion forecasting and historical analytics.
- Integration with official emergency-response and railway systems.

## 13. Hackathon submission notes

- Track: Transportation & Mobility Management.
- Built in one day, frontend-only, zero paid services.
- Demo-ready: admin edits visibly change pilgrim recommendations live.

---

## 14. Demo video script (~2.5 minutes)

1. **(0:00) Hook** - "Mahakumbh moves tens of millions of pilgrims. KumbhFlow helps them move safely and helps administrators prevent congestion before it becomes a crisis."
2. **(0:20) Pilgrim view** - Pick Prayagraj Junction -> Sangam Ghat. Point at the best route star, the congestion/safety/accessibility badges, and the colour-coded map.
3. **(0:50) AI Insights** - Read the panel aloud: "Notice it recommends R3 via shuttle and warns against R2 at 88% congestion - fully offline, rule-based."
4. **(1:15) Parking** - Show Green/Yellow/Red zones and the recommended lot.
5. **(1:40) Admin (the wow moment)** - Block R3 and drag R1 congestion to 90%. Switch back to Pilgrim: the recommendation has changed live.
6. **(2:10) Emergency Mode** - Activate it; show high-risk routes excluded and the red banner. Close with the tagline and the simulated-data disclaimer.

## 15. Five-slide presentation outline

1. **Title** - KumbhFlow + tagline + track.
2. **Problem** - Scale of Mahakumbh mobility; congestion, safety, and parking pain.
3. **Solution** - Pilgrim guidance + admin control + AI insights + emergency mode (screenshot).
4. **How it works** - Architecture diagram, scoring formula, offline rule-based AI.
5. **Impact & future** - Demo-ready today; real sensor feeds, multilingual, predictive forecasting next.

## 16. Suggested submission form answers

- **What it does**: A dual-view dashboard giving pilgrims scored route/parking recommendations and giving administrators live controls that instantly reshape guidance, including an emergency diversion mode.
- **Tech**: React + Vite, Tailwind, Leaflet/OpenStreetMap, localStorage. 100% free, no paid APIs, frontend-only.
- **AI angle**: Deterministic rule-based scoring + natural-language insight generation (no paid LLM).
- **Disclaimer**: All data simulated for demo.

## 17. Final checklist before submission

1. npm install && npm run dev runs clean.
2. Map tiles load; markers + coloured lines render.
3. Admin block/congestion/occupancy edits change Pilgrim + AI panel live.
4. Emergency Mode shows banner and drops high-risk routes.
5. Refresh persists changes (localStorage); "Reset demo data" restores defaults.
6. npm run build succeeds, then deploy to Netlify/Vercel.
7. Record the Loom; double-check the disclaimer is visible.
8. Live URL added to README and submission form.

## 18. Disclaimer

All data in this application is **simulated for demonstration purposes only** and does not represent real-time conditions at Mahakumbh.
