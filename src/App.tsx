import './App.css'
import { Route, Switch } from "wouter";

import TreasureHuntListView from './views/hunt/TreasureHuntListView';

function App() {
  return (
    <Switch>
        <Route path="/hunts">
            <TreasureHuntListView/>
        </Route>   
    </Switch>
  )
}

export default App
