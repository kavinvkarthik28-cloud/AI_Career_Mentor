import { useState } from 'react';
import { ArrowRight, HelpCircle } from 'lucide-react';

export default function QuestionsPage({ questions, onSubmit, onBack, backLabel, completedAnswers, requestError }) {
  const [answers, setAnswers] = useState(() => Object.fromEntries(
    completedAnswers.map(({ questionId, selectedAnswer }) => [questionId, selectedAnswer]),
  ));
  const [elaborations, setElaborations] = useState(() => Object.fromEntries(
    completedAnswers.map(({ questionId, elaboration }) => [questionId, elaboration]),
  ));
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(completedAnswers.length ? questions.length - 1 : 0);
  const [validationError, setValidationError] = useState('');

  const currentQuestion = questions[currentQuestionIndex];
  const progressPercent = Math.round((Object.keys(answers).length / questions.length) * 100);

  const handleSelectOption = (questionId, option) => {
    setValidationError('');
    setAnswers(prev => ({
      ...prev,
      [questionId]: option
    }));
  };

  const handleTextElaboration = (questionId, text) => {
    setElaborations(prev => ({
      ...prev,
      [questionId]: text
    }));
  };

  const handleNext = () => {
    if (!answers[currentQuestion.id]) {
      setValidationError('Please select an option to proceed.');
      return;
    }

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // Package answers for backend
      const formattedAnswers = questions.map(q => ({
        questionId: q.id,
        questionText: q.question,
        selectedAnswer: answers[q.id],
        elaboration: elaborations[q.id] || ''
      }));
      onSubmit(formattedAnswers);
    }
  };

  const handlePrev = () => {
    setValidationError('');
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    } else {
      onBack();
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-12 flex flex-col min-h-[85vh] justify-between">
      {/* Header and Progress */}
      <div className="space-y-4">
        <button 
          onClick={handlePrev}
          className="text-xs font-mono text-editorial-secondary hover:text-editorial-primary uppercase tracking-widest transition-editorial cursor-pointer"
        >
          {currentQuestionIndex === 0 ? backLabel : 'Previous Question'}
        </button>

        {/* Progress Bar */}
        <div className="space-y-2 pt-4">
          <div className="flex justify-between text-xs font-mono text-editorial-secondary">
            <span>QUESTION {currentQuestionIndex + 1} OF {questions.length}</span>
            <span>{progressPercent}% COMPLETE</span>
          </div>
          <div className="w-full h-[2px] bg-editorial-border">
            <div 
              className="h-full bg-editorial-accent transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Main Question Body */}
      <div className="my-8 md:my-12 space-y-6">
        {/* Context card explaining why the AI is asking this */}
        {currentQuestion.context && (
          <div className="border border-editorial-border bg-editorial-card/25 p-4 rounded text-xs text-editorial-secondary leading-relaxed font-light flex gap-3 items-start">
            <HelpCircle size={16} className="text-editorial-accent shrink-0 mt-0.5" />
            <div>
              <span className="font-mono text-[10px] text-editorial-accent uppercase tracking-wider block mb-1">Mentor Context</span>
              {currentQuestion.context}
            </div>
          </div>
        )}

        <div className="space-y-4">
          <h3 className="font-sans text-xl md:text-2xl font-medium text-editorial-primary leading-snug">
            {currentQuestion.question}
          </h3>
        </div>

        {/* Multiple Choice Options */}
        <div className="space-y-3 pt-2">
          {currentQuestion.options.map((option) => {
            const isSelected = answers[currentQuestion.id] === option;
            return (
              <button
                type="button"
                key={option}
                onClick={() => handleSelectOption(currentQuestion.id, option)}
                aria-pressed={isSelected}
                className={`w-full text-left p-4 rounded border transition-editorial text-sm font-sans flex justify-between items-center cursor-pointer ${
                  isSelected 
                    ? 'border-editorial-accent bg-editorial-accent-muted text-editorial-primary' 
                    : 'border-editorial-border bg-editorial-card/40 text-editorial-secondary hover:border-editorial-border-light hover:text-editorial-primary'
                }`}
              >
                <span className="font-light leading-relaxed">{option}</span>
                {isSelected && <span className="w-2 h-2 rounded-full bg-editorial-accent ml-4 shrink-0"></span>}
              </button>
            );
          })}
        </div>

        {/* Text Custom Elaboration (Optional) */}
        <div className="space-y-2 pt-4">
          <label htmlFor="question-notes" className="block text-sm text-editorial-secondary">
            Elaborate or add details (Optional)
          </label>
          <textarea
            id="question-notes"
            value={elaborations[currentQuestion.id] || ''}
            onChange={(e) => handleTextElaboration(currentQuestion.id, e.target.value)}
            placeholder="Feel free to add context, specify other libraries, or detail your preferences in your own words..."
            className="w-full min-h-[80px] p-4 bg-editorial-card border border-editorial-border focus:border-editorial-border-light focus:outline-none rounded text-editorial-primary text-xs font-sans placeholder-editorial-secondary/40 leading-relaxed font-light resize-none"
          />
        </div>

        {(validationError || requestError) && (
          <p role="alert" className="text-red-400 text-sm">{validationError || requestError}</p>
        )}
      </div>

      {/* Footer Navigation */}
      <div className="pt-6 border-t border-editorial-border">
        <button
          onClick={handleNext}
          className="group w-full inline-flex items-center justify-center gap-2 bg-editorial-primary hover:bg-white text-editorial-bg font-sans font-medium py-4 rounded transition-editorial cursor-pointer text-sm uppercase tracking-wider"
        >
          {currentQuestionIndex === questions.length - 1 ? 'Generate Final Report' : 'Next Question'}
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}
