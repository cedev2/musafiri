// C:\Users\NACKV\.gemini\antigravity\scratch\portfolio-pro\frontend\src\components\VideoSection.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

const VideoSection = () => {
    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchVideos = async () => {
            try {
                const response = await axios.get('http://localhost/portfolio-pro/backend/api/video.php?all');
                setVideos(Array.isArray(response.data) ? response.data : [response.data]);
            } catch (err) {
                console.error("Error fetching videos:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchVideos();
    }, []);

    const getEmbedUrl = (url) => {
        if (!url) return '';
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : '';
    };

    return (
        <section id="video" className="py-24 bg-dark">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl font-bold mb-4 text-white"
                >
                    Video <span className="text-gradient">Gallery</span>
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-gray-400 mb-12 max-w-2xl mx-auto"
                >
                    Explore all the content I've shared.
                </motion.p>

                {loading ? (
                    <div className="flex items-center justify-center min-h-[400px]">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {videos.length > 0 ? videos.map((video) => {
                            const embedUrl = getEmbedUrl(video.youtube_url);
                            return embedUrl ? (
                                <motion.div
                                    key={video.id}
                                    initial={{ scale: 0.95, opacity: 0 }}
                                    whileInView={{ scale: 1, opacity: 1 }}
                                    viewport={{ once: true }}
                                    className="relative rounded-2xl overflow-hidden glass shadow-xl p-4 transition-transform hover:scale-[1.02]"
                                >
                                    <div className="aspect-video mb-4">
                                        <iframe
                                            className="w-full h-full rounded-xl"
                                            src={embedUrl}
                                            title={`Video ${video.id}`}
                                            frameBorder="0"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            allowFullScreen
                                        ></iframe>
                                    </div>
                                    <div className="text-left px-2">
                                        <p className="text-xs text-gray-500">
                                            {video.created_at ? `Uploaded on ${new Date(video.created_at).toLocaleDateString()}` : 'Date unknown'}
                                        </p>
                                    </div>
                                </motion.div>
                            ) : null;
                        }) : (
                            <div className="col-span-full py-20 flex flex-col items-center justify-center text-gray-500">
                                <Play size={64} className="mb-4 opacity-20" />
                                <p>No videos available yet.</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
};

export default VideoSection;
