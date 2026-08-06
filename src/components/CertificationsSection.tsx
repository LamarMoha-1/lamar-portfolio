import React from 'react';
import { motion } from 'motion/react';
import { Award, BookOpen, ExternalLink, Sparkles } from 'lucide-react';
import { SectionHeader } from './ui/SectionHeader';
import { certificationsData } from '../data/education';

export const CertificationsSection: React.FC = () => {
  // If no verified certifications exist, show active growth commitment card or hide per configuration
  const hasCertificates = certificationsData && certificationsData.length > 0;

  return (
    <section className="py-16 md:py-20 bg-[#121212]/30 border-t border-[#2A2A2A] relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        
        <SectionHeader
          label="CERTIFICATIONS"
          title="Learning and professional development"
          description="Verified course completions and technical certifications."
        />

        {hasCertificates ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificationsData.map((cert) => (
              <div
                key={cert.title}
                className="p-6 rounded-2xl bg-[#171717] border border-[#2A2A2A] hover:border-[#F59E0B]/40 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-3">
                  <Award className="w-5 h-5 text-[#F59E0B]" />
                  <span className="text-[10px] font-mono text-[#B8B8B8]">{cert.completionDate}</span>
                </div>
                <h3 className="text-base font-bold text-[#FFFFFF] font-display">{cert.title}</h3>
                <p className="text-xs text-[#B8B8B8] font-mono mt-1">{cert.issuer}</p>

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-[#F59E0B] hover:underline mt-4 font-mono"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 sm:p-8 rounded-2xl bg-[#171717] border border-[#2A2A2A] flex flex-col sm:flex-row items-center justify-between gap-6"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-[#0B0B0B] border border-[#2A2A2A] text-[#F59E0B]">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#FFFFFF] font-display">
                  Continuous Professional Expansion
                </h3>
                <p className="text-xs sm:text-sm text-[#B8B8B8] mt-1 max-w-xl font-sans">
                  Continuously expanding technical knowledge through academic courses, self-directed projects, open-source repositories, and hands-on system architecture practice.
                </p>
              </div>
            </div>

            <div className="shrink-0 px-4 py-2 rounded-lg bg-[#0B0B0B] border border-[#2A2A2A] text-xs font-mono text-[#F59E0B] font-bold">
              ACTIVE LEARNING
            </div>
          </motion.div>
        )}

      </div>
    </section>
  );
};
