import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Crosshair, Clock, Target, TrendingUp, Zap, Shield, ChevronRight, CheckCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

gsap.registerPlugin(ScrollTrigger);

const Module4EntryModels = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedModel, setSelectedModel] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.entry-header',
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
        '.entry-card',
        { y: 30, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.entry-grid',
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const entryModels = [
    {
      name: 'Silver Bullet Strategy',
      icon: Clock,
      type: 'Time-Based',
      description: 'Time-based algorithmic model that repeats in specific one-hour windows when institutional volatility is highest.',
      timeWindows: [
        'London Open: 03:00 AM - 05:00 AM EST',
        'New York AM: 09:50 AM - 11:10 AM EST (Most Popular)',
        'New York PM: 01:00 PM - 03:00 PM EST'
      ],
      setup: [
        'Identify HTF Bias (1H or 15M)',
        'Wait for liquidity sweep (recent high/low)',
        'Look for Break of Structure with displacement',
        'Enter on FVG retracement within the time window'
      ],
      confluences: ['Time Window', 'Liquidity Sweep', 'Displacement', 'FVG'],
      winRate: '75-80%',
      color: 'blue'
    },
    {
      name: 'Turtle Soup Strategy',
      icon: Target,
      type: 'Reversal',
      description: 'Intraday reversal pattern designed to trap breakout traders by identifying where price will fake out a key level.',
      timeWindows: ['Anytime (most powerful during Killzones)'],
      setup: [
        'Identify HTF Draw on Liquidity (20+ bars old)',
        'Wait for price to sweep above/below that level',
        'Look for rejection/failure to stay beyond level',
        'Enter on MSS/CHoCH with FVG retracement'
      ],
      confluences: ['HTF Liquidity', 'Sweep', 'Rejection', 'MSS/FVG'],
      winRate: '70-75%',
      color: 'orange'
    },
    {
      name: 'Unicorn Setup',
      icon: Zap,
      type: 'High-Confluence',
      description: 'High-probability model where a Breaker Block and FVG overlap, creating a powerful confluence zone.',
      timeWindows: ['Killzone timing preferred'],
      setup: [
        'HTF Liquidity Sweep (PDH/PDL, 4H FVG)',
        'LTF Liquidity Taken (equal highs/lows)',
        'Identify Breaker Block formation',
        'FVG overlaps with Breaker Block',
        'CISD confirms direction'
      ],
      confluences: ['Breaker Block', 'FVG Overlap', 'HTF Liquidity', 'CISD'],
      winRate: '85-90%',
      color: 'purple'
    },
    {
      name: 'OTE (Optimal Trade Entry)',
      icon: TrendingUp,
      type: 'Pullback',
      description: 'Precision entry framework for institutional pullbacks within strong trends using Fibonacci retracements.',
      timeWindows: ['London or NY Open (non-negotiable)'],
      setup: [
        'Confirm HTF Bias (Daily/4H)',
        'Liquidity must be taken first',
        'Displacement creates FVG',
        'Fibonacci retracement to 50%-79% (70.5% optimal)',
        'OTE aligns with PD Array (FVG/OB)'
      ],
      confluences: ['Fibonacci', 'Premium/Discount', 'PD Array', 'Killzone'],
      winRate: '75-80%',
      color: 'emerald'
    },
    {
      name: 'AMD/Power of Three',
      icon: Shield,
      type: 'Session-Based',
      description: 'Daily institutional delivery model exploiting how price is engineered across Asian, London, and New York sessions.',
      timeWindows: ['Asian: 6PM-12AM EST', 'London: 12AM EST', 'NY: 8AM EST'],
      setup: [
        'Mark Asian High/Low (Accumulation)',
        'London sweeps one side (Manipulation)',
        'Look for reversal confirmation (MSS/CHoCH)',
        'Enter during NY distribution'
      ],
      confluences: ['Asian Range', 'London Sweep', 'NY Expansion', 'PO3 Cycle'],
      winRate: '70-75%',
      color: 'cyan'
    },
    {
      name: 'SMT Divergence',
      icon: Crosshair,
      type: 'Confirmation',
      description: 'Smart Money Technique using divergence between correlated assets for confirmation and timing.',
      timeWindows: ['London/NY Openings'],
      setup: [
        'Identify correlated markets (ES/NQ, DXY/EUR)',
        'Confirm at HTF PD Array',
        'Look for structural divergence',
        'One asset makes HH, other makes LH (bearish)',
        'Enter on confirmation with displacement'
      ],
      confluences: ['Correlated Assets', 'HTF PD Array', 'Divergence', 'Displacement'],
      winRate: '70-75%',
      color: 'pink'
    },
  ];

  const selectedModelData = entryModels[selectedModel];

  return (
    <section
      id="entry-models"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a0a] to-black" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-[200px]" />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-16">
        {/* Header */}
        <div className="entry-header text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/30 mb-6">
            <Crosshair size={16} className="text-orange-500" />
            <span className="text-sm font-medium text-orange-500">Module 4</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-4">
            Entry Models
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Master battle-tested entry strategies used by professional traders. 
            Each model is designed for specific market conditions with defined confluence factors.
          </p>
        </div>

        {/* Model Selector */}
        <div className="entry-grid grid lg:grid-cols-3 gap-6 mb-8">
          {entryModels.map((model, i) => (
            <button
              key={i}
              onClick={() => setSelectedModel(i)}
              className={`entry-card text-left p-5 rounded-xl border transition-all ${
                selectedModel === i
                  ? 'bg-white/10 border-orange-500/50'
                  : 'bg-white/5 border-white/10 hover:border-white/30'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`p-2 rounded-lg bg-${model.color}-500/20`}>
                  <model.icon className={`text-${model.color}-500`} size={20} />
                </div>
                <Badge className={`bg-${model.color}-500/20 text-${model.color}-500 border-${model.color}-500/30`}>
                  {model.type}
                </Badge>
              </div>
              <h3 className="font-display font-semibold text-white mb-2">{model.name}</h3>
              <p className="text-white/50 text-sm line-clamp-2">{model.description}</p>
              {selectedModel === i && (
                <div className="mt-3 flex items-center text-orange-500 text-sm">
                  <span>Selected</span>
                  <ChevronRight size={16} className="ml-1" />
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Selected Model Detail */}
        <div className="p-6 lg:p-8 rounded-2xl bg-white/5 border border-white/10">
          <div className="flex flex-col lg:flex-row lg:items-start gap-8">
            {/* Left: Overview */}
            <div className="lg:w-1/3">
              <div className={`inline-flex items-center gap-2 p-3 rounded-xl bg-${selectedModelData.color}-500/20 mb-4`}>
                <selectedModelData.icon className={`text-${selectedModelData.color}-500`} size={28} />
              </div>
              <h3 className="font-display font-bold text-white text-2xl mb-2">
                {selectedModelData.name}
              </h3>
              <p className="text-white/60 mb-4">{selectedModelData.description}</p>
              
              <div className="p-4 rounded-xl bg-white/5">
                <div className="text-sm text-white/40 mb-1">Expected Win Rate</div>
                <div className={`text-3xl font-display font-bold text-${selectedModelData.color}-500`}>
                  {selectedModelData.winRate}
                </div>
              </div>
            </div>

            {/* Right: Details */}
            <div className="lg:w-2/3 space-y-6">
              {/* Time Windows */}
              <div>
                <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                  <Clock size={18} className="text-orange-500" />
                  Time Windows
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedModelData.timeWindows.map((window, i) => (
                    <span key={i} className="px-3 py-1.5 rounded-full bg-white/5 text-white/70 text-sm">
                      {window}
                    </span>
                  ))}
                </div>
              </div>

              {/* Setup Steps */}
              <div>
                <h4 className="text-white font-semibold mb-3">Setup Process:</h4>
                <div className="space-y-2">
                  {selectedModelData.setup.map((step, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-orange-500/20 text-orange-500 flex items-center justify-center text-xs font-bold flex-shrink-0">
                        {i + 1}
                      </div>
                      <p className="text-white/70 text-sm">{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Confluences */}
              <div>
                <h4 className="text-white font-semibold mb-3">Required Confluences:</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedModelData.confluences.map((conf, i) => (
                    <Badge key={i} className="bg-orange-500/20 text-orange-500 border-orange-500/30">
                      <CheckCircle size={12} className="mr-1" />
                      {conf}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pro Tip */}
        <div className="mt-8 p-6 rounded-xl bg-gradient-to-r from-orange-500/10 to-transparent border border-orange-500/30">
          <div className="flex items-start gap-4">
            <div className="p-2 rounded-lg bg-orange-500/20">
              <Zap className="text-orange-500" size={24} />
            </div>
            <div>
              <h4 className="font-display font-semibold text-white mb-2">Pro Tip</h4>
              <p className="text-white/60">
                All entry models work best when aligned with the Daily Bias. If your Daily Bias is bearish, 
                only look for short setups to significantly increase your win rate. Never trade against 
                your higher timeframe bias.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Module4EntryModels;
