import React from 'react';
import { motion } from 'motion/react';
import { Layers, CheckCircle2, GraduationCap, Lightbulb } from 'lucide-react';
import { SectionHeader } from './ui/SectionHeader';
import { philosophiesData } from '../data/skills';

export const BeyondCodeSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layers': return <Layers className="w-5 h-5 text-[#F59E0B]" />;
      case 'CheckCircle2': return <CheckCircle2 className="w-5 h-5 text-[#FB923C]" />;
      case 'GraduationCap': return <GraduationCap className="w-5 h-5 text-[#FFB703]" />;
      default: return <Lightbulb className="w-5 h-5 text-[#F59E0B]" />;
    }
  };

  return (
    <section className="py-20 md:py-28 bg-[#0B0B0B] border-t border-[#2A2A2A] relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        
        <SectionHeader
          label="BEYOND CODE"
          title="How I approach software engineering"
          description="Core principles guiding problem solving, technical communication, and codebase craftsmanship."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {philosophiesData.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="p-6 rounded-2xl bg-[#121212] border border-[#2A2A2A] hover:border-[#F59E0B]/40 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="p-3 rounded-xl bg-[#171717] border border-[#2A2A2A] w-fit mb-4 group-hover:border-[#F59E0B]/30 transition-colors">
                  {getIcon(item.iconName)}
                </div>

                <h3 className="text-lg font-bold text-[#FFFFFF] font-display mb-2 group-hover:text-[#F59E0B] transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#B8B8B8] leading-relaxed font-sans">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#2A2A2A] text-[10px] font-mono text-[#F59E0B]">
                PRINCIPLE 0{idx + 1}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
