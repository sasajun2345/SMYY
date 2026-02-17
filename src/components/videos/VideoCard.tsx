import React from 'react';
import { motion } from 'framer-motion';
import { PlayCircle, MessageSquare, Clock } from 'lucide-react';
import { Video } from '../../data/mockVideos';

interface VideoCardProps {
  video: Video;
}

export const VideoCard: React.FC<VideoCardProps> = ({ video }) => {
  return (
    <motion.a
      href={`https://www.bilibili.com/video/${video.bvid}`}
      target="_blank"
      rel="noopener noreferrer"
      className="block group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 relative"
      whileHover={{ y: -5 }}
    >
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={video.cover} 
          alt={video.title}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
        <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
          {video.duration}
        </div>
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <PlayCircle className="w-12 h-12 text-white drop-shadow-lg" />
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="text-gray-800 font-bold line-clamp-2 mb-2 group-hover:text-primary-blue transition-colors text-sm md:text-base h-10 md:h-12">
          {video.title}
        </h3>
        
        <div className="flex items-center justify-between text-xs text-gray-500 mt-2">
          <div className="flex items-center space-x-3">
            <span className="flex items-center space-x-1" title="播放量">
              <PlayCircle className="w-3 h-3" />
              <span>{video.playCount > 10000 ? `${(video.playCount/10000).toFixed(1)}万` : video.playCount}</span>
            </span>
            <span className="flex items-center space-x-1" title="弹幕数">
              <MessageSquare className="w-3 h-3" />
              <span>{video.danmakuCount}</span>
            </span>
          </div>
          <div className="flex items-center space-x-1" title="发布日期">
            <Clock className="w-3 h-3" />
            <span>{video.publishDate}</span>
          </div>
        </div>
      </div>
    </motion.a>
  );
};