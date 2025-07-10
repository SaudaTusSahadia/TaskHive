import React from 'react';
import Navbar from '../components/layout/Navbar';
import { Outlet } from 'react-router';
import Footer from '../components/layout/Footer';

const AuthLayout = () => {
    return (
        <div>
            <Navbar />
            <Outlet />
            <Footer />
        </div>
    );
};

export default AuthLayout;