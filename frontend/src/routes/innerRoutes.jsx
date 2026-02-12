import React from 'react'
import { useRoutes } from 'react-router-dom';
import { jwtDecode } from "jwt-decode";
import Profile from '../components/pages/signUp/Profile';
import VolunteerList from '../components/pages/volunteerList';
import CreatePost from '../components/pages/organization/createPost';
import NotFound from '../components/pages/NotFound';
import RestrictionRouter from '../components/pages/RestrictRouter';
import Post from '../components/pages/volunteer/Post';
import PrevPost from '../components/pages/organization/prevPost';
import Report from '../components/pages/volunteer/Report';
import AboutEvent from '../components/pages/organization/AboutEvent';
import AboutVolunteer from '../components/pages/organization/AboutVolunteer';
import Applied from '../components/pages/volunteer/Applied';
import ApprovedEvent from '../components/pages/volunteer/ApprovedEvent';

const InnerRoutes = () => {
    let hasToken = localStorage.getItem("accessTokenForVolunteer");
    let user = hasToken ? jwtDecode(hasToken) : null;

    let element = useRoutes([
        {
            path: "/",
            element: <Profile />
        }, {
            path: "/volunteerList",
            element: user.type === "organization" ? <VolunteerList /> : <RestrictionRouter />
        }, {
            path: "/createPost",
            element: user.type === "organization" ? <CreatePost /> : <RestrictionRouter />
        }, {
            path: "/post",
            element: user.type === "volunteer" ? <Post /> : <RestrictionRouter />
        }, {
            path: "/prevPost",
            element: user.type === "organization" ? <PrevPost /> : <RestrictionRouter />
        }, {
            path: "/report",
            element: user.type === "volunteer" ? <Report /> : <RestrictionRouter />
        }, {
            path: "/aboutEvent",
            element: user.type === "organization" ? <AboutEvent /> : <RestrictionRouter />
        }, {
            path: "/AboutVolunteer",
            element: user.type == "organization" ? <AboutVolunteer /> : <RestrictionRouter />
        }, {
            path: "/applied",
            element: user.type === "volunteer" ? <Applied /> : <RestrictionRouter />
        },{
            path:"/ApprovedEvent",
            element: user.type === "volunteer" ? <ApprovedEvent /> : <RestrictionRouter />
        }, {
            path: "/*",
            element: <NotFound />
        }
    ]);

    return element;

}

export default InnerRoutes;
