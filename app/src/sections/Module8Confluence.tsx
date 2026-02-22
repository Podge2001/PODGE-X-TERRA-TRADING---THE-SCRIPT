import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BarChart3, Layers, Target, TrendingUp, CheckCircle, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Module8Confluence = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [score, setScore] = useState(0);

  const scoringFactors = [
    { factor: 'Clear liquidity level', points: 2, checked: false },
    { factor: 'Strong sweep with momentum', points: 2, checked: false },
    { factor: 'Quick return (1-4 candles)', points: 2, checked: false },
    { factor: 'Kill zone timing', points: 1, checked: false },
    { factor: 'Higher timeframe bias', points: 1, checked: false },
    { factor: 'Volume spike', points: 1, checked: false },
    { factor: 'FVG/OB confluence', points: 1, checked: false },
  ];

  const [factors, setFactors] = useState(scoringFactors);

  useEffect(() => {
    const newScore = factors.filter(f => f.checked).reduce((acc, f) => acc + f.points, 0);
    setScore(newScore);
  }, [factors]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.confluence-header',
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
        '.confluence-card',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.confluence-content',
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const hierarchy = [
    { rank: 1, setup: 'HTF Bias + Kill Zone + Turtle Soup + FVG + OB', probability: '90%+', components: ['Trend', 'Timing', 'Liquidity', 'Structure'] },
    { rank: 2, setup: 'Unicorn Model (FVG + Breaker) + HTF Liquidity', probability: '85%', components: ['FVG', 'Breaker', 'HTF Target'] },
    { rank: 3, setup: 'OTE + FVG + Kill Zone + Session Timing', probability: '80%', components: ['Fib', 'Imbalance', 'Time'] },
    { rank: 4, setup: 'CISD + IFVG + SMT Divergence', probability: '75%', components: ['Structure', 'Inversion', 'Divergence'] },
    { rank: 5, setup: 'OB Entry + ADR Level + Structure', probability: '70%', components: ['Single Block', 'Range', 'Alignment'] },
    { rank: 6, setup: 'Single FVG or Single OB in isolation', probability: '60%', components: ['One factor only'] },
  ];

  const getRecommendation = (score: number) => {
    if (score >= 9) return { text: 'Maximum Position Size', color: 'emerald' };
    if (score >= 7) return { text: 'Standard Size', color: 'blue' };
    if (score >= 5) return { text: 'Reduced Size', color: 'yellow' };
    return { text: 'Skip Trade', color: 'red' };
  };

  const recommendation = getRecommendation(score);

  return (
    <section
      id="confluence"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a0a] to-black" />
      <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-500/5 rounded-full blur-[200px]" />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-16">
        {/* Header */}
        <div className="confluence-header text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/30 mb-6">
            <BarChart3 size={16} className="text-pink-500" />
            <span className="text-sm font-medium text-pink-500">Module 8</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-4">
            Confluence & Probability
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Stack confluence factors to identify high-probability setups. 
            The more factors align, the higher your edge.
          </p>
        </div>

        <div className="confluence-content space-y-8">
          {/* Confluence Hierarchy */}
          <div className="confluence-card p-6 rounded-2xl bg-white/5 border border-white/10">
            <h3 className="font-display font-semibold text-white text-xl mb-6 flex items-center gap-2">
              <Layers className="text-pink-500" size={24} />
              Confluence Hierarchy (Highest to Lowest Probability)
            </h3>
            <div className="space-y-3">
              {hierarchy.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-pink-500/20 text-pink-500 flex items-center justify-center font-display font-bold">
                    {item.rank}
                  </div>
                  <div className="flex-1">
                    <div className="text-white font-medium mb-1">{item.setup}</div>
                    <div className="flex flex-wrap gap-1">
                      {item.components.map((comp, j) => (
                        <span key={j} className="text-xs text-white/40">{comp}</span>
                      ))}
                    </div>
                  </div>
                  <div className={`text-lg font-display font-bold ${
                    parseInt(item.probability) >= 85 ? 'text-emerald-500' :
                    parseInt(item.probability) >= 75 ? 'text-blue-500' :
                    parseInt(item.probability) >= 65 ? 'text-yellow-500' :
                    'text-white/60'
                  }`}>
                    {item.probability}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Confluence Scoring System */}
          <div className="confluence-card grid lg:grid-cols-2 gap-8">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <h3 className="font-display font-semibold text-white text-xl mb-6 flex items-center gap-2">
                <Target className="text-electric-blue" size={24} />
                Confluence Scoring System
              </h3>
              <div className="space-y-3">
                {factors.map((factor, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      const newFactors = [...factors];
                      newFactors[i].checked = !newFactors[i].checked;
                      setFactors(newFactors);
                    }}
                    className={`w-full flex items-center justify-between p-3 rounded-lg transition-all ${
                      factor.checked ? 'bg-electric-blue/20 border border-electric-blue/30' : 'bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded border flex items-center justify-center ${
                        factor.checked ? 'bg-electric-blue border-electric-blue' : 'border-white/20'
                      }`}>
                        {factor.checked && <CheckCircle size={12} className="text-white" />}
                      </div>
                      <span className={factor.checked ? 'text-white' : 'text-white/60'}>{factor.factor}</span>
                    </div>
                    <span className={`font-bold ${factor.checked ? 'text-electric-blue' : 'text-white/40'}`}>
                      +{factor.points}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              {/* Score Display */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-electric-blue/20 to-transparent border border-electric-blue/30">
                <div className="text-center">
                  <div className="text-white/60 text-sm mb-2">Total Score</div>
                  <div className="text-6xl font-display font-bold text-electric-blue mb-4">
                    {score}/11
                  </div>
                  <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-${recommendation.color}-500/20 text-${recommendation.color}-500`}>
                    <Star size={16} />
                    {recommendation.text}
                  </div>
                </div>
              </div>

              {/* Threshold Guide */}
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <h4 className="text-white font-semibold mb-4">Trade Thresholds</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 rounded bg-emerald-500/10">
                    <span className="text-emerald-500 text-sm">9-11 points</span>
                    <span className="text-white/60 text-sm">Maximum position size</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded bg-blue-500/10">
                    <span className="text-blue-500 text-sm">7-8 points</span>
                    <span className="text-white/60 text-sm">Standard size</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded bg-yellow-500/10">
                    <span className="text-yellow-500 text-sm">5-6 points</span>
                    <span className="text-white/60 text-sm">Reduced size</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded bg-red-500/10">
                    <span className="text-red-500 text-sm">Below 5</span>
                    <span className="text-white/60 text-sm">Skip trade</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* The Price Cycle */}
          <div className="confluence-card p-6 rounded-2xl bg-gradient-to-br from-pink-500/10 to-transparent border border-pink-500/30">
            <h3 className="font-display font-semibold text-white text-xl mb-6 flex items-center gap-2">
              <TrendingUp className="text-pink-500" size={24} />
              The Price Cycle (AMD + Retracement)
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { phase: 'Accumulation', letter: 'A', desc: 'Smart money builds positions quietly. Price consolidates.', color: 'blue' },
                { phase: 'Manipulation', letter: 'M', desc: 'False moves to trap retail. Sweeps collect stop orders.', color: 'orange' },
                { phase: 'Distribution', letter: 'D', desc: 'Price moves strongly in intended direction. Trend develops.', color: 'emerald' },
                { phase: 'Retracement', letter: 'R', desc: 'Price consolidates again. Cycle repeats forming HTF trends.', color: 'purple' },
              ].map((item, i) => (
                <div key={i} className="relative p-4 rounded-xl bg-white/5">
                  <div className={`absolute -top-3 left-4 w-8 h-8 rounded-full bg-${item.color}-500 flex items-center justify-center text-white font-display font-bold`}>
                    {item.letter}
                  </div>
                  <h4 className={`text-${item.color}-500 font-semibold mt-4 mb-2`}>{item.phase}</h4>
                  <p className="text-white/50 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 rounded-xl bg-white/5">
              <p className="text-white/70 text-sm">
                <span className="text-pink-500 font-semibold">Key Insight: </span>
                You are not trading random price movement. You are trading your position within this cycle 
                relative to higher timeframe structure. The edge comes from recognizing which phase is active 
                and aligning your entries with distribution rather than fighting against it.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Module8Confluence;
