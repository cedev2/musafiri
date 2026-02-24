import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import VideoSection from '../components/VideoSection';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';

const VideoPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-dark min-h-screen text-white">
            <Navbar />
            <div className="pt-20">
                <VideoSection />
            </div>
            <Footer />
        </div>
    );
};

export default VideoPage;
