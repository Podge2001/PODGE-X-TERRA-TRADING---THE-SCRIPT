import { useState, useCallback } from 'react';
import { Brain, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import QuizIntro from './QuizIntro';
import QuestionCard from './QuestionCard';
import QuizResults from './QuizResults';
import { 
  type Difficulty, 
  type QuizResult,
  generateAdaptiveQuiz,
  calculateQuizResult,
  allQuizQuestions 
} from '@/data/quizQuestions';

type QuizState = 'intro' | 'quiz' | 'results';

const QuizContainer = () => {
  const [quizState, setQuizState] = useState<QuizState>('intro');
  const [difficulty, setDifficulty] = useState<Difficulty>('beginner');
  const [questions, setQuestions] = useState<typeof allQuizQuestions>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<{ questionId: string; correct: boolean }[]>([]);
  const [result, setResult] = useState<QuizResult | null>(null);

  const startQuiz = useCallback((selectedDifficulty: Difficulty) => {
    setDifficulty(selectedDifficulty);
    const quizQuestions = generateAdaptiveQuiz(selectedDifficulty, [], 
      selectedDifficulty === 'beginner' ? 15 : 
      selectedDifficulty === 'intermediate' ? 20 : 
      selectedDifficulty === 'advanced' ? 25 : 30
    );
    setQuestions(quizQuestions);
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setQuizState('quiz');
  }, []);

  const handleAnswer = useCallback((correct: boolean) => {
    const currentQuestion = questions[currentQuestionIndex];
    setAnswers(prev => [...prev, { questionId: currentQuestion.id, correct }]);
  }, [questions, currentQuestionIndex]);

  const handleNext = useCallback(() => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // Quiz complete
      const quizResult = calculateQuizResult(answers);
      setResult(quizResult);
      setQuizState('results');
    }
  }, [currentQuestionIndex, questions.length, answers]);

  const handleRetry = useCallback(() => {
    startQuiz(difficulty);
  }, [difficulty, startQuiz]);

  const handleNextLevel = useCallback(() => {
    const nextLevelMap: Record<Difficulty, Difficulty | null> = {
      beginner: 'intermediate',
      intermediate: 'advanced',
      advanced: 'institutional',
      institutional: null,
    };
    const nextLevel = nextLevelMap[difficulty];
    if (nextLevel) {
      startQuiz(nextLevel);
    }
  }, [difficulty, startQuiz]);

  const handleReview = useCallback(() => {
    // Scroll to modules section
    const modulesSection = document.getElementById('modules');
    if (modulesSection) {
      modulesSection.scrollIntoView({ behavior: 'smooth' });
    }
    setQuizState('intro');
  }, []);

  const handleBackToIntro = useCallback(() => {
    setQuizState('intro');
    setAnswers([]);
    setResult(null);
  }, []);

  return (
    <section id="quiz" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a0a] to-black" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-electric-blue/5 rounded-full blur-[200px]" />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-16">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-electric-blue/10 border border-electric-blue/30 mb-6">
            <Brain size={18} className="text-electric-blue" />
            <span className="text-sm font-medium text-electric-blue">Adaptive Assessment</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-4">
            Mastery Quiz
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Transform into an institutional-level operator through precision questioning. 
            Test your understanding and expose blind spots.
          </p>
        </div>

        {/* Quiz Content */}
        <div className="max-w-4xl mx-auto">
          {/* Back Button (when in quiz or results) */}
          {quizState !== 'intro' && (
            <div className="mb-6">
              <Button
                onClick={handleBackToIntro}
                variant="ghost"
                className="text-white/60 hover:text-white"
              >
                <ChevronLeft size={18} className="mr-1" />
                Back to Quiz Menu
              </Button>
            </div>
          )}

          {/* Quiz States */}
          {quizState === 'intro' && <QuizIntro onStart={startQuiz} />}
          
          {quizState === 'quiz' && questions.length > 0 && (
            <QuestionCard
              question={questions[currentQuestionIndex]}
              questionNumber={currentQuestionIndex + 1}
              totalQuestions={questions.length}
              onAnswer={handleAnswer}
              onNext={handleNext}
            />
          )}
          
          {quizState === 'results' && result && (
            <QuizResults
              result={result}
              difficulty={difficulty}
              onRetry={handleRetry}
              onNextLevel={handleNextLevel}
              onReview={handleReview}
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default QuizContainer;
