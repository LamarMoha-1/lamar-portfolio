import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, FileDown, Sparkles, CheckCircle2 } from 'lucide-react';
import { profileData } from '../data/profile';
import { Button } from './ui/Button';
import { HeroAbstractVisual } from './HeroAbstractVisual';

interface HeroSectionProps {
  onOpenResumeModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResumeModal }) => {
  const handleViewProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('projects');
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative min-h-[90vh] pt-28 pb-16 md:pt-36 md:pb-24 flex items-center justify-center overflow-hidden bg-grid-pattern">
      {/* Background ambient radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#F59E0B]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Status Badge */}
            {profileData.availabilityStatus.isOpen && (
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#171717] border border-[#F59E0B]/30 text-xs text-[#FFFFFF] font-medium mb-6 shadow-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22C55E]" />
                </span>
                <span>{profileData.availabilityStatus.text}</span>
              </div>
            )}

            {/* Eyebrow */}
            <span className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#F59E0B] mb-2">
              HELLO, I'M
            </span>

            {/* Main Name Heading */}
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight text-[#FFFFFF] font-display mb-4">
              {profileData.displayName}
            </h1>

            {/* Primary Statement */}
            <p className="text-xl sm:text-2xl font-semibold text-[#FFFFFF] font-display leading-snug mb-4 max-w-2xl">
              {profileData.primaryStatement}
            </p>

            {/* Supporting Statement */}
            <p className="text-base sm:text-lg text-[#B8B8B8] font-sans leading-relaxed mb-8 max-w-2xl">
              {profileData.secondaryStatement}
            </p>

            {/* Highlighted Specialization Pills */}
            <div className="flex flex-wrap gap-2 mb-8">
              {profileData.specializations.map((spec) => (
                <span
                  key={spec}
                  className="px-3 py-1 text-xs font-medium rounded-md bg-[#121212] border border-[#2A2A2A] text-[#B8B8B8] hover:text-[#F59E0B] hover:border-[#F59E0B]/40 transition-colors"
                >
                  {spec}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <Button
                variant="amber"
                size="lg"
                onClick={handleViewProjects}
                href="#projects"
                icon={<ArrowRight className="w-4 h-4" />}
                className="w-full sm:w-auto"
              >
                View Projects
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={onOpenResumeModal}
                icon={<FileDown className="w-4 h-4" />}
                iconPosition="left"
                className="w-full sm:w-auto"
              >
                Download Resume
              </Button>
            </div>
          </motion.div>

          {/* Right Column: Abstract Technical Visual Composition (No Profile Photo) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 w-full flex justify-center"
          >
            <HeroAbstractVisual />
          </motion.div>

        </div>
      </div>
    </section>
  );
};
