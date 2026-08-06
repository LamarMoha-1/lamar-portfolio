import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Linkedin, Github, FileDown, Copy, Check, ArrowUpRight, Sparkles } from 'lucide-react';
import { SectionHeader } from './ui/SectionHeader';
import { contactData } from '../data/contact';
import { Button } from './ui/Button';

interface ContactSectionProps {
  onOpenResumeModal: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenResumeModal }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    if (contactData.email) {
      navigator.clipboard.writeText(contactData.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-[#0B0B0B] border-t border-[#2A2A2A] relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        
        <SectionHeader
          number="04"
          label="CONTACT"
          title={contactData.headline}
          description={contactData.description}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Direct Email Action Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 p-8 rounded-2xl bg-[#121212] border border-[#2A2A2A] hover:border-[#F59E0B]/50 transition-all duration-300 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E] animate-pulse" />
                <span className="text-xs font-mono uppercase tracking-widest text-[#F59E0B] font-bold">
                  DIRECT CONTACT CHANNEL
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-[#FFFFFF] font-display">
                Ready to collaborate or discuss engineering opportunities?
              </h3>

              <p className="text-sm text-[#B8B8B8] font-sans leading-relaxed">
                Whether you have an inquiry about backend engineering roles, software architecture projects, or internship positions, feel free to send an email.
              </p>

              {/* Email Address Display Box */}
              {contactData.email && (
                <div className="p-4 rounded-xl bg-[#171717] border border-[#2A2A2A] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono">
                  <div className="flex items-center gap-3 text-sm text-[#FFFFFF] font-bold">
                    <Mail className="w-5 h-5 text-[#F59E0B] shrink-0" />
                    <span className="break-all">{contactData.email}</span>
                  </div>

                  <button
                    onClick={handleCopyEmail}
                    className="px-3 py-1.5 text-xs rounded-lg bg-[#0B0B0B] border border-[#2A2A2A] text-[#B8B8B8] hover:text-[#FFFFFF] hover:border-[#F59E0B]/40 transition-colors flex items-center gap-1.5 shrink-0"
                    aria-label="Copy email address"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#22C55E]" />
                        <span className="text-[#22C55E]">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>

            {/* CTA Button */}
            <div className="pt-4 flex flex-wrap gap-3">
              {contactData.email && (
                <Button
                  variant="amber"
                  size="md"
                  as="a"
                  href={`mailto:${contactData.email}`}
                  icon={<ArrowUpRight className="w-4 h-4" />}
                >
                  Send an Email
                </Button>
              )}

              <Button
                variant="outline"
                size="md"
                onClick={onOpenResumeModal}
                icon={<FileDown className="w-4 h-4" />}
                iconPosition="left"
              >
                Download Resume
              </Button>
            </div>
          </motion.div>

          {/* Social Profiles & Professional Network Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-5 space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <span className="text-xs font-mono uppercase tracking-widest text-[#F59E0B] font-bold block mb-2">
                PROFESSIONAL NETWORKS
              </span>

              {/* LinkedIn */}
              {contactData.linkedInUrl && (
                <a
                  href={contactData.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 rounded-xl bg-[#121212] border border-[#2A2A2A] hover:border-[#F59E0B]/50 hover:bg-[#171717] transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-[#171717] border border-[#2A2A2A] group-hover:border-[#F59E0B]/30 transition-colors">
                      <Linkedin className="w-5 h-5 text-[#F59E0B]" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#FFFFFF] font-display">LinkedIn</h4>
                      <p className="text-xs text-[#B8B8B8] font-mono">Connect professionally</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#B8B8B8] group-hover:text-[#F59E0B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              )}

              {/* GitHub */}
              {contactData.githubUrl && (
                <a
                  href={contactData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 rounded-xl bg-[#121212] border border-[#2A2A2A] hover:border-[#F59E0B]/50 hover:bg-[#171717] transition-all duration-200 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-[#171717] border border-[#2A2A2A] group-hover:border-[#F59E0B]/30 transition-colors">
                      <Github className="w-5 h-5 text-[#F59E0B]" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#FFFFFF] font-display">GitHub</h4>
                      <p className="text-xs text-[#B8B8B8] font-mono">Explore repositories</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#B8B8B8] group-hover:text-[#F59E0B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              )}
            </div>

            {/* Quick Status Note */}
            <div className="p-5 rounded-xl bg-[#171717]/60 border border-[#2A2A2A] text-xs font-mono text-[#B8B8B8]">
              <span className="text-[#F59E0B] font-bold">Location & Response:</span> Based in Saudi Arabia. Replies typically within 24 hours.
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
