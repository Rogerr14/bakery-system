import { createBrowserRouter } from "react-router-dom";
import LoginView from "./components/authentication/login.view";
import HomePage from "./components/home/home.view";



export const router = createBrowserRouter([
    {
        path: "/login",
        element: <LoginView/>
    },
    {
        path:"/home",
        element: <HomePage/>
    }
])