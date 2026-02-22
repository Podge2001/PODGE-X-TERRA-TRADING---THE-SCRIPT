import { useState } from 'react';
import { Brain, Target, Trophy, Zap, ChevronRight, BarChart3, BookOpen, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Difficulty } from '@/data/quizQuestions';

interface QuizIntroProps {
  onStart: (difficulty: Difficulty) => void;
}

const QuizIntro = ({ onStart }: QuizIntroProps) => {
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>('beginner');

  const difficulties = [
    {
      id: 'beginner' as Difficulty,
      name: 'Beginner',
      description: 'Foundation concepts and basic terminology',
      questions: 15,
      passingScore: 70,
      icon: BookOpen,
      color: 'emerald',
      features: ['Core terminology', 'Basic concepts', 'Foundation building'],
    },
    {
      id: 'intermediate' as Difficulty,
      name: 'Intermediate',
      description: 'Application and pattern recognition',
      questions: 20,
      passingScore: 75,
      icon: Target,
      color: 'blue',
      features: ['Scenario analysis', 'Pattern recognition', 'Setup identification'],
    },
    {
      id: 'advanced' as Difficulty,
      name: 'Advanced',
      description: 'Integration and complex scenarios',
      questions: 25,
      passingScore: 80,
      icon: Zap,
      color: 'orange',
      features: ['Multi-confluence analysis', 'Complex scenarios', 'Edge cases'],
    },
    {
      id: 'institutional' as Difficulty,
      name: 'Institutional',
      description: 'Mastery and professional thinking',
      questions: 30,
      passingScore: 85,
      icon: Trophy,
      color: 'purple',
      features: ['Professional mindset', 'Market context', 'Precision execution'],
    },
  ];

  const selectedDiff = difficulties.find(d => d.id === selectedDifficulty)!;

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-electric-blue/10 border border-electric-blue/30 mb-6">
          <Brain size={18} className="text-electric-blue" />
          <span className="text-sm font-medium text-electric-blue">Knowledge Assessment</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">
          ICT Trading Mastery Quiz
        </h2>
        <p className="text-white/60 max-w-xl mx-auto">
          Test your understanding, expose blind spots, and build unconscious competence 
          in Smart Money Concepts through precision questioning.
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-3 gap-4 mb-10">
        {[
          { value: '200+', label: 'Questions', icon: BarChart3 },
          { value: '10', label: 'Modules', icon: BookOpen },
          { value: '4', label: 'Levels', icon: CheckCircle },
        ].map((stat, i) => (
          <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/10 text-center">
            <stat.icon className="mx-auto text-electric-blue mb-2" size={24} />
            <div className="text-2xl font-display font-bold text-white">{stat.value}</div>
            <div className="text-white/50 text-sm">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Difficulty Selection */}
      <div className="mb-8">
        <h3 className="text-white font-semibold mb-4 text-center">Select Your Level</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {difficulties.map((diff) => (
            <button
              key={diff.id}
              onClick={() => setSelectedDifficulty(diff.id)}
              className={`p-4 rounded-xl border transition-all text-left ${
                selectedDifficulty === diff.id
                  ? `bg-${diff.color}-500/10 border-${diff.color}-500/50`
                  : 'bg-white/5 border-white/10 hover:border-white/30'
              }`}
            >
              <div className={`p-2 rounded-lg bg-${diff.color}-500/20 w-fit mb-3`}>
                <diff.icon className={`text-${diff.color}-500`} size={20} />
              </div>
              <h4 className={`font-display font-semibold mb-1 ${
                selectedDifficulty === diff.id ? `text-${diff.color}-500` : 'text-white'
              }`}>
                {diff.name}
              </h4>
              <p className="text-white/50 text-xs mb-2">{diff.description}</p>
              <div className="flex items-center gap-2 text-xs">
                <Badge className={`bg-${diff.color}-500/20 text-${diff.color}-500`}>
                  {diff.questions} Qs
                </Badge>
                <span className="text-white/40">Pass: {diff.passingScore}%</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Selected Difficulty Details */}
      <div className={`p-6 rounded-2xl bg-${selectedDiff.color}-500/5 border border-${selectedDiff.color}-500/30 mb-8`}>
        <div className="flex items-start gap-4">
          <div className={`p-3 rounded-xl bg-${selectedDiff.color}-500/20`}>
            <selectedDiff.icon className={`text-${selectedDiff.color}-500`} size={28} />
          </div>
          <div className="flex-1">
            <h4 className={`font-display font-bold text-${selectedDiff.color}-500 text-lg mb-2`}>
              {selectedDiff.name} Level
            </h4>
            <p className="text-white/60 text-sm mb-4">{selectedDiff.description}</p>
            <div className="flex flex-wrap gap-2">
              {selectedDiff.features.map((feature, i) => (
                <span key={i} className="px-3 py-1 rounded-full bg-white/5 text-white/70 text-sm">
                  {feature}
                </span>
              ))}
            </div>
          </div>
          <div className="text-right">
            <div className={`text-3xl font-display font-bold text-${selectedDiff.color}-500`}>
              {selectedDiff.questions}
            </div>
            <div className="text-white/50 text-sm">Questions</div>
          </div>
        </div>
      </div>

      {/* Start Button */}
      <div className="text-center">
        <Button
          onClick={() => onStart(selectedDifficulty)}
          className={`btn-primary text-lg px-10 py-6 rounded-xl group bg-${selectedDiff.color}-500 hover:bg-${selectedDiff.color}-500/90`}
        >
          Start {selectedDiff.name} Quiz
          <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>
        <p className="text-white/40 text-sm mt-4">
          Quiz covers all 10 modules • Adaptive difficulty • Instant feedback
        </p>
      </div>
    </div>
  );
};

export default QuizIntro;
