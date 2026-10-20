import './App.css'
import { Route, Switch } from "wouter";

import TreasureHuntListView from './views/hunt/TreasureHuntListView';
import TreasureHuntDetailView from './views/hunt/TreasureHuntDetailView';
import CommunityView from './views/community/CommunityView';
import AuthProvider from './contexts/authProvider';
import ProtectedRoute from './components/ProtectedRoute';
import MobileLayout from './components/layout/MobileLayout';
import LandingView from './views/home/LandingView';

const HuntsPage = () => (
  <MobileLayout>
    <TreasureHuntListView />
  </MobileLayout>
);

const CommunityPage = () => (
  <MobileLayout>
    <CommunityView />
  </MobileLayout>
);

function App() {
  return (
    <AuthProvider>
      <Switch>
        <Route path="/landing" component={LandingView} />

        <ProtectedRoute path="/hunts" component={HuntsPage} />
        <ProtectedRoute path="/hunts/:id" component={TreasureHuntDetailView} />
        <ProtectedRoute path="/community" component={CommunityPage} />
      </Switch>
    </AuthProvider>
  )
}

export default App
