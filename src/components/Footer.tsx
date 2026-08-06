import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { contactData } from '../data/contact';
import { profileData } from '../data/profile';

export const Footer: React.FC = () => {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B0B0B] border-t border-[#2A2A2A] py-12 relative font-sans">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#2A2A2A]">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-3 text-center md:text-left">
            <div className="w-8 h-8 rounded-lg bg-[#171717] border border-[#2A2A2A] flex items-center justify-center text-[#F59E0B] font-bold font-display text-base">
              L
            </div>
            <div>
              <span className="font-display font-bold text-base text-[#FFFFFF] tracking-tight block">
                {profileData.displayName}
              </span>
              <span className="text-[10px] font-mono text-[#B8B8B8] uppercase">
                {profileData.professionalTitle}
              </span>
            </div>
          </div>

          {/* Quick Social Icons */}
          <div className="flex items-center gap-4 text-[#B8B8B8]">
            {contactData.email && (
              <a
                href={`mailto:${contactData.email}`}
                className="p-2 rounded-lg bg-[#171717] border border-[#2A2A2A] hover:text-[#F59E0B] hover:border-[#F59E0B]/40 transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            )}

            {contactData.linkedInUrl && (
              <a
                href={contactData.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[#171717] border border-[#2A2A2A] hover:text-[#F59E0B] hover:border-[#F59E0B]/40 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            )}

            {contactData.githubUrl && (
              <a
                href={contactData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-[#171717] border border-[#2A2A2A] hover:text-[#F59E0B] hover:border-[#F59E0B]/40 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
          </div>

          {/* Back to Top Action */}
          <button
            onClick={handleScrollToTop}
            className="group inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#171717] border border-[#2A2A2A] text-xs font-mono text-[#B8B8B8] hover:text-[#FFFFFF] hover:border-[#F59E0B]/50 transition-all cursor-pointer"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>

        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#B8B8B8] text-center sm:text-left">
          <p>© {currentYear} {profileData.displayName}. All rights reserved.</p>
          <p className="text-[11px]">Designed & built with structure and precision.</p>
        </div>
      </div>
    </footer>
  );
};
