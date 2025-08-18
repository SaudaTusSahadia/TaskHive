import React from 'react';
import HeroSlider from '../../components/shared/HeroSlider';
import Testimonials from './Testimonials';
import BestWorkers from './BestWorkers';
import Certifications from './Certifications';
import Volunteering from './Volunteering';
import PersonalHighlights from './PersonalHighlights';
import HowItWorks from './HowItWorks';
import PlatformStats from './PlatformStats';

const Home = () => {
    return (
        <div>
            <HeroSlider />
            <BestWorkers />
            <Testimonials />
            <Certifications />
            <Volunteering />
            <PersonalHighlights />
            <HowItWorks></HowItWorks>
            <PlatformStats></PlatformStats>
        </div>
    );
};

export default Home;