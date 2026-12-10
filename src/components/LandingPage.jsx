import { Upload, FileText, MessageSquareText, Compass, Layers, Braces, Workflow, FlaskConical, Database, ShieldCheck } from 'lucide-react';
import './LandingPage.css';

const paths = [
  [Layers, 'ML Engineer', 'Train and evaluate models.'],
  [Workflow, 'MLOps Engineer', 'Keep models reliable in production.'],
  [FlaskConical, 'Applied Researcher', 'Design and test new approaches.'],
  [Braces, 'AI Product Builder', 'Turn models into useful products.'],
  [Database, 'ML Data Engineer', 'Build dependable data pipelines.'],
  [ShieldCheck, 'AI Safety Engineer', 'Understand and reduce model risks.'],
];

export default function LandingPage({ onNext, onSample }) {
  return (
    <div className="mentor-home">
      <section className="mentor-intro" aria-labelledby="mentor-title">
        <div className="mentor-copy">
          <h1 id="mentor-title">Where could your skills take you <em>in AI?</em></h1>
          <p>Start with your résumé. Answer questions about the projects you’ve worked on, then explore the AI roles and portfolio ideas that fit your interests.</p>
          <div className="mentor-actions">
            <button className="mentor-upload" onClick={onNext}><Upload size={18} /> Upload my résumé</button>
            <button className="mentor-example" onClick={onSample}>Try a sample profile</button>
          </div>
          <small>PDF, DOCX, pasted text, or a public GitHub profile.</small>
        </div>
        <aside className="mentor-preview" aria-label="Example of a résumé-based question">
          <div className="mentor-paper">
            <div className="mentor-paper-label"><FileText size={17} /> Example résumé excerpt</div>
            <h2>Bike demand forecast</h2>
            <p>“I trained a <mark>random forest</mark> to predict daily rentals and built a <mark>dashboard</mark> for the results.”</p>
          </div>
          <div className="mentor-question">
            <div className="mentor-paper-label"><MessageSquareText size={17} /> Example follow-up</div>
            <p>Which part did you enjoy more: tuning the forecast or helping riders explore the results?</p>
          </div>
        </aside>
      </section>
      <section className="mentor-paths" aria-labelledby="mentor-paths-title">
        <h2 id="mentor-paths-title"><Compass size={23} /> Six career paths to explore</h2>
        <div className="mentor-path-grid">{paths.map(([Icon, name, description]) => (
          <article key={name}><Icon size={21} aria-hidden="true" /><div><h3>{name}</h3><p>{description}</p></div></article>
        ))}</div>
      </section>
    </div>
  );
}
