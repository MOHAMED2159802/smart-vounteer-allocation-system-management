import React from 'react'
import { jwtDecode } from "jwt-decode";
import { useRoutes } from "react-router-dom"
import SignUp from '../components/pages/signUp/signUp';
import LoginPage from '../components/HomePage/LoginPage';
import RestrictRouter from '../components/pages/signUp/Profile';

const routes = () => {
    let hasToken = localStorage.getItem("accessToken");
    let user = hasToken ? jwtDecode(hasToken) : null;

    let element =useRoutes([
        {
            path:"/",
            element: <LoginPage />
        },{
            path:"/signup",
            element: <SignUp />
        },{
            path:"/volunteerList",
            element: <RestrictRouter />
        }
    ]);

    return element;

}       

export default routes;