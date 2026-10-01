import './App.css'
import { Route, Switch } from "wouter";

import { mockAttempts, mockTreasureHunts } from './mocks/mockHunts'
import TreasureHuntListView from './views/TreasureHuntListView';

function App() {
  return (
    <Switch>
        <Route path="/hunts">
            <TreasureHuntListView hunts={mockTreasureHunts} huntAttempts={mockAttempts}/>
        </Route>   
    </Switch>
  )
}

export default App
