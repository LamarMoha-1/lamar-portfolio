import React, { useState } from 'react';
import { X, FileDown, ExternalLink, Check, Copy, Sparkles, Building2, GraduationCap, Server } from 'lucide-react';
import { contactData } from '../data/contact';
import { profileData } from '../data/profile';
import { Button } from './ui/Button';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [downloadError, setDownloadError] = useState(false);

  if (!isOpen) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.origin + contactData.resumePath);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = async () => {
    // The PDF lives in public/, so confirm it was actually deployed before
    // triggering a download — otherwise the browser saves the 404 page as a .pdf.
    try {
      const response = await fetch(contactData.resumePath, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') ?? '';
      if (!response.ok || !contentType.includes('pdf')) {
        setDownloadError(true);
        return;
      }
    } catch {
      setDownloadError(true);
      return;
    }

    setDownloadError(false);
    const link = document.createElement('a');
    link.href = contactData.resumePath;
    link.download = contactData.resumeFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl bg-[#121212] border border-[#2A2A2A] rounded-2xl shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#2A2A2A] bg-[#171717]/90">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/30 flex items-center justify-center text-[#F59E0B]">
              <FileDown className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#F59E0B] font-bold">
                CURRICULUM VITAE
              </span>
              <h2 className="text-xl font-bold text-[#FFFFFF] font-display">
                {profileData.fullName} Resume
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-[#0B0B0B] border border-[#2A2A2A] text-[#B8B8B8] hover:text-[#FFFFFF] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 font-sans">
          
          {/* Summary Box */}
          <div className="p-5 rounded-xl bg-[#171717] border border-[#2A2A2A] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[#F59E0B] uppercase tracking-wider">
                DOCUMENT SUMMARY
              </span>
              <span className="text-[10px] font-mono text-[#22C55E] bg-[#22C55E]/10 px-2 py-0.5 rounded border border-[#22C55E]/30">
                LATEST VERSION (PDF)
              </span>
            </div>

            <div className="space-y-2 text-xs sm:text-sm text-[#B8B8B8]">
              <div className="flex items-center gap-2 text-[#FFFFFF] font-bold">
                <GraduationCap className="w-4 h-4 text-[#F59E0B]" />
                <span>{profileData.degree} — {profileData.university}</span>
              </div>
              <p>
                Specializing in Backend REST APIs (FastAPI), System Architecture, Mobile Development (Swift, Flutter), Firebase, Supabase, and AI Inference Workflows.
              </p>
            </div>
          </div>

          {/* Direct Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="amber"
              size="md"
              onClick={handleDownload}
              icon={<FileDown className="w-4 h-4" />}
              iconPosition="left"
              className="flex-1"
            >
              Download Resume PDF
            </Button>

            <Button
              variant="outline"
              size="md"
              onClick={handleCopyLink}
              icon={copied ? <Check className="w-4 h-4 text-[#22C55E]" /> : <Copy className="w-4 h-4" />}
              iconPosition="left"
              className="flex-1"
            >
              {copied ? "Link Copied!" : "Copy Resume Link"}
            </Button>
          </div>

          {downloadError && (
            <p className="text-xs font-mono text-[#FB923C] bg-[#FB923C]/10 border border-[#FB923C]/30 rounded-lg px-4 py-3">
              The resume PDF isn't available right now — please reach out by email and I'll send it over.
            </p>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#2A2A2A] bg-[#171717] flex items-center justify-between text-xs font-mono text-[#B8B8B8]">
          <span>File: {contactData.resumeFileName}</span>
          <Button variant="ghost" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>

      </div>
    </div>
  );
};
