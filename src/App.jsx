import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import UploadPage from './components/UploadPage';
import QuestionsPage from './components/QuestionsPage';
import ReportPage from './components/ReportPage';
import { Activity, Compass, AlertCircle } from 'lucide-react';

const API_ENDPOINT = import.meta.env.VITE_API_URL || 'http://localhost:3001/api/analyze-career';

export default function App() {
  const [view, setView] = useState('landing'); // 'landing' | 'upload' | 'questions' | 'loading' | 'report'
  const [parsedProfile, setParsedProfile] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [report, setReport] = useState(null);
  const [error, setError] = useState('');
  
  // Loading state management
  const [loadingStep, setLoadingStep] = useState(0);
  const [loadingMessages, setLoadingMessages] = useState([]);

  // Cycle loading messages for a premium feel
  useEffect(() => {
    let interval;
    if (view === 'loading') {
      interval = setInterval(() => {
        setLoadingStep(prev => (prev + 1) % loadingMessages.length);
      }, 3500);
    }
    return () => clearInterval(interval);
  }, [view, loadingMessages]);

  const startAssessment = () => {
    setView('upload');
    setError('');
  };

  const handleUpload = async ({ resumeFile, resumeMimeType, resumeText }) => {
    setLoadingMessages([
      "Parsing resume structure...",
      "Identifying projects & technology selections...",
      "Extracting developer experience markers...",
      "Constructing contextual clarifying questions..."
    ]);
    setLoadingStep(0);
    setView('loading');
    setError('');

    try {
      const response = await fetch(API_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          step: 'parse',
          resumeFile,
          resumeMimeType,
          resumeText
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to analyze resume.');
      }

      const data = await response.json();
      setParsedProfile(data.parsedProfile);
      setQuestions(data.questions);
      setView('questions');
    } catch (err) {
      console.error(err);
      setError(err.message || 'An error occurred during resume parsing. Please check your network and try again.');
      setView('upload');
    }
  };

  const handleAnswersSubmit = async (completedAnswers) => {
    setAnswers(completedAnswers);
    setLoadingMessages([
      "Evaluating question responses...",
      "Cross-referencing answers with parsed dossier...",
      "Scoring alignment with 6 core AI archetypes...",
      "Formulating custom portfolio project blueprints...",
      "Mapping skill gaps & curating verified resources..."
    ]);
    setLoadingStep(0);
    setView('loading');
    setError('');

    try {
      const response = await fetch(API_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          step: 'analyze',
          parsedProfile,
          answers: completedAnswers
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate report.');
      }

      const data = await response.json();
      setReport(data);
      setView('report');
    } catch (err) {
      console.error(err);
      setError(err.message || 'An error occurred while generating your profile analysis.');
      setView('questions');
    }
  };

  const restartAssessment = () => {
    setParsedProfile(null);
    setQuestions([]);
    setAnswers([]);
    setReport(null);
    setError('');
    setView('landing');
  };

  return (
    <div className="min-h-screen flex flex-col bg-editorial-bg text-editorial-primary selection:bg-editorial-accent/30 selection:text-editorial-primary font-sans antialiased">
      
      {/* Top Banner Navigation */}
      <nav className="border-b border-editorial-border py-5 px-6 bg-editorial-card/20 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <button 
            onClick={restartAssessment}
            className="flex items-center gap-2.5 font-serif text-lg text-editorial-primary tracking-tight hover:text-editorial-accent transition-editorial cursor-pointer"
          >
            <Compass size={18} className="text-editorial-accent" />
            <span>AI Career Mentor</span>
          </button>
          
          <div className="flex items-center gap-4">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="font-mono text-[10px] text-editorial-secondary uppercase tracking-widest hidden sm:inline">
              {import.meta.env.VITE_API_URL ? 'Cloud Pipeline Active' : 'Local Pipeline Active'}
            </span>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-grow">
        {error && view !== 'upload' && view !== 'questions' && (
          <div className="max-w-xl mx-auto mt-8 px-6">
            <div className="flex items-start gap-3 bg-red-950/20 border border-red-900/60 p-5 rounded text-red-400 text-sm font-light">
              <AlertCircle size={20} className="shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-semibold">Pipeline Error</span>
                <p>{error}</p>
                <button
                  onClick={() => setView('upload')}
                  className="underline text-xs font-mono text-editorial-primary block pt-2"
                >
                  Return to Upload
                </button>
              </div>
            </div>
          </div>
        )}

        {/* View Router */}
        {view === 'landing' && (
          <LandingPage onNext={startAssessment} />
        )}
        
        {view === 'upload' && (
          <UploadPage 
            onUpload={handleUpload} 
            onBack={() => setView('landing')} 
          />
        )}
        
        {view === 'questions' && (
          <QuestionsPage 
            questions={questions}
            onSubmit={handleAnswersSubmit}
            onBack={() => setView('upload')}
            parsedProfile={parsedProfile}
          />
        )}

        {view === 'loading' && (
          <div className="flex flex-col items-center justify-center min-h-[75vh] px-6 text-center max-w-lg mx-auto space-y-8">
            <div className="relative">
              {/* Spinning subtle circular loader */}
              <div className="w-16 h-16 rounded-full border border-editorial-border border-t-editorial-accent animate-spin"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-editorial-accent">
                <Activity size={20} className="animate-pulse" />
              </div>
            </div>
            
            <div className="space-y-3">
              <h3 className="font-serif text-2xl text-editorial-primary font-normal">Analyzing Continuum Coordinates</h3>
              <p className="text-editorial-secondary text-sm font-mono h-8 animate-fade-in font-light">
                {loadingMessages[loadingStep] || "Processing pipeline parameters..."}
              </p>
            </div>
            
            <div className="w-48 h-[1px] bg-editorial-border mx-auto"></div>
            <p className="text-[10px] font-mono text-editorial-secondary/60 uppercase tracking-widest">
              Please preserve connection. Calls can require 10-15s.
            </p>
          </div>
        )}

        {view === 'report' && (
          <ReportPage 
            report={report} 
            onRestart={restartAssessment} 
          />
        )}
      </main>
    </div>
  );
}
