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
import RegisterView from './views/auth/RegisterView';
import HomeView from './views/home/HomeView';
import TreasureHuntFinishedView from './views/hunt/TreasureHuntFinishedView';
import MeProfilView from './views/user/MeProfilView';
import MeProfilEditView from './views/user/MeProfilEditView';
import UserProfilView from './views/user/UserProfilView';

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

const FinishedHuntPage = () => (
  <MobileLayout>
    <TreasureHuntFinishedView />
  </MobileLayout>
)
  
;

const RootRouter = () => {
  const { isAuthenticated } = useAuthContext();
  return isAuthenticated ? <Redirect to="/" replace /> : <Redirect to="/landing" replace />;
};

const HomePage = () => (
  <MobileLayout>
    <HomeView />
  </MobileLayout>
);

const MeProfilPage = () => (
  <MobileLayout>
    <MeProfilView />
  </MobileLayout>
);

const ProfileEditPage = () => (
  <MobileLayout>
    <MeProfilEditView />
  </MobileLayout>
);

const UserProfilPage = () => (
  <MobileLayout>
    <UserProfilView />
  </MobileLayout>
);


function App() {
  return (
    <AuthProvider>
      <Switch>
        <Route path="/landing" component={LandingView} />
        <Route path="/login" component={LoginView} />
        <Route path="/register" component={RegisterView} />

        <ProtectedRoute path="/" component={HomePage} />
        <ProtectedRoute path="/users/me" component={MeProfilPage} />
        <ProtectedRoute path="/users/me/edit" component={ProfileEditPage} />
        <ProtectedRoute path="/hunts" component={HuntsPage} />
        <ProtectedRoute path="/hunts/:id" component={TreasureHuntDetailView} />
        <ProtectedRoute path="/users/:id" component={UserProfilPage} />
        <ProtectedRoute path="/community" component={CommunityPage} />
        <Route path="/hunts/:id/finished" component={FinishedHuntPage}/>

        <Route path="/" component={RootRouter} />
      </Switch>
    </AuthProvider>
  )
}

export default App
