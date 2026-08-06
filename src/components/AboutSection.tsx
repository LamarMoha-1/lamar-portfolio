import React from 'react';
import { motion } from 'motion/react';
import { SectionHeader } from './ui/SectionHeader';
import { profileData } from '../data/profile';
import { GraduationCap, Building2, Server, Cpu, Calendar, CheckCircle2 } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const getIconForFact = (label: string) => {
    switch (label) {
      case 'Major': return <GraduationCap className="w-5 h-5 text-[#F59E0B]" />;
      case 'University': return <Building2 className="w-5 h-5 text-[#FB923C]" />;
      case 'Primary Focus': return <Server className="w-5 h-5 text-[#FFB703]" />;
      case 'Secondary Focus': return <Cpu className="w-5 h-5 text-[#F59E0B]" />;
      case 'Expected Graduation': return <Calendar className="w-5 h-5 text-[#22C55E]" />;
      default: return <GraduationCap className="w-5 h-5 text-[#F59E0B]" />;
    }
  };

  return (
    <section id="about" className="py-20 md:py-28 bg-[#121212]/50 border-t border-[#2A2A2A] relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        
        <SectionHeader
          number="01"
          label="ABOUT"
          title={profileData.aboutHeadline}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Main Biography Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6 text-[#B8B8B8] text-base sm:text-lg leading-relaxed"
          >
            <p className="p-6 rounded-2xl bg-[#171717] border border-[#2A2A2A] text-[#FFFFFF] shadow-sm font-sans">
              {profileData.aboutParagraph1}
            </p>

            <p className="p-6 rounded-2xl bg-[#171717] border border-[#2A2A2A] text-[#B8B8B8] font-sans">
              {profileData.aboutParagraph2}
            </p>

            {/* Key Engineering Traits */}
            <div className="pt-4">
              <h3 className="text-xs font-mono uppercase tracking-widest text-[#F59E0B] font-bold mb-4">
                ENGINEERING APPROACH & MINDSET
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {profileData.keyTraits.map((trait) => (
                  <div
                    key={trait}
                    className="flex items-center gap-3 p-3 rounded-xl bg-[#0B0B0B] border border-[#2A2A2A] text-sm text-[#FFFFFF]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#F59E0B] shrink-0" />
                    <span>{trait}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Quick Facts Sidebar Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-5 space-y-4"
          >
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#F59E0B] font-bold mb-4">
              ACADEMIC & PROFESSIONAL SNAPSHOT
            </h3>

            <div className="space-y-3">
              {profileData.quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="p-4 rounded-xl bg-[#171717] border border-[#2A2A2A] hover:border-[#F59E0B]/40 transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[#0B0B0B] border border-[#2A2A2A] group-hover:border-[#F59E0B]/30 transition-colors">
                      {getIconForFact(fact.label)}
                    </div>
                    <span className="text-xs uppercase tracking-wider text-[#B8B8B8] font-mono">
                      {fact.label}
                    </span>
                  </div>
                  <span className="text-sm font-semibold text-[#FFFFFF] font-display text-right">
                    {fact.value}
                  </span>
                </div>
              ))}
            </div>

            {/* University Highlight Card */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-[#171717] to-[#121212] border border-[#2A2A2A] mt-6">
              <div className="flex items-center gap-3 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
                <span className="text-xs font-mono text-[#F59E0B] uppercase tracking-wider font-bold">
                  STUDENT STATUS
                </span>
              </div>
              <p className="text-sm text-[#FFFFFF] font-medium font-display">
                Currently pursuing Bachelor of Software Engineering at Umm Al-Qura University.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
