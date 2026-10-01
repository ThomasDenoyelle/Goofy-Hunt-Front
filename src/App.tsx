import './App.css'
import TreasureHuntList from './components/hunt/TreasureHuntList'
import { mockTreasureHunts } from './mocks/mockHunts'

function App() {
  return (
    <>
      <TreasureHuntList hunts={mockTreasureHunts} />
    </>
  )
}

export default App
