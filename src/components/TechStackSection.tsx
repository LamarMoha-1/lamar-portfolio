import React from 'react';
import { motion } from 'motion/react';
import { SectionHeader } from './ui/SectionHeader';
import { techStackData } from '../data/skills';
import { 
  Smartphone, Terminal, Coffee, Zap, Database, Flame, Table, 
  GitBranch, Github, Figma, LayoutGrid, Code, Brain, Globe, Code2 
} from 'lucide-react';

export const TechStackSection: React.FC = () => {
  const getTechIcon = (iconName: string) => {
    const props = { className: "w-5 h-5 text-[#B8B8B8] group-hover:text-[#F59E0B] transition-colors" };
    switch (iconName) {
      case 'Smartphone': return <Smartphone {...props} />;
      case 'Code2': return <Code2 {...props} />;
      case 'Terminal': return <Terminal {...props} />;
      case 'Coffee': return <Coffee {...props} />;
      case 'Zap': return <Zap {...props} />;
      case 'Database': return <Database {...props} />;
      case 'Flame': return <Flame {...props} />;
      case 'Table': return <Table {...props} />;
      case 'GitBranch': return <GitBranch {...props} />;
      case 'Github': return <Github {...props} />;
      case 'Figma': return <Figma {...props} />;
      case 'LayoutGrid': return <LayoutGrid {...props} />;
      case 'Code': return <Code {...props} />;
      case 'Brain': return <Brain {...props} />;
      case 'Globe': return <Globe {...props} />;
      default: return <Code {...props} />;
    }
  };

  return (
    <section className="py-20 md:py-28 bg-[#121212]/40 border-t border-[#2A2A2A] relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        
        <SectionHeader
          label="TECH STACK"
          title="Tools and technologies I work with"
          description="A visual overview of programming languages, frameworks, developer tools, and database technologies."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {techStackData.map((tech, idx) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className="p-4 rounded-xl bg-[#171717] border border-[#2A2A2A] hover:border-[#F59E0B]/50 hover:bg-[#1F1F1F] transition-all duration-200 group flex items-center gap-3 cursor-default"
            >
              <div className="p-2 rounded-lg bg-[#0B0B0B] border border-[#2A2A2A] group-hover:border-[#F59E0B]/30 transition-colors shrink-0">
                {getTechIcon(tech.iconName)}
              </div>

              <div className="overflow-hidden">
                <h4 className="text-sm font-bold text-[#FFFFFF] font-display group-hover:text-[#F59E0B] transition-colors truncate">
                  {tech.name}
                </h4>
                <p className="text-[10px] font-mono text-[#B8B8B8] truncate">
                  {tech.category}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
