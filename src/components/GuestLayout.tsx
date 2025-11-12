import { Navigate, Outlet } from "react-router-dom"
import { ContextProvider, useStateContext } from "../context/ContextProvider"


export default function GuestLayout(){
    const {token} = useStateContext()

    if(token){
        <Navigate to="/"></Navigate>
    }

    return(
        <div>
            <Outlet />
        </div>
    )
}