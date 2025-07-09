import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Home from '../pages/Home/Home';

const BasicLayout = () => {
    return (
        <div>
            {/* Navbar Component */}
            <Navbar />

            {/* Main Content Area */}
            <Home />

            {/* Footer Component */}
            <Footer />
        </div>
    );
};

export default BasicLayout;