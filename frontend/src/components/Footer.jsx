import React from 'react';

const Footer = () => {
    return (
        <footer className="py-8 text-center text-gray-500 text-sm border-t border-white/5 bg-dark">
            <p>&copy; {new Date().getFullYear()} Musafiri. All rights reserved.</p>
            <p className="mt-2 text-xs font-medium tracking-widest opacity-80 uppercase">
                Powered by <a
                    href="https://heloxtech.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#00f3ff] hover:text-[#00d8e6] transition-all duration-300 drop-shadow-[0_0_8px_rgba(0,243,255,0.6)] hover:drop-shadow-[0_0_12px_rgba(0,243,255,0.8)]"
                >
                    HELOX TECH
                </a>
            </p>
        </footer>
    );
};

export default Footer;
