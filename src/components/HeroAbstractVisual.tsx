import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Database, Server, Smartphone, Cpu, Shield, Sparkles, Layers, Terminal } from 'lucide-react';

export const HeroAbstractVisual: React.FC = () => {
  const [activeNode, setActiveNode] = useState<number | null>(null);

  const architectureNodes = [
    {
      id: 1,
      title: "FastAPI Backend",
      tech: "Python REST API",
      icon: <Server className="w-4 h-4 text-[#F59E0B]" />,
      pos: "top-10 left-8 sm:left-12"
    },
    {
      id: 2,
      title: "Flutter Client",
      tech: "Mobile State Machine",
      icon: <Smartphone className="w-4 h-4 text-[#FB923C]" />,
      pos: "top-12 right-8 sm:right-12"
    },
    {
      id: 3,
      title: "AI Inference Engine",
      tech: "ResNet50 / Keras Pipeline",
      icon: <Sparkles className="w-4 h-4 text-[#FFB703]" />,
      pos: "bottom-20 left-10 sm:left-16"
    },
    {
      id: 4,
      title: "Firebase & Supabase",
      tech: "Auth & Firestore / RLS",
      icon: <Database className="w-4 h-4 text-[#F59E0B]" />,
      pos: "bottom-16 right-10 sm:right-16"
    }
  ];

  return (
    <div className="relative w-full aspect-square max-w-[480px] lg:max-w-[520px] mx-auto flex items-center justify-center p-4">
      {/* Outer Glow Effect */}
      <div className="absolute inset-0 bg-radial-gradient blur-2xl opacity-80 pointer-events-none" />

      {/* Outer Grid Frame & Editorial Lines */}
      <div className="relative w-full h-full rounded-2xl bg-[#121212]/90 border border-[#2A2A2A] shadow-2xl overflow-hidden p-6 flex flex-col justify-between bg-grid-pattern">
        
        {/* Top Header Row of Abstract Container */}
        <div className="flex items-center justify-between border-b border-[#2A2A2A] pb-3 text-xs font-mono text-[#B8B8B8]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B] animate-pulse" />
            <span className="text-[#FFFFFF] font-bold">SYSTEM ARCHITECTURE</span>
          </div>
          <span className="text-[10px] uppercase tracking-widest text-[#F59E0B] bg-[#F59E0B]/10 px-2 py-0.5 rounded border border-[#F59E0B]/30">
            LAMAR.CORE
          </span>
        </div>

        {/* Central Geometric Animated Core */}
        <div className="relative my-auto flex items-center justify-center py-6">
          
          {/* Animated Concentric Rings */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute w-64 h-64 sm:w-72 sm:h-72 rounded-full border border-dashed border-[#F59E0B]/30 pointer-events-none"
          />

          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute w-48 h-48 sm:w-56 sm:h-56 rounded-full border border-[#FB923C]/20 pointer-events-none"
          />

          {/* Central Cube / Monogram Emblem */}
          <div className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-[#171717] border-2 border-[#F59E0B] shadow-[0_0_35px_rgba(245,158,11,0.25)] flex flex-col items-center justify-center p-3 text-center group cursor-pointer hover:scale-105 transition-transform duration-300">
            <Cpu className="w-8 h-8 text-[#F59E0B] mb-1 group-hover:rotate-12 transition-transform duration-300" />
            <span className="font-display font-bold text-lg tracking-tight text-[#FFFFFF]">LAMAR</span>
            <span className="font-mono text-[9px] text-[#F59E0B] uppercase">B.S. Software Eng</span>
          </div>

          {/* Floating Architecture Nodes */}
          {architectureNodes.map((node) => {
            const isHovered = activeNode === node.id;
            return (
              <motion.div
                key={node.id}
                onMouseEnter={() => setActiveNode(node.id)}
                onMouseLeave={() => setActiveNode(null)}
                whileHover={{ scale: 1.05 }}
                className={`absolute z-20 ${node.pos} bg-[#171717]/95 border transition-all duration-200 rounded-xl p-2.5 sm:p-3 shadow-lg cursor-pointer backdrop-blur-md ${
                  isHovered
                    ? 'border-[#F59E0B] bg-[#1F1F1F] shadow-[0_0_15px_rgba(245,158,11,0.3)]'
                    : 'border-[#2A2A2A] hover:border-[#F59E0B]/50'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-[#0B0B0B] border border-[#2A2A2A]">
                    {node.icon}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#FFFFFF] font-display">{node.title}</h4>
                    <p className="text-[10px] text-[#B8B8B8] font-mono">{node.tech}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}

          {/* SVG Connecting Vectors */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
            <line x1="25%" y1="25%" x2="50%" y2="50%" stroke="#F59E0B" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="75%" y1="25%" x2="50%" y2="50%" stroke="#FB923C" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="25%" y1="75%" x2="50%" y2="50%" stroke="#F59E0B" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="75%" y1="75%" x2="50%" y2="50%" stroke="#FB923C" strokeWidth="1" strokeDasharray="3 3" />
          </svg>
        </div>

        {/* Bottom Status Terminal Log Strip */}
        <div className="border-t border-[#2A2A2A] pt-3 flex items-center justify-between text-[11px] font-mono text-[#B8B8B8]">
          <div className="flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span className="truncate max-w-[200px] sm:max-w-none">
              {activeNode
                ? `Inspect: ${architectureNodes.find(n => n.id === activeNode)?.title}`
                : "status: backend & AI system ready"}
            </span>
          </div>
          <span className="text-[#22C55E] font-bold">200 OK</span>
        </div>

      </div>
    </div>
  );
};
