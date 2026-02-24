// C:\Users\NACKV\.gemini\antigravity\scratch\portfolio-pro\frontend\src\App.jsx
import React from 'react';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import VideoSection from './components/VideoSection';
import ContactForm from './components/ContactForm';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import VideoPage from './pages/VideoPage';
import HireMePage from './pages/HireMePage';

import Footer from './components/Footer';

const Home = () => (
    <>
        <Navbar />
        <Hero />
        <Footer />
    </>
);

function App() {
    return (
        <BrowserRouter>
            <div className="bg-dark min-h-screen text-white selection:bg-primary selection:text-white">
                <Toaster position="bottom-right" reverseOrder={false} />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/video" element={<VideoPage />} />
                    <Route path="/hire-me" element={<HireMePage />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;
