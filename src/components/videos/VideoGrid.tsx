import React from 'react';
import { motion } from 'framer-motion';
import { Video } from '../../data/mockVideos';
import { VideoCard } from './VideoCard';

interface VideoGridProps {
  videos: Video[];
  loading: boolean;
}

export const VideoGrid: React.FC<VideoGridProps> = ({ videos, loading }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="bg-white rounded-xl h-64 animate-pulse shadow-sm" />
        ))}
      </div>
    );
  }

  if (videos.length === 0) {
    return (
      <div className="text-center py-16 text-gray-500">
        没有找到相关视频哦~
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {videos.map((video, index) => (
        <motion.div
          key={video.bvid}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
        >
          <VideoCard video={video} />
        </motion.div>
      ))}
    </div>
  );
};