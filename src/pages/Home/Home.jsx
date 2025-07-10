import React from 'react';
import HeroSlider from '../../components/shared/HeroSlider';
import Testimonials from './Testimonials';
import BestWorkers from './BestWorkers';
import Certifications from './Certifications';
import Volunteering from './Volunteering';
import PersonalHighlights from './PersonalHighlights';

const Home = () => {
    return (
        <div>
            <HeroSlider />
            <BestWorkers />
            <Testimonials />
            <Certifications />
            <Volunteering />
            <PersonalHighlights />
        </div>
    );
};

export default Home;