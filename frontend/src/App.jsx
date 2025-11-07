import { Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'


export default function App(){
  return (
    <div>
      <div className="container py-6">
        <Routes>
          <Route path="/" element={<Dashboard />} />

        </Routes>
      </div>
    </div>
  )
}
