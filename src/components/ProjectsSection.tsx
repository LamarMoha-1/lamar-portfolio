import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Github, ExternalLink, Activity, Layers, CheckCircle2, ChevronRight, Eye } from 'lucide-react';
import { SectionHeader } from './ui/SectionHeader';
import { projectsData } from '../data/projects';
import { ProjectData } from '../types/portfolio';
import { ProjectModal } from './ProjectModal';
import { Button } from './ui/Button';

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

  return (
    <section id="projects" className="py-20 md:py-28 bg-[#0B0B0B] relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        
        <SectionHeader
          number="02"
          label="FEATURED PROJECTS"
          title="Selected work and technical projects"
          description="A focused selection of software engineering projects demonstrating backend architecture, mobile development, artificial intelligence integration, and system design."
        />

        <div className="space-y-12">
          {projectsData.map((project, index) => {
            const isWavea = project.id === 'wavea';

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className={`relative rounded-2xl bg-[#121212] border transition-all duration-300 overflow-hidden group ${
                  isWavea
                    ? 'border-[#F59E0B]/50 hover:border-[#F59E0B] shadow-xl shadow-black/60'
                    : 'border-[#2A2A2A] hover:border-[#F59E0B]/40'
                }`}
              >
                {/* Top Priority Badge Bar */}
                <div className="px-6 py-3 border-b border-[#2A2A2A] bg-[#171717]/80 flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${isWavea ? 'bg-[#F59E0B] animate-pulse' : 'bg-[#FB923C]'}`} />
                    <span className="font-bold text-[#FFFFFF] tracking-wider uppercase">
                      {project.priorityLabel || project.category}
                    </span>
                  </div>
                  <span className="text-[#B8B8B8] hidden sm:inline">
                    PROJECT 0{index + 1}
                  </span>
                </div>

                <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Info Column */}
                  <div className="lg:col-span-7 space-y-6">
                    <div>
                      <span className="text-xs font-mono text-[#F59E0B] uppercase tracking-wider block mb-1">
                        {project.category}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-bold text-[#FFFFFF] font-display group-hover:text-[#F59E0B] transition-colors">
                        {project.name}
                      </h3>
                    </div>

                    <p className="text-sm sm:text-base text-[#B8B8B8] leading-relaxed font-sans">
                      {project.shortDescription}
                    </p>

                    {/* Key Contributions Summary */}
                    {project.lamarContributions && (
                      <div className="space-y-2">
                        <span className="text-xs font-mono text-[#FFFFFF] font-bold uppercase tracking-wider block">
                          LAMAR'S ROLE & CONTRIBUTIONS:
                        </span>
                        <ul className="space-y-1.5 text-xs sm:text-sm text-[#B8B8B8]">
                          {project.lamarContributions.slice(0, 3).map((contrib, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" />
                              <span>{contrib}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Technology Stack Tags */}
                    <div className="pt-2">
                      <div className="flex flex-wrap gap-2">
                        {project.technologyStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 text-xs font-mono rounded-md bg-[#171717] border border-[#2A2A2A] text-[#B8B8B8]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Project Action Links */}
                    <div className="pt-4 flex flex-wrap items-center gap-3">
                      {project.hasDetailsModal && (
                        <Button
                          variant="amber"
                          size="sm"
                          onClick={() => setSelectedProject(project)}
                          icon={<Eye className="w-4 h-4" />}
                          iconPosition="left"
                        >
                          View Case Study
                        </Button>
                      )}

                      {/* Safely handle external links - only display if non-null */}
                      {project.githubUrl && (
                        <Button
                          variant="outline"
                          size="sm"
                          as="a"
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          icon={<Github className="w-4 h-4" />}
                          iconPosition="left"
                        >
                          GitHub Repo
                        </Button>
                      )}

                      {project.demoUrl && (
                        <Button
                          variant="outline"
                          size="sm"
                          as="a"
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          icon={<ExternalLink className="w-4 h-4" />}
                          iconPosition="right"
                        >
                          Live Demo
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* Right Preview Visual Card */}
                  <div className="lg:col-span-5 w-full">
                    <div className="p-6 rounded-xl bg-[#171717] border border-[#2A2A2A] space-y-4 font-mono text-xs">
                      
                      <div className="flex items-center justify-between border-b border-[#2A2A2A] pb-3 text-[#B8B8B8]">
                        <span className="flex items-center gap-2">
                          <Activity className="w-4 h-4 text-[#F59E0B]" />
                          TECHNICAL MATRIX
                        </span>
                        {!project.technicalMatrix && (
                          <span className="text-[#22C55E] text-[10px] font-bold">STABLE</span>
                        )}
                      </div>

                      {isWavea ? (
                        <div className="space-y-3">
                          <div className="p-3 rounded bg-[#0B0B0B] border border-[#2A2A2A]">
                            <div className="text-[10px] text-[#F59E0B] font-bold">MODEL PIPELINE</div>
                            <div className="text-xs text-[#FFFFFF] font-bold">ResNet50 / Keras 3-Class</div>
                            <div className="text-[10px] text-[#B8B8B8]">Normal, Benign, Malignant</div>
                          </div>

                          <div className="p-3 rounded bg-[#0B0B0B] border border-[#2A2A2A]">
                            <div className="text-[10px] text-[#F59E0B] font-bold">BACKEND FRAMEWORK</div>
                            <div className="text-xs text-[#FFFFFF] font-bold">FastAPI + Firebase Auth</div>
                            <div className="text-[10px] text-[#B8B8B8]">UID Authorization & Signed Storage</div>
                          </div>

                          <div className="p-3 rounded bg-[#0B0B0B] border border-[#2A2A2A]">
                            <div className="text-[10px] text-[#F59E0B] font-bold">CLIENT ENGINE</div>
                            <div className="text-xs text-[#FFFFFF] font-bold">iOS Application (Swift)</div>
                            <div className="text-[10px] text-[#B8B8B8]">Scan Gate & Quality Validation</div>
                          </div>
                        </div>
                      ) : project.technicalMatrix ? (
                        <div className="space-y-3">
                          {project.technicalMatrix.map((item) => (
                            <div key={item.label} className="p-3 rounded bg-[#0B0B0B] border border-[#2A2A2A]">
                              <div className="text-[10px] text-[#FB923C] font-bold">{item.label}</div>
                              <div className="text-xs text-[#FFFFFF] font-bold">{item.value}</div>
                              <div className="text-[10px] text-[#B8B8B8]">{item.note}</div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <div className="p-3 rounded bg-[#0B0B0B] border border-[#2A2A2A]">
                            <div className="text-[10px] text-[#FB923C] font-bold">BACKEND SERVICE</div>
                            <div className="text-xs text-[#FFFFFF] font-bold">RESTful Microservices</div>
                            <div className="text-[10px] text-[#B8B8B8]">Modular Routers & Services</div>
                          </div>

                          <div className="p-3 rounded bg-[#0B0B0B] border border-[#2A2A2A]">
                            <div className="text-[10px] text-[#FB923C] font-bold">PERSISTENCE</div>
                            <div className="text-xs text-[#FFFFFF] font-bold">SQL / ORM Schema</div>
                            <div className="text-[10px] text-[#B8B8B8]">Entity Relations & Migrations</div>
                          </div>
                        </div>
                      )}

                      {!project.technicalMatrix && (
                        <div className="pt-2 text-[10px] text-[#B8B8B8] flex items-center justify-between">
                          <span>Architecture Verified</span>
                          <span className="text-[#F59E0B]">2026 Release</span>
                        </div>
                      )}

                    </div>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Case Study Modal */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

      </div>
    </section>
  );
};
