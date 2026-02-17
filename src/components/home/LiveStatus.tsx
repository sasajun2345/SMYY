import React from 'react';
import { motion } from 'framer-motion';
import { Radio, ExternalLink } from 'lucide-react';

export const LiveStatus: React.FC = () => {
  const liveUrl = "https://live.bilibili.com/1226214";

  return (
    <div className="container mx-auto px-4 -mt-16 relative z-20">
      <motion.div 
        className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-100 max-w-4xl mx-auto"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <div className="p-6 md:p-8 flex flex-col md:flex-row items-center gap-6">
          {/* Status Indicator */}
          <div className="flex-shrink-0 relative">
            <div className="w-24 h-24 rounded-full flex items-center justify-center bg-gray-100">
              <Radio className="w-10 h-10 text-primary-red" />
            </div>
          </div>

          {/* Info */}
          <div className="flex-grow text-center md:text-left">
            <h2 className="text-xl font-bold mb-2 text-gray-800">
              直播间
            </h2>
            <p className="text-gray-600 mb-4 line-clamp-1">点击右侧按钮跳转至B站直播间</p>
          </div>

          {/* Action */}
          <div className="flex-shrink-0">
            <a 
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-red to-primary-blue text-white px-6 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
            >
              <span>前往直播间</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
