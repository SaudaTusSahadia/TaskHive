import React from 'react';
import HeroSlider from '../../components/shared/HeroSlider';
import TestimonialSection from '../../components/shared/TestimonialSlider';    
import TopWorkers from '../../components/shared/TopWorkers';

const Home = () => {
    return (
        <div>
            <HeroSlider />
            <TopWorkers />
            <TestimonialSection />
        </div>
    );
};

export default Home;