import './App.css'
import { Route, Switch } from "wouter";

import TreasureHuntListView from './views/hunt/TreasureHuntListView';
import TreasureHuntDetailView from './views/hunt/TreasureHuntDetailView';
import CommunityView from './views/community/CommunityView';

function App() {
  return (
    <Switch>
        <Route path="/hunts" component={TreasureHuntListView} />
        <Route path="/hunts/:id" component={TreasureHuntDetailView} />

        <Route path="/community" component={CommunityView} />
    </Switch>
  )
}

export default App
