import { Route, Redirect, type RouteProps } from "wouter";
import useAuthContext from "../contexts/useAuthContext"; 

export default function ProtectedRoute(props: RouteProps) {
    const { isAuthenticated } = useAuthContext();

    if (!isAuthenticated) {
        return <Redirect to="/login" replace />;
    }

    return <Route {...props} />;
}