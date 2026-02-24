// C:\Users\NACKV\.gemini\antigravity\scratch\portfolio-pro\frontend\src\components\Hero.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Facebook, Instagram, Twitter, Linkedin, Github, Youtube } from 'lucide-react';

const images = [
    'https://images.unsplash.com/photo-1614162485128-e4ec99c436d7?auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80',
];

const Hero = () => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % images.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const socialLinks = [
        { icon: <Facebook size={24} />, href: 'https://facebook.com', label: 'Facebook' },
        { icon: <Instagram size={24} />, href: 'https://instagram.com', label: 'Instagram' },
        { icon: <Twitter size={24} />, href: 'https://twitter.com', label: 'Twitter' },
        { icon: <Linkedin size={24} />, href: 'https://linkedin.com', label: 'LinkedIn' },
        { icon: <Github size={24} />, href: 'https://github.com', label: 'GitHub' },
        { icon: <Youtube size={24} />, href: 'https://youtube.com', label: 'YouTube' },
    ];

    return (
        <section id="home" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            {/* Slideshow */}
            <div className="absolute inset-0 z-0">
                <AnimatePresence mode="wait">
                    <motion.img
                        key={index}
                        src={images[index]}
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5 }}
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                </AnimatePresence>
                <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-dark/20 via-transparent to-dark"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 text-center px-4 max-w-4xl">
                <motion.h1
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl md:text-7xl font-bold mb-6 text-white tracking-tight"
                >
                    I am <span className="text-gradient">Musafiri</span>
                </motion.h1>

                <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-xl md:text-2xl text-gray-300 mb-10 font-light"
                >
                    Electrical engineerimg . Connect with me on social media.
                </motion.p>

                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex flex-wrap justify-center gap-6"
                >
                    {socialLinks.map((link, i) => (
                        <motion.a
                            key={i}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.2, rotate: 5 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-4 glass rounded-full text-white hover:text-primary transition-colors bg-white/5"
                            aria-label={link.label}
                        >
                            {link.icon}
                        </motion.a>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
