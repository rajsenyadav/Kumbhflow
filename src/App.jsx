import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import PilgrimView from './pages/PilgrimView'
import ParkingView from './pages/ParkingView'
import AdminView from './pages/AdminView'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<PilgrimView />} />
        <Route path="/parking" element={<ParkingView />} />
        <Route path="/admin" element={<AdminView />} />
      </Routes>
    </Layout>
  )
}
