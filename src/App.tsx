import './App.css'
import { Route, Switch } from "wouter";

import TreasureHuntListView from './views/hunt/TreasureHuntListView';
import TreasureHuntDetailView from './views/hunt/TreasureHuntDetailView';

function App() {
  return (
    <Switch>
        <Route path="/hunts" component={TreasureHuntListView} />
        <Route path="/hunts/:id" component={TreasureHuntDetailView} />
    </Switch>
  )
}

export default App
