import { useEffect, useState } from 'react';
import { Trophy, Target, TrendingUp, AlertTriangle, CheckCircle, BookOpen, RotateCcw, ChevronRight, Zap, Brain } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { QuizResult, Difficulty } from '@/data/quizQuestions';

interface QuizResultsProps {
  result: QuizResult;
  difficulty: Difficulty;
  onRetry: () => void;
  onNextLevel: () => void;
  onReview: () => void;
}

const QuizResults = ({ result, difficulty, onRetry, onNextLevel, onReview }: QuizResultsProps) => {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const duration = 1500;
    const steps = 60;
    const increment = result.percentage / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= result.percentage) {
        setAnimatedScore(result.percentage);
        clearInterval(timer);
      } else {
        setAnimatedScore(Math.round(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [result.percentage]);

  const getGrade = (score: number) => {
    if (score >= 90) return { letter: 'A', label: 'Excellent', color: 'emerald' };
    if (score >= 80) return { letter: 'B', label: 'Good', color: 'blue' };
    if (score >= 70) return { letter: 'C', label: 'Satisfactory', color: 'yellow' };
    if (score >= 60) return { letter: 'D', label: 'Needs Work', color: 'orange' };
    return { letter: 'F', label: 'Review Required', color: 'red' };
  };

  const grade = getGrade(result.percentage);
  const passed = result.percentage >= (difficulty === 'beginner' ? 70 : difficulty === 'intermediate' ? 75 : difficulty === 'advanced' ? 80 : 85);

  const nextLevelMap: Record<Difficulty, Difficulty | null> = {
    beginner: 'intermediate',
    intermediate: 'advanced',
    advanced: 'institutional',
    institutional: null,
  };

  const nextLevel = nextLevelMap[difficulty];

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-10">
        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-${grade.color}-500/10 border border-${grade.color}-500/30 mb-6`}>
          <Trophy size={18} className={`text-${grade.color}-500`} />
          <span className={`text-sm font-medium text-${grade.color}-500`}>Quiz Complete</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-2">
          {passed ? 'Congratulations!' : 'Keep Learning'}
        </h2>
        <p className="text-white/60">
          {passed 
            ? 'You have demonstrated solid understanding of Smart Money Concepts.' 
            : 'Review the material and try again to strengthen your knowledge.'}
        </p>
      </div>

      {/* Main Score Card */}
      <div className={`p-8 rounded-2xl bg-${grade.color}-500/5 border border-${grade.color}-500/30 mb-8`}>
        <div className="flex flex-col lg:flex-row items-center gap-8">
          {/* Score Circle */}
          <div className="relative">
            <div className="w-40 h-40 rounded-full border-4 border-white/10 flex items-center justify-center">
              <div className={`text-5xl font-display font-bold text-${grade.color}-500`}>
                {animatedScore}%
              </div>
            </div>
            <div className={`absolute -top-2 -right-2 w-12 h-12 rounded-full bg-${grade.color}-500 flex items-center justify-center text-white font-display font-bold text-xl`}>
              {grade.letter}
            </div>
          </div>

          {/* Score Details */}
          <div className="flex-1 text-center lg:text-left">
            <div className={`text-${grade.color}-500 font-display font-bold text-2xl mb-2`}>
              {grade.label}
            </div>
            <div className="text-white/60 mb-4">
              You answered {result.correctAnswers} out of {result.totalQuestions} questions correctly
            </div>
            <div className="flex flex-wrap justify-center lg:justify-start gap-3">
              <Badge className={`bg-${grade.color}-500/20 text-${grade.color}-500`}>
                <CheckCircle size={14} className="mr-1" />
                {result.correctAnswers} Correct
              </Badge>
              <Badge className="bg-white/10 text-white/70">
                <Target size={14} className="mr-1" />
                {result.totalQuestions - result.correctAnswers} Incorrect
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Institutional Readiness */}
      <div className="p-6 rounded-2xl bg-white/5 border border-white/10 mb-8">
        <div className="flex items-center gap-3 mb-4">
          <Zap className="text-electric-blue" size={24} />
          <h3 className="font-display font-semibold text-white">Institutional Readiness Score</h3>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-500 transition-all duration-1000"
                style={{ width: `${result.institutionalReadiness}%` }}
              />
            </div>
          </div>
          <div className="text-2xl font-display font-bold text-electric-blue">
            {result.institutionalReadiness}%
          </div>
        </div>
        <p className="text-white/50 text-sm mt-2">
          Based on accuracy, difficulty performance, and weak area analysis
        </p>
      </div>

      {/* Module Performance */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* Strong Areas */}
        {result.strongAreas.length > 0 && (
          <div className="p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/30">
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle className="text-emerald-500" size={20} />
              <h3 className="font-display font-semibold text-white">Strong Areas</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {result.strongAreas.map((area, i) => (
                <Badge key={i} className="bg-emerald-500/20 text-emerald-500">
                  {area}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {/* Weak Areas */}
        {result.weakAreas.length > 0 && (
          <div className="p-6 rounded-2xl bg-red-500/5 border border-red-500/30">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="text-red-500" size={20} />
              <h3 className="font-display font-semibold text-white">Areas for Improvement</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {result.weakAreas.map((area, i) => (
                <Badge key={i} className="bg-red-500/20 text-red-500">
                  {area}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Difficulty Breakdown */}
      <div className="p-6 rounded-2xl bg-white/5 border border-white/10 mb-8">
        <h3 className="font-display font-semibold text-white mb-4 flex items-center gap-2">
          <TrendingUp size={20} className="text-electric-blue" />
          Performance by Difficulty
        </h3>
        <div className="space-y-3">
          {Object.entries(result.difficultyBreakdown).map(([diff, stats]) => {
            if (stats.total === 0) return null;
            const pct = Math.round((stats.correct / stats.total) * 100);
            const diffColor = diff === 'beginner' ? 'emerald' : diff === 'intermediate' ? 'blue' : diff === 'advanced' ? 'orange' : 'purple';
            return (
              <div key={diff} className="flex items-center gap-4">
                <div className="w-24 text-white/60 text-sm capitalize">{diff}</div>
                <div className="flex-1">
                  <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                    <div 
                      className={`h-full bg-${diffColor}-500 transition-all duration-500`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
                <div className="w-16 text-right text-white/70 text-sm">
                  {stats.correct}/{stats.total}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recommendations */}
      <div className="p-6 rounded-2xl bg-white/5 border border-white/10 mb-8">
        <h3 className="font-display font-semibold text-white mb-4 flex items-center gap-2">
          <Brain size={20} className="text-electric-blue" />
          Recommendations
        </h3>
        <ul className="space-y-2">
          {result.recommendations.map((rec, i) => (
            <li key={i} className="flex items-start gap-3 text-white/70">
              <ChevronRight size={18} className="text-electric-blue flex-shrink-0 mt-0.5" />
              {rec}
            </li>
          ))}
        </ul>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Button
          onClick={onRetry}
          variant="outline"
          className="flex-1 py-4 rounded-xl border-white/20 text-white hover:bg-white/10"
        >
          <RotateCcw size={18} className="mr-2" />
          Retry This Level
        </Button>
        
        {passed && nextLevel && (
          <Button
            onClick={onNextLevel}
            className="flex-1 bg-electric-blue hover:bg-electric-blue/90 text-white py-4 rounded-xl"
          >
            <Trophy size={18} className="mr-2" />
            Try {nextLevel.charAt(0).toUpperCase() + nextLevel.slice(1)} Level
          </Button>
        )}
        
        {!passed && (
          <Button
            onClick={onReview}
            className="flex-1 bg-orange-500 hover:bg-orange-500/90 text-white py-4 rounded-xl"
          >
            <BookOpen size={18} className="mr-2" />
            Review Material
          </Button>
        )}
      </div>
    </div>
  );
};

export default QuizResults;
