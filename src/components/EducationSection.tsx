import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Calendar, BookOpen, Building2, CheckCircle2 } from 'lucide-react';
import { SectionHeader } from './ui/SectionHeader';
import { educationData } from '../data/education';

export const EducationSection: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-[#0B0B0B] border-t border-[#2A2A2A] relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        
        <SectionHeader
          label="EDUCATION"
          title="Academic background"
          description="Formal software engineering education, university coursework, and foundational computer science principles."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="p-8 rounded-2xl bg-[#121212] border border-[#2A2A2A] hover:border-[#F59E0B]/40 transition-all duration-300 relative overflow-hidden"
        >
          {/* Subtle Accent Edge Line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#F59E0B] via-[#FB923C] to-transparent" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Institution & Degree Main Info */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 text-[10px] font-mono font-bold uppercase rounded bg-[#22C55E]/10 text-[#22C55E] border border-[#22C55E]/30">
                  {educationData.status}
                </span>
                <span className="text-xs font-mono text-[#F59E0B]">
                  GRADUATION: {educationData.expectedGraduation}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-[#FFFFFF] font-display">
                {educationData.degree}
              </h3>

              <div className="flex items-center gap-2 text-base text-[#B8B8B8]">
                <Building2 className="w-4 h-4 text-[#F59E0B]" />
                <span className="font-medium">{educationData.institution}</span>
              </div>
            </div>

            {/* Relevant Coursework & Academic Topics */}
            <div className="lg:col-span-7 space-y-3">
              <span className="text-xs font-mono uppercase tracking-widest text-[#F59E0B] font-bold block mb-2">
                RELEVANT ACADEMIC SUBJECTS & FOCUS AREAS:
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {educationData.relevantAreas.map((area) => (
                  <div
                    key={area}
                    className="p-3 rounded-lg bg-[#171717] border border-[#2A2A2A] flex items-center gap-2.5 text-xs text-[#FFFFFF]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};
