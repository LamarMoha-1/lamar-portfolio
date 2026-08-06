import React from 'react';
import { X, CheckCircle2, ArrowRight, ExternalLink, Github, Layers, Sparkles, Activity, ShieldCheck, Database, Cpu } from 'lucide-react';
import { ProjectData } from '../types/portfolio';
import { Button } from './ui/Button';

interface ProjectModalProps {
  project: ProjectData | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-4xl bg-[#121212] border border-[#2A2A2A] rounded-2xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#2A2A2A] bg-[#171717]/90 sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/30 flex items-center justify-center text-[#F59E0B]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#F59E0B] font-bold">
                {project.category}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#FFFFFF] font-display">
                {project.name} Case Study
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-[#0B0B0B] border border-[#2A2A2A] text-[#B8B8B8] hover:text-[#FFFFFF] hover:border-[#F59E0B]/50 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content Scroll Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 font-sans">
          
          {/* Overview Banner */}
          <div className="p-6 rounded-xl bg-[#171717] border border-[#2A2A2A] space-y-3">
            <h3 className="text-base font-bold text-[#FFFFFF] font-display flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#F59E0B]" />
              Project Overview
            </h3>
            <p className="text-sm sm:text-base text-[#B8B8B8] leading-relaxed">
              {project.shortDescription}
            </p>
          </div>

          {/* Problem & Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-[#0B0B0B] border border-[#2A2A2A] space-y-2">
              <span className="text-xs font-mono text-[#F59E0B] font-bold uppercase tracking-wider">
                CHALLENGE / PROBLEM STATEMENT
              </span>
              <p className="text-xs sm:text-sm text-[#B8B8B8] leading-relaxed">
                {project.problemStatement}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#0B0B0B] border border-[#2A2A2A] space-y-2">
              <span className="text-xs font-mono text-[#22C55E] font-bold uppercase tracking-wider">
                TECHNICAL SOLUTION
              </span>
              <p className="text-xs sm:text-sm text-[#B8B8B8] leading-relaxed">
                {project.solutionSummary}
              </p>
            </div>
          </div>

          {/* Lamar's Specific Technical Contributions */}
          {project.lamarContributions && project.lamarContributions.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-widest text-[#F59E0B] font-bold flex items-center gap-2">
                <Cpu className="w-4 h-4" />
                LAMAR'S TECHNICAL RESPONSIBILITIES & CONTRIBUTIONS
              </h3>

              <div className="grid grid-cols-1 gap-2.5">
                {project.lamarContributions.map((contrib, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-lg bg-[#171717] border border-[#2A2A2A] flex items-start gap-3 text-sm text-[#FFFFFF]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                    <span>{contrib}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Core Features List */}
          {project.coreFeatures && project.coreFeatures.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-widest text-[#F59E0B] font-bold flex items-center gap-2">
                <Layers className="w-4 h-4" />
                SYSTEM CAPABILITIES & FUNCTIONALITIES
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.coreFeatures.map((feature, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-[#171717]/80 border border-[#2A2A2A] text-xs sm:text-sm text-[#B8B8B8] flex items-center gap-2.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Interactive Architecture Flow Diagram */}
          {project.architectureDiagram && (
            <div className="p-6 rounded-xl bg-[#0B0B0B] border border-[#2A2A2A] space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-widest text-[#F59E0B] font-bold flex items-center gap-2">
                <Database className="w-4 h-4" />
                SYSTEM ARCHITECTURE & INFERENCE PIPELINE
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {project.architectureDiagram.nodes.map((node, i) => (
                  <div key={i} className="p-3 rounded-lg bg-[#171717] border border-[#2A2A2A] text-center space-y-1">
                    <span className="text-[10px] font-mono text-[#F59E0B] font-bold">NODE 0{i + 1}</span>
                    <h4 className="text-xs font-bold text-[#FFFFFF] font-display">{node.label}</h4>
                    <p className="text-[10px] text-[#B8B8B8] font-mono">{node.sub}</p>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-[#2A2A2A] space-y-2">
                <span className="text-[11px] font-mono text-[#B8B8B8] uppercase tracking-wider block">
                  Data Execution Sequence:
                </span>
                <div className="space-y-1.5 text-xs font-mono text-[#FFFFFF]/80">
                  {project.architectureDiagram.dataFlow.map((step, idx) => (
                    <div key={idx} className="bg-[#121212] p-2 rounded border border-[#2A2A2A]/80">
                      {step}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Technology Stack Tags */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#F59E0B] font-bold">
              TECHNOLOGY STACK
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologyStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 text-xs font-mono rounded-lg bg-[#171717] border border-[#2A2A2A] text-[#FFFFFF]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-5 border-t border-[#2A2A2A] bg-[#171717] flex items-center justify-between">
          <div className="text-xs font-mono text-[#B8B8B8]">
            Status: <span className="text-[#22C55E] font-bold">Verified Architecture</span>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
};
