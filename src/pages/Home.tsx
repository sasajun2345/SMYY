import React, { useState, useEffect } from 'react';
import { HeroBanner } from '../components/home/HeroBanner';
import { LiveStatus } from '../components/home/LiveStatus';
import { VtuberProfile } from '../components/home/VtuberProfile';
import { VideoGrid } from '../components/videos/VideoGrid';
import { BilibiliService } from '../services/bilibili';
import { Video, MOCK_VIDEOS } from '../data/mockVideos';

const Home: React.FC = () => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 模拟加载静态配置的视频
    setLoading(true);
    // 简单延迟模拟加载感，也可以直接 setVideos(MOCK_VIDEOS)
    const timer = setTimeout(() => {
      setVideos(MOCK_VIDEOS);
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20">
      <HeroBanner />
      <LiveStatus />
      <VtuberProfile />
      
      {/* Videos Section */}
      <section className="container mx-auto px-4 py-12" id="videos">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">精选视频</h2>
          <p className="text-gray-500">这里有饿魔的精彩时刻哦！</p>
        </div>

        <VideoGrid videos={videos} loading={loading} />
      </section>
    </div>
  );
};

export default Home;