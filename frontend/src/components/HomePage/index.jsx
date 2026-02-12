import React from 'react'
import Navbar from './Navbar';
import Routes from '../../routes';
import { BrowserRouter } from 'react-router-dom';

const HomePage = () => {
    let hasToken = localStorage.getItem("accessTokenForVolunteer");
    return (
        hasToken ? <BrowserRouter><Navbar /></BrowserRouter>  : (
            <BrowserRouter><Routes /></BrowserRouter>
        )
    )
}

export default HomePage;