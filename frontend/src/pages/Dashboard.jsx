import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import {
    LogOut,
    LayoutDashboard,
    MessageSquare,
    Video,
    Save,
    Trash2,
    Calendar,
    User,
    Mail,
    Loader2,
    Reply
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import Footer from '../components/Footer';

const Dashboard = () => {
    const [messages, setMessages] = useState([]);
    const [videoUrl, setVideoUrl] = useState('');
    const [videoHistory, setVideoHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('adminToken');
        if (!token) {
            navigate('/login');
            return;
        }

        const fetchData = async () => {
            try {
                const [msgRes, vidRes, histRes] = await Promise.all([
                    axios.get('http://localhost/portfolio-pro/backend/api/contact.php'),
                    axios.get('http://localhost/portfolio-pro/backend/api/video.php'),
                    axios.get('http://localhost/portfolio-pro/backend/api/video.php?all')
                ]);
                setMessages(msgRes.data || []);
                setVideoUrl(vidRes.data?.youtube_url || '');
                setVideoHistory(histRes.data || []);
            } catch (err) {
                console.error(err);
                toast.error('Failed to fetch dashboard data');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [navigate]);

    const handleUpdateVideo = async (e) => {
        e.preventDefault();
        if (!videoUrl) {
            toast.error('Please enter a video URL');
            return;
        }
        setSaving(true);
        try {
            await axios.post('http://localhost/portfolio-pro/backend/api/video.php', { youtube_url: videoUrl });
            toast.success('Video URL updated!');
            setVideoUrl(''); // Clear input after successful upload
            // Refresh history
            const histRes = await axios.get('http://localhost/portfolio-pro/backend/api/video.php?all');
            setVideoHistory(histRes.data || []);
        } catch (err) {
            toast.error('Failed to update video URL');
        } finally {
            setSaving(false);
        }
    };

    const handleDeleteVideo = async (id) => {
        if (!window.confirm('Are you sure you want to delete this video from history?')) return;
        try {
            await axios({
                method: 'DELETE',
                url: 'http://localhost/portfolio-pro/backend/api/video.php',
                data: { id }
            });
            toast.success('Video deleted');
            const histRes = await axios.get('http://localhost/portfolio-pro/backend/api/video.php?all');
            setVideoHistory(histRes.data || []);

            // If the deleted video was the current one, reset the input
            const latestRes = await axios.get('http://localhost/portfolio-pro/backend/api/video.php');
            setVideoUrl(latestRes.data?.youtube_url || '');
        } catch (err) {
            toast.error('Failed to delete video');
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        toast.success('Logged out');
        navigate('/');
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-dark">
                <Loader2 className="animate-spin text-primary" size={48} />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-dark flex flex-col md:flex-row">
            {/* Sidebar */}
            <aside className="w-full md:w-64 glass border-r border-white/5 md:h-screen sticky top-0 md:flex flex-col z-20">
                <div className="p-6">
                    <h1 className="text-2xl font-bold text-gradient flex items-center gap-2">
                        <LayoutDashboard /> Admin
                    </h1>
                </div>
                <nav className="flex-1 px-4 py-4 space-y-2">
                    <button className="w-full flex items-center gap-3 px-4 py-3 bg-primary/20 text-primary rounded-xl font-medium">
                        <MessageSquare size={20} /> Messages
                    </button>
                    <button
                        onClick={() => navigate('/video')}
                        className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-white/5 hover:text-white rounded-xl font-medium transition-all"
                    >
                        <Video size={20} /> View Site
                    </button>
                </nav>
                <div className="p-4 border-t border-white/5">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-400/10 rounded-xl font-medium transition-all"
                    >
                        <LogOut size={20} /> Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-y-auto flex flex-col min-h-screen">
                <div className="max-w-5xl mx-auto flex-1 w-full">
                    <header className="mb-12">
                        <h2 className="text-3xl font-bold mb-2 text-white">Portfolio Management</h2>
                        <p className="text-gray-400">View contacts and update site content.</p>
                    </header>

                    {/* Video Update Section */}
                    <div className="grid grid-cols-1 gap-8 mb-12">
                        <div className="glass p-8 rounded-3xl">
                            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2 text-white">
                                <Video className="text-primary" /> Update YouTube Video
                            </h3>
                            <form onSubmit={handleUpdateVideo} className="flex flex-col md:flex-row gap-4 mb-8">
                                <input
                                    type="text"
                                    value={videoUrl}
                                    onChange={(e) => setVideoUrl(e.target.value)}
                                    placeholder="Enter YouTube URL (e.g., https://youtube.com/watch?v=...)"
                                    className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-primary outline-none text-white"
                                />
                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="px-8 py-3 bg-primary hover:bg-blue-600 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                                >
                                    {saving ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
                                    Save
                                </button>
                            </form>

                            <div className="border-t border-white/5 pt-6">
                                <h4 className="text-sm font-medium text-gray-400 mb-4 uppercase tracking-wider">Video Upload History</h4>
                                <div className="space-y-3 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                                    {videoHistory.map((video) => (
                                        <div key={video.id} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5 group">
                                            <div className="flex items-center gap-3 overflow-hidden">
                                                <div className="p-1.5 bg-primary/20 rounded-lg text-primary">
                                                    <Video size={14} />
                                                </div>
                                                <p className="text-sm text-gray-300 truncate font-mono">{video.youtube_url}</p>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <div className="text-[10px] text-gray-500 flex items-center gap-1 whitespace-nowrap">
                                                    <Calendar size={10} /> {new Date(video.created_at || Date.now()).toLocaleDateString()}
                                                </div>
                                                <button
                                                    onClick={() => handleDeleteVideo(video.id)}
                                                    className="p-1.5 text-gray-500 hover:text-red-400 transition-all bg-white/5 rounded-lg"
                                                    title="Delete from history"
                                                >
                                                    <Trash2 size={14} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                    {videoHistory.length === 0 && (
                                        <p className="text-sm text-gray-500 text-center py-2">No video history yet.</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Messages Section */}
                    <div className="grid grid-cols-1 gap-6 mb-12">
                        <h3 className="text-xl font-semibold mb-2 flex items-center gap-2 text-white">
                            <MessageSquare className="text-primary" /> Contact Messages
                        </h3>
                        {messages.length === 0 ? (
                            <div className="glass p-12 rounded-3xl text-center text-gray-500">
                                No messages received yet.
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {messages.map((msg) => (
                                    <motion.div
                                        key={msg.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="glass p-6 rounded-3xl relative"
                                    >
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 bg-primary/20 rounded-lg text-primary">
                                                    <User size={18} />
                                                </div>
                                                <div>
                                                    <h4 className="font-semibold text-white">{msg.name}</h4>
                                                    <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                                                        <Mail size={12} /> {msg.email}
                                                    </div>
                                                </div>
                                            </div>
                                            <a
                                                href={`mailto:${msg.email}?subject=Re: Portfolio Inquiry`}
                                                className="p-2 bg-primary/20 rounded-lg text-primary hover:bg-primary/30 transition-all flex items-center gap-2 text-xs font-bold"
                                            >
                                                <Reply size={14} /> Reply
                                            </a>
                                        </div>
                                        <p className="text-gray-400 text-sm leading-relaxed bg-white/5 p-4 rounded-xl italic">
                                            "{msg.message}"
                                        </p>
                                        <div className="mt-4 text-[10px] text-gray-600 flex items-center gap-1">
                                            <Calendar size={10} /> {new Date(msg.created_at).toLocaleDateString()}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
                <Footer />
            </main>
        </div>
    );
};

export default Dashboard;
