import './App.css'
import { Redirect, Route, Switch } from "wouter";

import TreasureHuntListView from './views/hunt/TreasureHuntListView';
import TreasureHuntDetailView from './views/hunt/TreasureHuntDetailView';
import CommunityView from './views/community/CommunityView';
import AuthProvider from './contexts/authProvider';
import ProtectedRoute from './components/ProtectedRoute';
import LandingView from './views/home/LandingView';
import useAuthContext from './contexts/useAuthContext';
import LoginView from './views/auth/LoginView';
import RegisterView from './views/auth/RegisterView';
import HomeView from './views/home/HomeView';
import TreasureHuntFinishedView from './views/hunt/TreasureHuntFinishedView';
import MeProfilView from './views/user/MeProfilView';
import MeProfilEditView from './views/user/MeProfilEditView';
import UserProfilView from './views/user/UserProfilView';
import Header from "./components/layout/Header.tsx";
import BottomDock from "./components/layout/BottomDock.tsx";
import TeamView from "./views/community/TeamView.tsx";
import GameplayView from './views/gameplay/GamePlayView.tsx';
import ReviewCreateView from './views/review/ReviewCreateView';

const RootRouter = () => {
  const { isAuthenticated } = useAuthContext();
  return isAuthenticated ? <Redirect to="/" replace /> : <Redirect to="/landing" replace />;
};

function App() {
  return (

    <AuthProvider>
        <div className="flex h-dvh flex-col bg-base-100">
            <Header />
            <main className=" flex min-h-0 flex-1 overflow-hidden">
                <Switch>
                    <Route path="/landing" component={LandingView} />
                    <Route path="/login" component={LoginView} />
                    <Route path="/register" component={RegisterView} />

                    <ProtectedRoute path="/" component={HomeView} />
                    <ProtectedRoute path="/users/me" component={MeProfilView} />
                    <ProtectedRoute path="/users/me/edit" component={MeProfilEditView} />
                    <ProtectedRoute path="/hunts" component={TreasureHuntListView} />
                    <ProtectedRoute path="/hunts/:id/gameplay/:attemptId" component={GameplayView} />
                    <ProtectedRoute path="/hunts/:id/reviews/new" component={ReviewCreateView} />
                    <ProtectedRoute path="/hunts/:id" component={TreasureHuntDetailView} />
                    <ProtectedRoute path="/users/:id" component={UserProfilView} />
                    <ProtectedRoute path="/community" component={CommunityView} />
                    <ProtectedRoute path="/teams/:id" component={TeamView} />
                    <Route path="/hunts/:id/finished" component={TreasureHuntFinishedView}/>
                    <ProtectedRoute path="/hunts/:id/finished/:attemptId" component={TreasureHuntFinishedView}/>

                    <Route path="/" component={RootRouter} />
                </Switch>
            </main>
            <BottomDock />
        </div>
    </AuthProvider>
  )
}

export default App
