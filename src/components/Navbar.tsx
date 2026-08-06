import React, { useState, useEffect } from 'react';
import { Menu, X, FileDown, Code2, ArrowUpRight } from 'lucide-react';
import { profileData } from '../data/profile';
import { contactData } from '../data/contact';
import { Button } from './ui/Button';

interface NavbarProps {
  onOpenResumeModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResumeModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Section spy
      const sections = ['about', 'projects', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0B0B0B]/85 backdrop-blur-md border-b border-[#2A2A2A] py-3.5 shadow-lg shadow-black/40'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* Wordmark Logo */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="group flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/50 rounded-lg p-1 -ml-1 transition-transform active:scale-95"
          aria-label="LAMAR Home"
        >
          <div className="w-9 h-9 rounded-lg bg-[#171717] border border-[#2A2A2A] flex items-center justify-center text-[#F59E0B] font-bold font-display text-lg group-hover:border-[#F59E0B]/50 group-hover:bg-[#1F1F1F] transition-all">
            L
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-lg text-[#FFFFFF] tracking-tight group-hover:text-[#F59E0B] transition-colors">
              {profileData.displayName}
            </span>
            <span className="text-[10px] uppercase font-mono tracking-widest text-[#B8B8B8]">
              {profileData.fullName}
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 bg-[#121212]/80 border border-[#2A2A2A] rounded-full px-4 py-1.5 backdrop-blur-sm">
          {navLinks.map((link) => {
            const sectionId = link.href.replace('#', '');
            const isActive = activeSection === sectionId;
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative px-4 py-1.5 text-xs font-medium uppercase tracking-wider rounded-full transition-all duration-200 ${
                  isActive
                    ? 'text-[#F59E0B] bg-[#171717] font-semibold'
                    : 'text-[#B8B8B8] hover:text-[#FFFFFF] hover:bg-[#171717]/50'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#F59E0B]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA Action */}
        <div className="hidden md:flex items-center gap-3">
          <Button
            variant="amber"
            size="sm"
            onClick={onOpenResumeModal}
            icon={<FileDown className="w-3.5 h-3.5" />}
            iconPosition="left"
          >
            Resume
          </Button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 rounded-lg bg-[#171717] border border-[#2A2A2A] text-[#FFFFFF] hover:text-[#F59E0B] hover:border-[#F59E0B]/40 focus:outline-none transition-colors"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[65px] bg-[#0B0B0B]/98 border-b border-[#2A2A2A] backdrop-blur-xl px-6 py-6 shadow-2xl transition-all duration-200 animate-in fade-in slide-in-from-top-2">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => {
              const sectionId = link.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#171717] text-[#F59E0B] border border-[#F59E0B]/30'
                      : 'text-[#B8B8B8] hover:bg-[#121212] hover:text-[#FFFFFF]'
                  }`}
                >
                  <span className="font-display tracking-wider uppercase">{link.label}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-60" />
                </a>
              );
            })}

            <div className="pt-4 mt-2 border-t border-[#2A2A2A] flex flex-col gap-2">
              <Button
                variant="amber"
                size="md"
                className="w-full"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenResumeModal();
                }}
                icon={<FileDown className="w-4 h-4" />}
                iconPosition="left"
              >
                Download Resume
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
