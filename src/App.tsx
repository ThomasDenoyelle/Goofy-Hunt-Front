import './App.css'
import { Redirect, Route, Switch } from "wouter";

import TreasureHuntListView from './views/hunt/TreasureHuntListView';
import TreasureHuntDetailView from './views/hunt/TreasureHuntDetailView';
import CommunityView from './views/community/CommunityView';
import AuthProvider from './contexts/authProvider';
import ProtectedRoute from './components/ProtectedRoute';
import MobileLayout from './components/layout/MobileLayout';
import LandingView from './views/home/LandingView';
import useAuthContext from './contexts/useAuthContext';
import LoginView from './views/auth/LoginView';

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

const LoginPage = () => (
  <MobileLayout>
    <LoginView />
  </MobileLayout>
);

const RootRouter = () => {
  const { isAuthenticated } = useAuthContext();
  return isAuthenticated ? <Redirect to="/" replace /> : <Redirect to="/landing" replace />;
};

function App() {
  return (
    <AuthProvider>
      <Switch>
        <Route path="/landing" component={LandingView} />
        <Route path="/login" component={LoginPage} />

        <ProtectedRoute path="/hunts" component={HuntsPage} />
        <ProtectedRoute path="/hunts/:id" component={TreasureHuntDetailView} />
        <ProtectedRoute path="/community" component={CommunityPage} />

        <Route path="/" component={RootRouter} />
      </Switch>
    </AuthProvider>
  )
}

export default App
