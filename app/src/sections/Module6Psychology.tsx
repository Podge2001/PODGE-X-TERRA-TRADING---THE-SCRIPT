import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Brain, UserX, Frown, DollarSign, Sparkles, Target, CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Module6Psychology = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeChain, setActiveChain] = useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.psych-header',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );

      gsap.fromTo(
        '.psych-card',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.psych-content',
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const threeChains = [
    {
      id: 'ego',
      name: 'Ego & Humility',
      icon: UserX,
      problem: 'Traders view the market through "right vs. wrong" lens, leading to spite, revenge trading, and overleveraging.',
      solutions: [
        'There is no right or wrong in the market - losses are "tuition paid," not personal failures',
        'Stop caring about individual outcomes - trading is a probability game',
        'Less is more - take fewer, higher-quality trades',
        'Take action for your responsibility - own every outcome',
        'You will be humbled - trade only one trade per day/session',
      ],
      color: 'purple'
    },
    {
      id: 'fear',
      name: 'Fear & Confidence',
      icon: Frown,
      problem: 'Fear of losing money, being wrong, or FOMO causes hesitation, early exits, and missed opportunities.',
      solutions: [
        'Understand your fears - reframe losses as "good trades with undesired results"',
        'Look good, feel good, perform good (LFP) - physical routines build confidence',
        'Don\'t escape your goals - know your "why"',
        'Losers vs. Winners System - lock into one proven system until automatic',
        'Become unshakeable - set stops/targets beforehand, let trades run',
      ],
      color: 'blue'
    },
    {
      id: 'greed',
      name: 'Greed & Risk Management',
      icon: DollarSign,
      problem: 'The "greed cycle": unmet expectations → emotional trading → overleveraging → blowout → repeat.',
      solutions: [
        'The most common mistake - lack of risk management is the only error costing accounts',
        'Blackjack Mindset - use CHART system: Create plan, Habits, Accountability, Reward, Tracking',
        'K-I-S-S - One edge, one risk rule, one process',
        'Infinite needs limits - set finite rules ("Law of 1": 1 trade/day, 1% risk)',
        'Do nothing - if conditions aren\'t right, not trading beats 90% who lose by overtrading',
      ],
      color: 'orange'
    },
  ];

  const coolingOffRules = [
    { losses: '2 losses', action: 'No more trading until next day', color: 'yellow' },
    { losses: '3 losses', action: 'No more trading for rest of week', color: 'orange' },
    { losses: 'Daily limit hit', action: '24-hour lockout', color: 'red' },
    { losses: 'Max loss violation', action: 'Week away from charts, review & backtest', color: 'red' },
  ];

  return (
    <section
      id="psychology"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a0a] to-black" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[200px]" />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-16">
        {/* Header */}
        <div className="psych-header text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 mb-6">
            <Brain size={16} className="text-cyan-500" />
            <span className="text-sm font-medium text-cyan-500">Module 6</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-4">
            Trading Psychology
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            90% of trading success is psychological, not technical. Master the mental game 
            to overcome the barriers that destroy retail traders.
          </p>
        </div>

        <div className="psych-content space-y-8">
          {/* The Three Chains */}
          <div>
            <h3 className="font-display font-semibold text-white text-xl mb-6 text-center">
              The Three Chains
            </h3>
            <div className="grid lg:grid-cols-3 gap-6">
              {threeChains.map((chain) => (
                <div
                  key={chain.id}
                  className={`psych-card p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-${chain.color}-500/50 transition-all cursor-pointer`}
                  onClick={() => setActiveChain(activeChain === chain.id ? null : chain.id)}
                >
                  <div className={`p-3 rounded-xl bg-${chain.color}-500/20 w-fit mb-4`}>
                    <chain.icon className={`text-${chain.color}-500`} size={28} />
                  </div>
                  <h4 className="font-display font-semibold text-white text-lg mb-3">{chain.name}</h4>
                  <p className="text-white/50 text-sm mb-4">{chain.problem}</p>
                  
                  <div className={`space-y-2 overflow-hidden transition-all ${activeChain === chain.id ? 'max-h-96' : 'max-h-0'}`}>
                    {chain.solutions.map((solution, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm">
                        <CheckCircle size={14} className={`text-${chain.color}-500 mt-0.5 flex-shrink-0`} />
                        <span className="text-white/70">{solution}</span>
                      </div>
                    ))}
                  </div>
                  
                  <button className={`mt-4 text-${chain.color}-500 text-sm flex items-center gap-1`}>
                    {activeChain === chain.id ? 'Show Less' : 'Show Solutions'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Cooling Off Protocol */}
          <div className="psych-card p-6 rounded-2xl bg-white/5 border border-white/10">
            <h3 className="font-display font-semibold text-white text-xl mb-6 flex items-center gap-2">
              <Sparkles className="text-yellow-500" size={24} />
              Cooling Off Protocol
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {coolingOffRules.map((rule, i) => (
                <div key={i} className={`p-4 rounded-xl bg-${rule.color}-500/10 border border-${rule.color}-500/30`}>
                  <div className={`text-${rule.color}-500 font-display font-bold mb-2`}>{rule.losses}</div>
                  <p className="text-white/70 text-sm">{rule.action}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Golden Scenario */}
          <div className="psych-card p-6 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-transparent border border-cyan-500/30">
            <div className="flex flex-col lg:flex-row lg:items-center gap-6">
              <div className="lg:w-2/3">
                <h3 className="font-display font-semibold text-white text-xl mb-4 flex items-center gap-2">
                  <Target className="text-cyan-500" size={24} />
                  The Golden Scenario (Risk-Free Trades)
                </h3>
                <p className="text-white/70 mb-4">
                  Once price moves favorably, move stops to breakeven. This eliminates fear, ego, and greed 
                  because you literally cannot lose—only win or break even.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Move to breakeven at 2R', 'Trail stop behind new structure', 'Take partial profits at targets'].map((tip, i) => (
                    <span key={i} className="px-3 py-1.5 rounded-full bg-white/5 text-white/70 text-sm">
                      {tip}
                    </span>
                  ))}
                </div>
              </div>
              <div className="lg:w-1/3 p-4 rounded-xl bg-white/5">
                <div className="text-center">
                  <div className="text-4xl font-display font-bold text-cyan-500 mb-2">80/20</div>
                  <p className="text-white/60 text-sm">80% of account violations = emotional decisions</p>
                </div>
              </div>
            </div>
          </div>

          {/* Pre-Trade Mental Checklist */}
          <div className="psych-card p-6 rounded-2xl bg-white/5 border border-white/10">
            <h3 className="font-display font-semibold text-white text-xl mb-6">
              Pre-Trade Mental Checklist
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                'Trading plan followed?',
                'Setup grade A?',
                'Within daily risk limit?',
                'Emotional state journaled?',
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-white/5">
                  <div className="w-5 h-5 rounded border border-white/20 flex items-center justify-center">
                    <CheckCircle size={12} className="text-cyan-500 opacity-0 hover:opacity-100 cursor-pointer" />
                  </div>
                  <span className="text-white/70 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Final Principles */}
          <div className="psych-card p-8 rounded-2xl bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-orange-500/10 border border-white/10 text-center">
            <Sparkles className="mx-auto text-cyan-500 mb-4" size={32} />
            <h3 className="font-display font-bold text-white text-2xl mb-4">
              Success Requires Unchaining Your Brain
            </h3>
            <div className="flex flex-wrap justify-center gap-4 mb-6">
              {['Humility', 'Confidence', 'Discipline'].map((principle, i) => (
                <span key={i} className="px-4 py-2 rounded-full bg-white/10 text-white font-semibold">
                  {principle}
                </span>
              ))}
            </div>
            <p className="text-white/60 max-w-2xl mx-auto">
              Timeline to Mastery: 3-5 years of skill development, not get-rich-quick. 
              You reap what you sow; through discipline and hard work, set yourself free.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Module6Psychology;
