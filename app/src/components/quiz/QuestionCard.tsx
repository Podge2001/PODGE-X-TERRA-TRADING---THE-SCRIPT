import { useState } from 'react';
import { CheckCircle, XCircle, AlertTriangle, BookOpen, ChevronRight, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { QuizQuestion, Difficulty } from '@/data/quizQuestions';

interface QuestionCardProps {
  question: QuizQuestion;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (correct: boolean) => void;
  onNext: () => void;
}

const QuestionCard = ({ question, questionNumber, totalQuestions, onAnswer, onNext }: QuestionCardProps) => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  const difficultyColors: Record<Difficulty, string> = {
    beginner: 'emerald',
    intermediate: 'blue',
    advanced: 'orange',
    institutional: 'purple',
  };

  const color = difficultyColors[question.difficulty];

  const handleOptionSelect = (index: number) => {
    if (showResult) return;
    setSelectedOption(index);
  };

  const handleSubmit = () => {
    if (selectedOption === null) return;
    
    const isCorrect = selectedOption === question.correctAnswer;
    setShowResult(true);
    onAnswer(isCorrect);
  };

  const handleNext = () => {
    setSelectedOption(null);
    setShowResult(false);
    setShowExplanation(false);
    onNext();
  };

  const progress = (questionNumber / totalQuestions) * 100;

  return (
    <div className="max-w-3xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-white/60 text-sm">Question {questionNumber} of {totalQuestions}</span>
          <Badge className={`bg-${color}-500/20 text-${color}-500`}>
            {question.difficulty.charAt(0).toUpperCase() + question.difficulty.slice(1)}
          </Badge>
        </div>
        <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
          <div 
            className={`h-full bg-${color}-500 transition-all duration-500`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="p-6 lg:p-8 rounded-2xl bg-white/5 border border-white/10 mb-6">
        {/* Module Badge */}
        <div className="flex items-center gap-2 mb-4">
          <BookOpen size={16} className="text-white/40" />
          <span className="text-white/40 text-sm">Module {question.module}: {question.moduleName}</span>
        </div>

        {/* Question */}
        <h3 className="text-xl lg:text-2xl font-display font-semibold text-white mb-6">
          {question.question}
        </h3>

        {/* Options */}
        {question.type === 'true_false' ? (
          <div className="grid grid-cols-2 gap-4">
            {['True', 'False'].map((option, index) => (
              <button
                key={index}
                onClick={() => handleOptionSelect(index)}
                disabled={showResult}
                className={`p-4 rounded-xl border transition-all ${
                  selectedOption === index
                    ? showResult
                      ? index === question.correctAnswer
                        ? 'bg-emerald-500/20 border-emerald-500/50'
                        : 'bg-red-500/20 border-red-500/50'
                      : `bg-${color}-500/20 border-${color}-500/50`
                    : 'bg-white/5 border-white/10 hover:border-white/30'
                } ${showResult && index === question.correctAnswer ? 'bg-emerald-500/20 border-emerald-500/50' : ''}`}
              >
                <div className="flex items-center justify-between">
                  <span className={selectedOption === index ? 'text-white' : 'text-white/70'}>
                    {option}
                  </span>
                  {showResult && index === question.correctAnswer && (
                    <CheckCircle className="text-emerald-500" size={20} />
                  )}
                  {showResult && selectedOption === index && index !== question.correctAnswer && (
                    <XCircle className="text-red-500" size={20} />
                  )}
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {question.options?.map((option, index) => (
              <button
                key={index}
                onClick={() => handleOptionSelect(index)}
                disabled={showResult}
                className={`w-full p-4 rounded-xl border text-left transition-all ${
                  selectedOption === index
                    ? showResult
                      ? index === question.correctAnswer
                        ? 'bg-emerald-500/20 border-emerald-500/50'
                        : 'bg-red-500/20 border-red-500/50'
                      : `bg-${color}-500/20 border-${color}-500/50`
                    : 'bg-white/5 border-white/10 hover:border-white/30'
                } ${showResult && index === question.correctAnswer ? 'bg-emerald-500/20 border-emerald-500/50' : ''}`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0 ${
                    selectedOption === index
                      ? showResult
                        ? index === question.correctAnswer
                          ? 'bg-emerald-500 border-emerald-500'
                          : 'bg-red-500 border-red-500'
                        : `bg-${color}-500 border-${color}-500`
                      : 'border-white/20'
                  }`}>
                    {showResult && index === question.correctAnswer && (
                      <CheckCircle className="text-white" size={14} />
                    )}
                    {showResult && selectedOption === index && index !== question.correctAnswer && (
                      <XCircle className="text-white" size={14} />
                    )}
                    {!showResult && selectedOption === index && (
                      <div className={`w-2 h-2 rounded-full bg-white`} />
                    )}
                  </div>
                  <span className={selectedOption === index ? 'text-white' : 'text-white/70'}>
                    {option}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Submit Button */}
        {!showResult && (
          <div className="mt-6">
            <Button
              onClick={handleSubmit}
              disabled={selectedOption === null}
              className="w-full bg-electric-blue hover:bg-electric-blue/90 text-white py-4 rounded-xl disabled:opacity-50"
            >
              Submit Answer
            </Button>
          </div>
        )}
      </div>

      {/* Result & Explanation */}
      {showResult && (
        <div className="space-y-4">
          {/* Result Banner */}
          <div className={`p-4 rounded-xl ${
            selectedOption === question.correctAnswer
              ? 'bg-emerald-500/10 border border-emerald-500/30'
              : 'bg-red-500/10 border border-red-500/30'
          }`}>
            <div className="flex items-center gap-3">
              {selectedOption === question.correctAnswer ? (
                <>
                  <CheckCircle className="text-emerald-500" size={24} />
                  <div>
                    <div className="text-emerald-500 font-semibold">Correct!</div>
                    <div className="text-white/60 text-sm">Great job understanding this concept.</div>
                  </div>
                </>
              ) : (
                <>
                  <XCircle className="text-red-500" size={24} />
                  <div>
                    <div className="text-red-500 font-semibold">Incorrect</div>
                    <div className="text-white/60 text-sm">Review the explanation to understand why.</div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Blind Spot Indicator */}
          {question.blindSpotIndicator && selectedOption !== question.correctAnswer && (
            <div className="p-4 rounded-xl bg-orange-500/10 border border-orange-500/30">
              <div className="flex items-start gap-3">
                <AlertTriangle className="text-orange-500 flex-shrink-0" size={20} />
                <div>
                  <div className="text-orange-500 font-semibold text-sm mb-1">Blind Spot Detected</div>
                  <div className="text-white/60 text-sm">{question.blindSpotIndicator}</div>
                </div>
              </div>
            </div>
          )}

          {/* Explanation */}
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <button
              onClick={() => setShowExplanation(!showExplanation)}
              className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
            >
              <Lightbulb size={18} />
              <span className="text-sm">{showExplanation ? 'Hide' : 'Show'} Explanation</span>
            </button>
            
            {showExplanation && (
              <div className="mt-4 pt-4 border-t border-white/10">
                <p className="text-white/80 mb-4">{question.explanation}</p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-white/40 text-sm">Concept tested:</span>
                  <span className="text-electric-blue text-sm">{question.conceptTested}</span>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  <span className="text-white/40 text-sm">Related terms:</span>
                  {question.relatedTerms.map((term, i) => (
                    <span key={i} className="text-white/60 text-sm">{term}</span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Next Button */}
          <Button
            onClick={handleNext}
            className="w-full bg-white/10 hover:bg-white/20 text-white py-4 rounded-xl group"
          >
            {questionNumber === totalQuestions ? 'View Results' : 'Next Question'}
            <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      )}
    </div>
  );
};

export default QuestionCard;
