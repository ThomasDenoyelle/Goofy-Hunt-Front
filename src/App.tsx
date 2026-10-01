import './App.css'
import TreasureHuntCard from './components/hunt/TreasureHuntCard'
import { mockTreasureHunts } from './mocks/mockHunts'

function App() {
  return (
    <>
      {mockTreasureHunts.map((hunt) => (
          <TreasureHuntCard
              key={hunt.id}
              hunt={hunt}
          />
      ))}
    </>
  )
}

export default App
