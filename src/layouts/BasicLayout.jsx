import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { Outlet } from 'react-router';

const BasicLayout = () => {
    return (
        <div>
            {/* Navbar Component */}
            <Navbar />

            {/* Main Content Area */}
            <Outlet />

            {/* Footer Component */}
            <Footer />
        </div>
    );
};

export default BasicLayout;