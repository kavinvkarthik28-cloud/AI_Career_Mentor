import { useEffect, useRef, useState } from 'react';
import { Activity, Compass } from 'lucide-react';
import LandingPage from './components/LandingPage';
import UploadPage from './components/UploadPage';
import QuestionsPage from './components/QuestionsPage';
import ReportPage from './components/ReportPage';
import { getSampleAssessment, getSampleReport } from './demoAssessment';
import { readResumeText } from './resumeText';
import { guidedQuestions, guidedPlan } from './guidedAssessment';

const API_ENDPOINT = import.meta.env.VITE_API_URL || (import.meta.env.PROD
  ? 'https://kfkgyorlyhavfoxjscib.supabase.co/functions/v1/analyze-career'
  : 'http://localhost:3001/api/analyze-career');

async function requestAssessment(payload, signal, fallback) {
  let response;
  try {
    response = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.any([signal, AbortSignal.timeout(90000)]),
    });
  } catch (error) {
    if (signal.aborted) throw error;
    if (error.name === 'TimeoutError') throw new Error('The assessment took too long. Please try again.', { cause: error });
    throw new Error('Could not reach the assessment service. Please try again.', { cause: error });
  }

  const data = await response.json().catch(() => null);
  if (!response.ok || !data) {
    throw new Error((response.status < 500 && data?.error) || fallback);
  }
  return data;
}

