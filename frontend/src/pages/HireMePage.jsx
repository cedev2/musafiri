import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';

const HireMePage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-dark min-h-screen text-white">
            <Navbar />
            <div className="pt-20">
                <ContactForm />
            </div>
            <Footer />
        </div>
    );
};

export default HireMePage;
