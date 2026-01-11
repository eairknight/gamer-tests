import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Rewards from './pages/Rewards'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/rewards/:device" element={<Rewards />} />
      </Routes>
    </Router>
  )
}

export default App