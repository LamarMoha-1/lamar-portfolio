import React from 'react';
import { motion } from 'motion/react';
import { Server, Smartphone, Database, Cpu, Sparkles, Wrench, CheckCircle2 } from 'lucide-react';
import { SectionHeader } from './ui/SectionHeader';
import { skillCategoriesData } from '../data/skills';

export const SkillsSection: React.FC = () => {
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Server': return <Server className="w-5 h-5 text-[#F59E0B]" />;
      case 'Smartphone': return <Smartphone className="w-5 h-5 text-[#FB923C]" />;
      case 'Database': return <Database className="w-5 h-5 text-[#FFB703]" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-[#F59E0B]" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-[#FB923C]" />;
      default: return <Wrench className="w-5 h-5 text-[#F59E0B]" />;
    }
  };

  return (
    <section id="skills" className="py-20 md:py-28 bg-[#0B0B0B] border-t border-[#2A2A2A] relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        
        <SectionHeader
          number="03"
          label="SKILLS"
          title="Technical capabilities"
          description="Categorized engineering skills, architecture methodologies, and development practices."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategoriesData.map((cat, idx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="p-6 rounded-2xl bg-[#121212] border border-[#2A2A2A] hover:border-[#F59E0B]/40 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#2A2A2A]">
                <div className="p-2.5 rounded-xl bg-[#171717] border border-[#2A2A2A] group-hover:border-[#F59E0B]/30 transition-colors">
                  {getCategoryIcon(cat.iconName)}
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#F59E0B]">
                    CATEGORY 0{idx + 1}
                  </span>
                  <h3 className="text-lg font-bold text-[#FFFFFF] font-display">
                    {cat.category}
                  </h3>
                </div>
              </div>

              <div className="space-y-2.5">
                {cat.skills.map((skill) => (
                  <div
                    key={skill}
                    className="p-2.5 rounded-lg bg-[#171717]/60 border border-[#2A2A2A]/80 flex items-center justify-between text-xs font-sans text-[#B8B8B8] hover:text-[#FFFFFF] hover:border-[#F59E0B]/30 transition-all"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                      <span>{skill}</span>
                    </div>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]/60 shrink-0" />
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
