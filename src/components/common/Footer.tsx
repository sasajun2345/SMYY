import React from 'react';
import { Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-8 mt-auto">
      <div className="container mx-auto px-4 text-center">
        <div className="flex justify-center items-center space-x-2 text-gray-600 mb-4">
          <span>Made with</span>
          <Heart className="w-4 h-4 text-primary-red fill-current animate-pulse" />
          <span>for 世弥Yoya</span>
        </div>
        <div className="text-sm text-gray-400">
          <p>© {new Date().getFullYear()} Shimi Yoya Fan Website. All rights reserved.</p>
          <p className="mt-2">非官方应援站 | 仅供学习交流使用</p>
        </div>
      </div>
    </footer>
  );
};