export default function App() {
  const [view, setView] = useState('landing');
  const [parsedProfile, setParsedProfile] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [report, setReport] = useState(null);
  const [error, setError] = useState('');
  const [sample, setSample] = useState(false);
  const [guided, setGuided] = useState(false);
  const [loadingMessages, setLoadingMessages] = useState([]);
  const [loadingStep, setLoadingStep] = useState(0);
  const activeRequest = useRef(null);

  useEffect(() => {
    if (view !== 'loading') return;
    const interval = setInterval(() => {
      setLoadingStep(step => (step + 1) % loadingMessages.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [view, loadingMessages]);

  const startAssessment = () => {
    setGuided(false);
    setSample(false);
    setError('');
    setView('upload');
  };

  const startSample = () => {
    setGuided(false);
    const assessment = getSampleAssessment();
    setSample(true);
    setParsedProfile(assessment.parsedProfile);
    setQuestions(assessment.questions);
    setAnswers([]);
    setError('');
    setView('questions');
  };

  const beginRequest = (messages) => {
    activeRequest.current?.abort();
    const controller = new AbortController();
    activeRequest.current = controller;
    setLoadingMessages(messages);
    setLoadingStep(0);
    setError('');
    setView('loading');
    return controller;
  };

  const handleUpload = async (input) => {
    const controller = beginRequest(['Reading your résumé…', 'Identifying projects and skills…', 'Preparing questions…']);
    try {
      const isWordFile = input.resumeMimeType?.includes('wordprocessingml');
      const payload = isWordFile ? { resumeText: await readResumeText(input) } : input;
      if (isWordFile && !payload.resumeText.trim()) throw new Error('No text was found in the document. Please paste your experience.');
      let data;
      try {
        data = await requestAssessment(
          { step: 'parse', ...payload },
          controller.signal,
          'Could not analyze the résumé.',
        );
        if (data.sample || !data.parsedProfile || !data.questions?.length ||
            !data.questions.every(q => q.id != null && q.question && Array.isArray(q.options) && q.options.length)) {
          throw new Error('Personalized questions unavailable.');
        }
      } catch {
        if (controller.signal.aborted) return;
        const text = await readResumeText(payload);
        data = { questions: guidedQuestions(text), parsedProfile: null };
        if (controller.signal.aborted) return;
        setGuided(true);
      }
      if (controller.signal.aborted) return;
      setSample(false);
      setParsedProfile(data.parsedProfile);
      setQuestions(data.questions);
      setAnswers([]);
      setView('questions');
    } catch (err) {
      if (controller.signal.aborted) return;
      setError(err.message);
      setView('upload');
    } finally {
      if (activeRequest.current === controller) activeRequest.current = null;
    }
  };

  const handleAnswersSubmit = async (completedAnswers) => {
    setAnswers(completedAnswers);
    if (guided) {
      setReport(guidedPlan(completedAnswers));
      setView('plan');
      return;
    }
    if (sample) {
      setReport(getSampleReport(completedAnswers));
      setView('report');
      return;
    }

    const controller = beginRequest(['Reviewing your answers…', 'Comparing six AI career paths…', 'Preparing your portfolio roadmap…']);
    try {
      const data = await requestAssessment(
        { step: 'analyze', parsedProfile, answers: completedAnswers },
        controller.signal,
        'Could not generate your report. Your answers are ready to retry.',
      );
      if (controller.signal.aborted) return;
      if (!data.primaryArchetype || !data.archetypesScores) {
        throw new Error('The assessment service returned an incomplete report. Your answers are ready to retry.');
      }
      setReport(data);
      setView('report');
    } catch (err) {
      if (controller.signal.aborted) return;
      setError(err.message);
      setView('questions');
    } finally {
      if (activeRequest.current === controller) activeRequest.current = null;
    }
  };

  const restartAssessment = () => {
    activeRequest.current?.abort();
    setSample(false);
    setGuided(false);
    setParsedProfile(null);
    setQuestions([]);
    setAnswers([]);
    setReport(null);
    setError('');
    setView('landing');
  };

  return (
    <div className="min-h-screen flex flex-col bg-editorial-bg text-editorial-primary selection:bg-editorial-accent/30 selection:text-editorial-primary font-sans antialiased">
      <nav className="border-b border-editorial-border py-5 px-6 bg-editorial-card/20 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <button
            onClick={restartAssessment}
            className="flex items-center gap-2.5 font-serif text-lg tracking-tight hover:text-editorial-accent transition-editorial cursor-pointer"
          >
            <Compass size={18} className="text-editorial-accent shrink-0" />
            <span>AI Career Mentor</span>
          </button>
          {sample && <span className="text-sm text-editorial-secondary text-right">Sample assessment</span>}
        </div>
      </nav>

      <main className="flex-grow">
        {view === 'landing' && (
          <LandingPage onNext={startAssessment} onSample={startSample} />
        )}

        {view === 'upload' && (
          <UploadPage onUpload={handleUpload} onBack={restartAssessment} onSample={startSample} requestError={error} />
        )}

        {guided && <p role="status" className="max-w-2xl mx-auto px-6 pt-6 text-sm text-editorial-secondary">The AI service is unavailable. Guided mode uses details from your résumé and your selected interests.</p>}
        {view === 'plan' && <section className="max-w-2xl mx-auto px-6 py-16 space-y-6">
          <p className="text-editorial-accent">Career path to explore</p>
          <h1 className="font-serif text-5xl">{report.title}</h1>
          <p>You chose to build on {answers[0].selectedAnswer.toLowerCase()}. Your next goal was “{answers[1].selectedAnswer}”.</p>
          <h2 className="font-serif text-2xl">Try this portfolio project</h2><p>{report.nextStep}</p>
          <button className="underline cursor-pointer" onClick={restartAssessment}>Return home</button>
        </section>}
        {view === 'questions' && (
          <QuestionsPage
            questions={questions}
            onSubmit={handleAnswersSubmit}
            onBack={sample ? restartAssessment : startAssessment}
            backLabel={sample ? 'Back to Home' : 'Back to Upload'}
            completedAnswers={answers}
            requestError={error}
          />
        )}

        {view === 'loading' && (
          <div role="status" className="flex flex-col items-center justify-center min-h-[75vh] px-6 text-center max-w-lg mx-auto space-y-8">
            <div className="relative">
              <div className="w-16 h-16 rounded-full border border-editorial-border border-t-editorial-accent motion-safe:animate-spin" />
              <Activity size={20} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-editorial-accent" />
            </div>
            <div className="space-y-3">
              <h2 className="font-serif text-2xl font-normal">Preparing your assessment</h2>
              <p className="text-editorial-secondary text-sm">{loadingMessages[loadingStep]}</p>
              <p className="text-sm text-editorial-secondary">This may take a minute.</p>
            </div>
          </div>
        )}

        {view === 'report' && <ReportPage report={report} onRestart={restartAssessment} sample={sample} />}
      </main>
    </div>
  );
}
