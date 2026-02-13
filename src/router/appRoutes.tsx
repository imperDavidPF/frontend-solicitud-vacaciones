import { createBrowserRouter } from "react-router";
import { Login } from "../pages/Login";
import { ChangePassword } from "../pages/ChangePassword";
import { Home } from "../pages/Home";
import { Historial } from "../pages/Historial";


export const appRoutes = createBrowserRouter([
    {
        path: '/login',
        element: <Login/>
    },
    {
        path: '/changePassword',
        element: <ChangePassword/>
    },
    {
        path: '/home',
        element: <Home/>
    },
    {
        path: '/historial',
        element: <Historial/>
    }
])