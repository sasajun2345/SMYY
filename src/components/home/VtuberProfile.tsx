import React from 'react';
import { motion } from 'framer-motion';
import { Copy, MessageCircle } from 'lucide-react';

export const VtuberProfile: React.FC = () => {
  const fanGroup = "1108648146";

  const copyGroup = () => {
    navigator.clipboard.writeText(fanGroup);
    alert('群号已复制！');
  };

  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12 max-w-5xl mx-auto">
          {/* Avatar / Tachie */}
          <motion.div 
            className="w-full md:w-1/2 flex justify-center"
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="relative w-64 h-80 md:w-80 md:h-[500px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform rotate-3 hover:rotate-0 transition-transform duration-500 group">
               <img 
                 src="/SMYY.png" 
                 alt="世弥Yoya"
                 className="w-full h-full object-cover absolute inset-0 transition-opacity duration-500 opacity-100 group-hover:opacity-0"
               />
               <img 
                 src="/SMYY2.png" 
                 alt="世弥Yoya"
                 className="w-full h-full object-cover absolute inset-0 transition-opacity duration-500 opacity-0 group-hover:opacity-100"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-6 pointer-events-none">
                 <span className="text-white font-bold text-xl">世弥Yoya</span>
               </div>
            </div>
          </motion.div>

          {/* Intro Text */}
          <motion.div 
            className="w-full md:w-1/2 space-y-6"
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="flex flex-col items-start gap-4">
              <div className="inline-block px-4 py-1 bg-primary-red text-white rounded-full text-sm font-semibold">自我介绍</div>
              
              <motion.h2 
                className="text-3xl md:text-4xl font-bold text-gray-800 cursor-default"
                whileHover={{ scale: 1.05, textShadow: "0px 0px 8px rgba(255, 223, 0, 0.5)" }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                天才饿魔闪亮登场✨
              </motion.h2>
            </div>

            <p className="text-lg text-gray-600 leading-relaxed">
              正在努力用歌声征服世界！<br/>
              自分の進むべき道に辿り着く。
            </p>

            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
              <h3 className="font-bold text-gray-800 flex items-center gap-2 mb-3">
                <MessageCircle className="w-5 h-5 text-primary-red" />
                饿魔的美食攻略
              </h3>
              <div className="flex items-center gap-4 bg-white p-3 rounded-lg border border-gray-200">
                <span className="text-2xl font-mono text-gray-600 tracking-wider select-all">
                  {fanGroup}
                </span>
                <button 
                  onClick={copyGroup}
                  className="ml-auto p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors"
                  title="复制群号"
                >
                  <Copy className="w-5 h-5" />
                </button>
              </div>
              <p className="text-xs text-gray-400 mt-2">
                点击按钮复制粉丝群号，欢迎加入大家庭！
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};