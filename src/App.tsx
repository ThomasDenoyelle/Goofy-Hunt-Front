import './App.css'
import { Route, Switch } from "wouter";

import TreasureHuntListView from './views/hunt/TreasureHuntListView';
import TreasureHuntDetailView from './views/hunt/TreasureHuntDetailView';
import CommunityView from './views/community/CommunityView';
import AuthProvider from './contexts/authProvider';
import MobileLayout from './components/layout/MobileLayout';

function App() {
  return (
    <AuthProvider>
      <Switch>
          <Route path="/hunts" >
            <MobileLayout>
                <TreasureHuntListView />
            </MobileLayout>
          </Route>
          <Route path="/hunts/:id">
            <MobileLayout>
                <TreasureHuntDetailView />
            </MobileLayout>
          </Route>

          <Route path="/community">
            <MobileLayout>
                <CommunityView />
            </MobileLayout>
          </Route>
      </Switch>
    </AuthProvider>
    
  )
}

export default App
