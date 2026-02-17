import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Radio, ExternalLink, ArrowRight } from 'lucide-react';
import { BilibiliService, LiveStatus } from '../services/bilibili';

const Live: React.FC = () => {
  const [status, setStatus] = useState<LiveStatus | null>(null);

  useEffect(() => {
    const fetchStatus = async () => {
      const data = await BilibiliService.getLiveStatus();
      setStatus(data);
    };
    fetchStatus();
  }, []);

  return (
    <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-[60vh]">
      <motion.div 
        className="text-center max-w-2xl"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <div className="mb-8 relative inline-block">
          <div className="w-32 h-32 bg-red-50 rounded-full flex items-center justify-center mx-auto">
            <Radio className="w-16 h-16 text-primary-red animate-pulse" />
          </div>
          {status?.isLive && (
            <div className="absolute -top-2 -right-2 bg-green-500 text-white text-sm font-bold px-3 py-1 rounded-full shadow-lg animate-bounce">
              LIVE NOW
            </div>
          )}
        </div>

        <h1 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">
          {status?.isLive ? '正在直播中！' : '前往B站直播间'}
        </h1>
        
        <p className="text-xl text-gray-600 mb-10">
          {status?.title || '关注直播间，不错过每一次精彩~'}
        </p>

        <a 
          href={status?.url || 'https://live.bilibili.com/1226214'} 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-3 bg-gradient-to-r from-primary-red to-primary-blue text-white px-10 py-4 rounded-full text-lg font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
        >
          <span>立即前往</span>
          <ArrowRight className="w-5 h-5" />
        </a>
        
        <div className="mt-8 text-sm text-gray-400">
          直播间 ID: 1226214
        </div>
      </motion.div>
    </div>
  );
};

export default Live;