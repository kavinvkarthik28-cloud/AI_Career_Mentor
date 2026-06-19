import React from 'react';
import { ArrowRight, Compass, Cpu, Database, ShieldAlert, Sparkles, Terminal, Activity } from 'lucide-react';

const archetypes = [
  {
    name: 'Applied Researcher',
    icon: Compass,
    description: 'Pioneers translating theoretical advances into production. You read the latest papers, write custom architectures, and experiment with training dynamics to achieve state-of-the-art results.',
    focus: 'Mathematical foundations, custom modeling, training methodologies, experimentation.'
  },
  {
    name: 'ML Engineer',
    icon: Cpu,
    description: 'The engine of core AI systems. You excel at taking research-grade models and optimizing them for scale, fine-tuning for specific domains, and ensuring highly accurate evaluation loops.',
    focus: 'Model training, parameter optimization, fine-tuning, PyTorch, validation loops.'
  },
  {
    name: 'MLOps & Systems',
    icon: Terminal,
    description: 'The architects of AI scale. You build the infrastructure that serves models at scale—handling container orchestration, model registries, CI/CD pipelines, and active monitoring systems.',
    focus: 'Model deployment, latency optimization, Kubernetes, Triton, cloud systems.'
  },
  {
    name: 'AI Product Builder',
    icon: Sparkles,
    description: 'The product visionaries. You combine foundational models (via API or local weights), prompt engineering, and elegant UX/UI to build products that solve real-world user needs.',
    focus: 'Rapid prototyping, API orchestration, prompt engineering, agentic loops, frontend/backend integration.'
  },
  {
    name: 'Data Engineer for ML',
    icon: Database,
    description: 'The foundation of all intelligence. You design and optimize pipelines that gather, clean, and enrich datasets, managing massive databases, vector indexing, and feature stores.',
    focus: 'ETL pipelines, feature stores, vector DBs, database scaling, data quality.'
  },
  {
    name: 'AI Safety & Evaluation',
    icon: ShieldAlert,
    description: 'The guardians of alignment. You specialize in probing models for vulnerabilities, designing safety guardrails, alignment techniques (RLHF/DPO), and robust compliance suites.',
    focus: 'Model alignment, red-teaming, safety benchmarks, bias mitigation, security testing.'
  }
];

export default function LandingPage({ onNext }) {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12 md:py-20 flex flex-col items-center">
      {/* Editorial Header */}
      <header className="w-full text-center space-y-6 max-w-3xl mb-16 md:mb-24">
        <div className="inline-flex items-center gap-2 border border-editorial-border px-3 py-1 text-xs text-editorial-accent tracking-widest uppercase font-mono bg-editorial-card rounded">
          <Activity size={12} className="animate-pulse" />
          The AI Career Continuum
        </div>
        
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-tight leading-none text-editorial-primary font-normal">
          AI Career Mentor
        </h1>
        
        <div className="editorial-line w-24 mx-auto my-4"></div>
        
        <p className="text-editorial-secondary font-sans text-lg md:text-xl leading-relaxed font-light">
          A deeply analytical evaluator for software developers navigating the machine learning ecosystem. 
          We decode your working style, theoretical comfort, and intrinsic motivations to isolate the exact 
          role that fits your intellect—going far beyond resume keyword matching.
        </p>

        <div className="pt-6">
          <button
            onClick={onNext}
            className="group inline-flex items-center gap-2 bg-editorial-accent hover:bg-editorial-accent-light text-editorial-bg font-sans font-medium px-8 py-4 rounded transition-editorial cursor-pointer text-base uppercase tracking-wider"
          >
            Begin Assessment
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </header>

      {/* The 4-Step Process Section */}
      <section className="w-full border-t border-b border-editorial-border py-12 mb-16 md:mb-24 bg-editorial-card/30">
        <h2 className="text-center font-serif text-3xl md:text-4xl text-editorial-primary mb-10 font-normal">
          The 4-Step Analysis Pipeline
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 px-4">
          <div className="space-y-3">
            <div className="font-mono text-sm text-editorial-accent">01 // PARSE</div>
            <h3 className="font-sans font-semibold text-editorial-primary">Multimodal Extraction</h3>
            <p className="text-xs text-editorial-secondary leading-relaxed">
              We process your resume directly as a document, extracting core projects, libraries, and deep system nuances.
            </p>
          </div>
          <div className="space-y-3">
            <div className="font-mono text-sm text-editorial-accent">02 // INTERVIEW</div>
            <h3 className="font-sans font-semibold text-editorial-primary">Contextual Inquiries</h3>
            <p className="text-xs text-editorial-secondary leading-relaxed">
              We construct 3 to 5 highly personalized clarifying questions that target specific projects and choices in your resume.
            </p>
          </div>
          <div className="space-y-3">
            <div className="font-mono text-sm text-editorial-accent">03 // ANALYZE</div>
            <h3 className="font-sans font-semibold text-editorial-primary">Archetype Alignment</h3>
            <p className="text-xs text-editorial-secondary leading-relaxed">
              We compute your match profile across six dimensions of AI development based on skills and motivations.
            </p>
          </div>
          <div className="space-y-3">
            <div className="font-mono text-sm text-editorial-accent">04 // BLUEPRINT</div>
            <h3 className="font-sans font-semibold text-editorial-primary">Development Roadmap</h3>
            <p className="text-xs text-editorial-secondary leading-relaxed">
              You receive a personalized portfolio recommendations list, skill gap checklists, and real, verified industry courses.
            </p>
          </div>
        </div>
      </section>

      {/* Archetypes Grid */}
      <section className="w-full space-y-12">
        <div className="text-center space-y-3">
          <h2 className="font-serif text-4xl md:text-5xl text-editorial-primary font-normal">
            The Six Core Archetypes
          </h2>
          <p className="text-editorial-secondary text-sm md:text-base max-w-xl mx-auto font-light">
            Understanding where your daily workflow thrives determines your professional longevity in the AI economy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6">
          {archetypes.map((arch) => {
            const Icon = arch.icon;
            return (
              <div 
                key={arch.name} 
                className="border border-editorial-border bg-editorial-card p-8 rounded hover:border-editorial-border-light hover:bg-editorial-card-hover transition-editorial flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="inline-flex items-center justify-center p-3 bg-editorial-border rounded text-editorial-accent">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-sans text-xl font-medium text-editorial-primary">{arch.name}</h3>
                  <p className="text-sm text-editorial-secondary leading-relaxed font-light">{arch.description}</p>
                </div>
                <div className="mt-6 pt-6 border-t border-editorial-border/60">
                  <div className="text-[11px] font-mono text-editorial-accent uppercase tracking-wider mb-1">Key Focus Area</div>
                  <div className="text-xs text-editorial-primary/80 font-light">{arch.focus}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer Branding */}
      <footer className="mt-24 pt-12 border-t border-editorial-border w-full text-center text-xs text-editorial-secondary/60 font-mono">
        AI Career Mentor // Editorial Design // Powered by Gemini 2.5 Flash
      </footer>
    </div>
  );
}
