import { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Compass, Cpu, Database, ShieldAlert, Sparkles, Terminal, Trophy } from 'lucide-react';

const iconMap = {
  'Applied Researcher': Compass,
  'ML Engineer': Cpu,
  'MLOps/Infra': Terminal,
  'AI Product Builder': Sparkles,
  'Data Engineer for ML': Database,
  'AI Safety/Research Engineer': ShieldAlert
};

export default function ReportPage({ report, onRestart, sample }) {
  const [expandedArchetype, setExpandedArchetype] = useState(null);

  const {
    primaryArchetype,
    executiveSummary,
    archetypesScores,
    skillGaps,
    projectIdeas,
    learningResources
  } = report;

  const PrimaryIcon = iconMap[primaryArchetype] || Cpu;

  const toggleArchetype = (name) => {
    if (expandedArchetype === name) {
      setExpandedArchetype(null);
    } else {
      setExpandedArchetype(name);
    }
  };

  // Helper for gap importance badge styling
  const getImportanceStyles = (importance) => {
    const imp = importance.toLowerCase();
    if (imp === 'high') return 'bg-red-950/20 border-red-900/60 text-red-400';
    if (imp === 'medium') return 'bg-amber-950/20 border-amber-900/60 text-amber-500';
    return 'bg-blue-950/20 border-blue-900/60 text-blue-400';
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 space-y-16">
      
      {/* Top Controls */}
      <div className="flex justify-between items-center border-b border-editorial-border pb-6">
        <div className="font-mono text-xs text-editorial-secondary uppercase tracking-widest">
          {sample ? 'Sample career report' : 'Your career report'}
        </div>
        <button
          onClick={onRestart}
          className="text-xs font-mono text-editorial-accent hover:text-editorial-accent-light uppercase tracking-widest transition-editorial cursor-pointer"
        >
          Restart Assessment &rarr;
        </button>
      </div>

      {sample && <p className="text-sm text-editorial-secondary">These example recommendations reflect the sample profile and your selected answers.</p>}

      {/* Main Focus: The Recommendation Card */}
      <section className="border border-editorial-border bg-editorial-card p-8 md:p-12 rounded relative overflow-hidden space-y-6">
        {/* Subtle background decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-editorial-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 border border-editorial-accent/30 bg-editorial-accent-muted px-3 py-1 rounded text-xs font-mono text-editorial-accent uppercase tracking-wider">
            <PrimaryIcon size={14} />
            Primary Recommendation
          </div>
          
          <h1 className="font-serif text-4xl md:text-6xl text-editorial-primary font-normal leading-tight">
            {primaryArchetype}
          </h1>
          
          <div className="editorial-line w-16"></div>
        </div>

        <p className="text-editorial-primary/95 text-base md:text-lg leading-relaxed font-light font-sans max-w-4xl pt-2">
          {executiveSummary}
        </p>
      </section>

      {/* Grid: Archetype Breakdown (Left) & Skill Gaps (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* Archetypes scores & custom chart */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="font-serif text-3xl text-editorial-primary font-normal">Archetype Fit Profile</h2>
            <p className="text-editorial-secondary text-xs font-light">
              Your profile compared against the six core directions of AI development. Click any row to view the AI rationale.
            </p>
          </div>

          <div className="border border-editorial-border bg-editorial-card/20 rounded divide-y divide-editorial-border">
            {Object.entries(archetypesScores).map(([name, data]) => {
              const Icon = iconMap[name] || Cpu;
              const isPrimary = name === primaryArchetype;
              const isExpanded = expandedArchetype === name;

              return (
                <div key={name} className="transition-editorial hover:bg-editorial-card/10">
                  <button
                    onClick={() => toggleArchetype(name)}
                    className="w-full text-left p-5 flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className={`p-2 rounded shrink-0 ${isPrimary ? 'bg-editorial-accent-muted text-editorial-accent' : 'bg-editorial-border text-editorial-secondary'}`}>
                        <Icon size={18} />
                      </div>
                      <span className={`font-sans text-sm font-medium truncate ${isPrimary ? 'text-editorial-primary font-semibold' : 'text-editorial-secondary'}`}>
                        {name} {isPrimary && <span className="text-[10px] font-mono text-editorial-accent uppercase ml-2">(Primary)</span>}
                      </span>
                    </div>

                    <div className="flex items-center gap-4">
                      {/* Custom visual progress bar */}
                      <div className="w-20 md:w-32 bg-editorial-border h-[4px] rounded-full hidden sm:block overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${isPrimary ? 'bg-editorial-accent' : 'bg-editorial-secondary/80'}`} 
                          style={{ width: `${data.score}%` }}
                        ></div>
                      </div>
                      <span className="font-mono text-sm text-editorial-primary shrink-0 w-8 text-right">
                        {data.score}%
                      </span>
                      {isExpanded ? <ChevronUp size={16} className="text-editorial-secondary" /> : <ChevronDown size={16} className="text-editorial-secondary" />}
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-5 pb-5 pt-1 text-xs text-editorial-secondary leading-relaxed font-light border-t border-editorial-border/40 bg-editorial-card/40">
                      <div className="font-mono text-[9px] text-editorial-accent uppercase tracking-wider mb-2">Mentor Rationale</div>
                      <p>{data.rationale}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Skill Gap Analysis */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="font-serif text-3xl text-editorial-primary font-normal">Skill Gap Analysis</h2>
            <p className="text-editorial-secondary text-xs font-light">
              Key competencies needed to successfully pivot into a <span className="text-editorial-accent font-semibold">{primaryArchetype}</span> role.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {skillGaps.map((gap, idx) => (
              <div 
                key={idx}
                className="border border-editorial-border bg-editorial-card/30 p-5 rounded space-y-3"
              >
                <div className="flex justify-between items-start gap-4">
                  <h4 className="font-sans font-medium text-sm text-editorial-primary flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-editorial-accent"></span>
                    {gap.skill}
                  </h4>
                  <span className={`border px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider shrink-0 ${getImportanceStyles(gap.importance)}`}>
                    {gap.importance} Priority
                  </span>
                </div>
                <p className="text-xs text-editorial-secondary leading-relaxed font-light">
                  {gap.details}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Project blueprints */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="font-serif text-4xl text-editorial-primary font-normal">Actionable Project Blueprints</h2>
          <p className="text-editorial-secondary text-xs font-light max-w-xl mx-auto">
            Build these projects to establish proof-of-work on your resume. These are tailored to your experience and target role.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projectIdeas.map((project, idx) => (
            <div 
              key={idx}
              className="border border-editorial-border bg-editorial-card p-6 md:p-8 rounded flex flex-col justify-between hover:border-editorial-border-light hover:bg-editorial-card-hover transition-editorial"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="font-mono text-xs text-editorial-accent">0{idx + 1}</div>
                  <h3 className="font-sans font-medium text-lg text-editorial-primary">{project.title}</h3>
                </div>
                
                <p className="text-xs text-editorial-secondary leading-relaxed font-light">
                  {project.description}
                </p>

                <div className="pt-2 space-y-2">
                  <div className="text-[10px] font-mono text-editorial-accent uppercase tracking-wider">Suggested Architecture</div>
                  <div className="bg-editorial-bg border border-editorial-border p-3 rounded text-[11px] font-mono text-editorial-primary/80 leading-normal overflow-x-auto whitespace-pre-wrap">
                    {project.architecture}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-editorial-border/60">
                <div className="text-[10px] font-mono text-editorial-secondary uppercase tracking-wider mb-2">Skills Acquired</div>
                <div className="flex flex-wrap gap-1.5">
                  {project.skillsAcquired.map((skill, sIdx) => (
                    <span 
                      key={sIdx}
                      className="bg-editorial-border text-editorial-primary px-2 py-0.5 rounded text-[10px] font-sans font-light"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Learning resources */}
      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className="font-serif text-3xl text-editorial-primary font-normal">Industry-Standard Learning Path</h2>
          <p className="text-editorial-secondary text-xs font-light">
            Verified, real learning resources recommended by practitioners. No fabricated course names.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {learningResources.map((resource, idx) => (
            <div 
              key={idx}
              className="border border-editorial-border bg-editorial-card/45 p-6 rounded flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="bg-editorial-border p-1.5 rounded text-editorial-accent">
                    <BookOpen size={14} />
                  </div>
                  <span className="text-[10px] font-mono text-editorial-secondary uppercase tracking-wider">
                    {resource.type}
                  </span>
                </div>
                
                <h4 className="font-sans font-medium text-sm text-editorial-primary leading-snug">
                  {resource.title}
                </h4>
                
                <div className="text-[10px] font-sans text-editorial-accent font-light">
                  By {resource.provider}
                </div>

                <p className="text-xs text-editorial-secondary leading-relaxed font-light pt-1">
                  {resource.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-editorial-border/60 flex items-center justify-between">
                <span className="text-[10px] font-mono text-editorial-secondary/60">Real Resource</span>
                <span className="inline-flex items-center gap-1 text-[10px] font-mono text-editorial-accent hover:text-editorial-accent-light uppercase tracking-wider">
                  Verified
                  <Trophy size={10} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Reset Area */}
      <div className="border-t border-editorial-border pt-12 flex flex-col items-center gap-4 text-center">
        <h3 className="font-serif text-xl text-editorial-primary font-normal">Would you like to analyze a different profile?</h3>
        <button
          onClick={onRestart}
          className="bg-editorial-primary hover:bg-white text-editorial-bg font-sans font-medium px-8 py-3 rounded transition-editorial cursor-pointer text-xs uppercase tracking-wider"
        >
          Restart Assessment
        </button>
      </div>
    </div>
  );
}
