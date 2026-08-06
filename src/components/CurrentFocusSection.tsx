import React from 'react';
import { motion } from 'motion/react';
import { Server, Sparkles, Smartphone, Network, ShieldCheck, Flame } from 'lucide-react';
import { SectionHeader } from './ui/SectionHeader';
import { currentFocusData } from '../data/skills';

export const CurrentFocusSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Server': return <Server className="w-5 h-5 text-[#F59E0B]" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-[#FB923C]" />;
      case 'Smartphone': return <Smartphone className="w-5 h-5 text-[#FFB703]" />;
      case 'Network': return <Network className="w-5 h-5 text-[#F59E0B]" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-[#22C55E]" />;
      default: return <Flame className="w-5 h-5 text-[#F59E0B]" />;
    }
  };

  return (
    <section className="py-20 md:py-28 bg-[#121212]/30 border-t border-[#2A2A2A] relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        
        <SectionHeader
          label="CURRENTLY WORKING ON"
          title="Exploring and building modern software systems"
          description="A snapshot of current technical learning priorities, software architecture research, and active development focus areas."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentFocusData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="p-6 rounded-2xl bg-[#171717] border border-[#2A2A2A] hover:border-[#F59E0B]/40 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-[#0B0B0B] border border-[#2A2A2A] group-hover:border-[#F59E0B]/30 transition-colors">
                    {getIcon(item.iconName)}
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider rounded-full bg-[#F59E0B]/10 text-[#F59E0B] border border-[#F59E0B]/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] animate-pulse" />
                    ACTIVE
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#FFFFFF] font-display mb-2 group-hover:text-[#F59E0B] transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#B8B8B8] leading-relaxed font-sans">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#2A2A2A] flex items-center justify-between text-[10px] font-mono text-[#B8B8B8]">
                <span>PRIORITY 0{index + 1}</span>
                <span className="text-[#F59E0B]">IN PROGRESS</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
