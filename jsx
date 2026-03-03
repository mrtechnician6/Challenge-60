import React from 'react';
import { motion } from 'framer-motion';
import { getProtocolDay } from '../utils/dateHelper';

const Dashboard = () => {
  const day = getProtocolDay();
  const progress = (day / 60) * 100;

  return (
    <div className="min-h-screen bg-[#050505] text-white p-8 font-sans">
      {/* Header */}
      <div className="max-w-4xl mx-auto flex justify-between items-end mb-12">
        <div>
          <h1 className="text-orange-600 font-black italic text-4xl tracking-tighter">NIR 60</h1>
          <p className="text-zinc-500 uppercase text-xs tracking-[0.3em]">The Discipline Protocol</p>
        </div>
        <div className="text-right">
          <span className="text-4xl font-light">DAY {day}</span>
          <span className="text-zinc-700 block text-xs">OF 60</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="max-w-4xl mx-auto mb-16">
        <div className="h-1.5 w-full bg-zinc-900 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1.5, ease: "circOut" }}
            className="h-full bg-orange-600 shadow-[0_0_15px_rgba(234,88,12,0.6)]"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {['Cricket', 'Fitness', 'Study', 'Nutrition', 'Mindset', 'Sleep'].map((cat) => (
          <motion.div 
            whileHover={{ y: -5, borderColor: '#ea580c' }}
            className="bg-[#0f0f0f] border border-zinc-800 p-8 rounded-2xl transition-all cursor-pointer"
          >
            <h3 className="text-xl font-bold mb-4">{cat}</h3>
            <div className="flex justify-between items-center">
              <span className="text-xs text-zinc-500 uppercase font-bold tracking-widest">Incomplete</span>
              <div className="w-6 h-6 rounded-full border border-zinc-700" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
