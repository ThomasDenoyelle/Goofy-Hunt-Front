import { createContext, useContext } from "react";
import type { iAuthContext } from "../types/auth";

export const AuthContext = createContext<iAuthContext | null >(null);

export default function useAuthContext(){
    const context = useContext(AuthContext);

    if (!context){
        throw new Error("The context must be defined.");   
    }

    return context;
}