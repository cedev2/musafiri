// C:\Users\NACKV\.gemini\antigravity\scratch\portfolio-pro\frontend\src\components\ContactForm.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { toast } from 'react-hot-toast';

const ContactForm = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('idle'); // idle, loading, success, error

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('loading');
        try {
            await axios.post('http://localhost/portfolio-pro/backend/api/contact.php', formData);
            setStatus('success');
            toast.success('Message sent! I will get back to you soon.');
            setFormData({ name: '', email: '', message: '' });
            setTimeout(() => setStatus('idle'), 3000);
        } catch (err) {
            setStatus('error');
            toast.error('Failed to send message. Please try again.');
            setTimeout(() => setStatus('idle'), 3000);
        }
    };

    const inputClasses = "w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-white placeholder-gray-500";

    return (
        <section id="contact" className="py-24 relative overflow-hidden">
            <div className="absolute top-0 right-0 -z-10 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full"></div>
            <div className="absolute bottom-0 left-0 -z-10 w-[500px] h-[500px] bg-secondary/20 blur-[120px] rounded-full"></div>

            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl font-bold mb-4 text-white"
                    >
                        Hire <span className="text-gradient">Me</span>
                    </motion.h2>
                    <p className="text-gray-400">Have a project in mind? Contact me and let's build something amazing together.</p>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="glass p-8 rounded-3xl"
                >
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2 ml-1">Your Name</label>
                            <input
                                type="text"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                placeholder="John Doe"
                                className={inputClasses}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2 ml-1">Email Address</label>
                            <input
                                type="email"
                                required
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                placeholder="john@example.com"
                                className={inputClasses}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2 ml-1">Message</label>
                            <textarea
                                required
                                rows="5"
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                placeholder="Tell me about your project..."
                                className={inputClasses}
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            disabled={status === 'loading'}
                            className="w-full py-4 bg-primary hover:bg-blue-600 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 transform active:scale-95 disabled:opacity-50 disabled:scale-100 shadow-xl shadow-primary/20"
                        >
                            {status === 'loading' ? (
                                <Loader2 className="animate-spin" />
                            ) : status === 'success' ? (
                                <CheckCircle />
                            ) : status === 'error' ? (
                                <AlertCircle />
                            ) : (
                                <Send size={20} />
                            )}
                            {status === 'loading' ? 'Sending...' : status === 'success' ? 'Sent!' : 'Send Message'}
                        </button>
                    </form>
                </motion.div>
            </div>
        </section>
    );
};

export default ContactForm;
