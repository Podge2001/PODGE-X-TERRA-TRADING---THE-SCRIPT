import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TrendingUp, BarChart3, ChevronDown, ChevronUp, Target } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

gsap.registerPlugin(ScrollTrigger);

const Module2Bias = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [expandedProfile, setExpandedProfile] = useState<number | null>(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.bias-header',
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
        '.bias-card',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.bias-content',
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const dailyProfiles = [
    {
      name: 'Classic Buy Day Template',
      type: 'Bullish',
      description: 'The most reliable trending template for beginners.',
      structure: [
        'Asian range is quiet or slightly bearish',
        'London session raids sell-side liquidity (2-5 AM EST)',
        'Strong reversal higher after Judas swing',
        'Major expansion during New York session',
        'Session closes bullish with wide range'
      ],
      entries: ['London Turtle Soup', 'New York OTE pullback (62-79% Fib)'],
      color: 'emerald'
    },
    {
      name: 'London Swing to Z Day',
      type: 'Consolidation',
      description: 'Narrow range consolidation or pause template.',
      structure: [
        'Occurs mid-swing after explosive directional days',
        'Price mimics classic pattern but consolidates',
        'Z-shaped or flat daily profile',
        'No strong continuation during NY session'
      ],
      entries: ['Range-based scalps', 'Wait for breakout confirmation'],
      color: 'yellow'
    },
    {
      name: 'London Swing to NYO/LC Reversal',
      type: 'Reversal',
      description: 'London momentum reverses during New York or London Close.',
      structure: [
        'Begins like Classic Buy Day with London sweep',
        'New York reverses after reaching HTF objective',
        'London establishes swing, NY provides reversal'
      ],
      entries: ['Market structure shift during NY', 'Tight risk parameters'],
      color: 'orange'
    },
    {
      name: 'Range to NYO/LC Rally',
      type: 'Breakout',
      description: 'Breakout and expansion tied to news or session overlap.',
      structure: [
        'Tight consolidation through Asian and London',
        'Small central bank dealing range (<40 pips)',
        'Breaks range, often raiding low first',
        'Strong rally into/after NY Open or London Close'
      ],
      entries: ['Wait for news catalyst', 'Enter on breakout confirmation'],
      color: 'blue'
    },
    {
      name: 'Consolidation Raid On News Release',
      type: 'News-Driven',
      description: 'Consolidation and liquidity accumulation during major news.',
      structure: [
        'Tight consolidation through London into NY',
        'High-impact event (FOMC, CPI, NFP)',
        'Initial fake move/liquidity raid',
        'Reversal and expansion in true direction'
      ],
      entries: ['Wait 15-20 min after release', 'Trade liquidity raid if aligned'],
      color: 'purple'
    },
    {
      name: 'London Swing to Seek & Destroy',
      type: 'Choppy',
      description: 'Choppy, indecisive template with low probability.',
      structure: [
        'London swings aggressively, raids both sides',
        'No sustained follow-through',
        'Zig-zag action into New York',
        'Designed to frustrate directional traders'
      ],
      entries: ['AVOID or scalp only', 'Stand aside if both sides swept'],
      color: 'red'
    }
  ];

  const timeframeAlignment = [
    { tf: 'Monthly/Weekly', purpose: 'Identify overall trend, external draws, HTF Order Blocks', color: 'bg-purple-500' },
    { tf: 'Daily', purpose: 'Mark breaks of structure, HTF OBs/FVGs, imbalances', color: 'bg-blue-500' },
    { tf: 'H4/H1', purpose: 'Refine bias, highlight confluence zones', color: 'bg-cyan-500' },
    { tf: 'M15/M5/M1', purpose: 'Pinpoint execution setups', color: 'bg-emerald-500' },
  ];

  return (
    <section
      id="bias"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a0a] to-black" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-[200px]" />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-16">
        {/* Header */}
        <div className="bias-header text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 mb-6">
            <TrendingUp size={16} className="text-emerald-500" />
            <span className="text-sm font-medium text-emerald-500">Module 2</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-4">
            Bias Formation
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Master the art of forming high-confidence directional bias using multi-timeframe analysis 
            and institutional daily profiles.
          </p>
        </div>

        <div className="bias-content space-y-16">
          {/* Daily Bias Section */}
          <div className="bias-card grid lg:grid-cols-2 gap-8">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <h3 className="font-display font-semibold text-white text-xl mb-4 flex items-center gap-2">
                <Target className="text-emerald-500" size={24} />
                Daily Bias Formation
              </h3>
              <p className="text-white/60 mb-6">
                Your directional outlook for the trading day: bullish, bearish, or range-bound. 
                Derived from higher timeframe analysis.
              </p>
              <div className="space-y-3">
                {[
                  { label: 'Bullish Daily Bias', desc: 'Expectation that price will seek Buy-Side Liquidity', color: 'emerald' },
                  { label: 'Bearish Daily Bias', desc: 'Expectation that price will seek Sell-Side Liquidity', color: 'red' },
                  { label: 'Range-Bound Bias', desc: 'Expectation of consolidation within a range', color: 'yellow' },
                ].map((bias, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-white/5">
                    <div className={`w-3 h-3 rounded-full bg-${bias.color}-500`} />
                    <div>
                      <div className="text-white font-medium text-sm">{bias.label}</div>
                      <div className="text-white/50 text-xs">{bias.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <h3 className="font-display font-semibold text-white text-xl mb-4 flex items-center gap-2">
                <BarChart3 className="text-emerald-500" size={24} />
                How to Form Your Daily Bias
              </h3>
              <div className="space-y-4">
                {[
                  'Assess overall market structure (bullish or bearish)',
                  'Identify key liquidity zones using Higher Time Frames',
                  'Observe Order Blocks (OBs) and Fair Value Gaps (FVGs)',
                  'Analyze price delivery and momentum (CISD/BOS)',
                ].map((step, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {i + 1}
                    </div>
                    <p className="text-white/70 text-sm">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Timeframe Alignment */}
          <div className="bias-card">
            <h3 className="font-display font-semibold text-white text-xl mb-6 text-center">
              Timeframe Alignment (Top-Down Analysis)
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {timeframeAlignment.map((tf, i) => (
                <div
                  key={i}
                  className="relative p-5 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors"
                >
                  <div className={`absolute top-0 left-0 right-0 h-1 ${tf.color} rounded-t-xl`} />
                  <div className="text-2xl font-display font-bold text-white mb-2">{tf.tf}</div>
                  <p className="text-white/50 text-sm">{tf.purpose}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Daily Profiles */}
          <div className="bias-card">
            <h3 className="font-display font-semibold text-white text-xl mb-6 text-center">
              Daily Profiles (Session-Based Trends)
            </h3>
            <p className="text-white/60 text-center mb-8 max-w-2xl mx-auto">
              ICT daily profiles work because price is algorithmically delivered toward predefined 
              liquidity objectives within a structured daily cycle.
            </p>

            <div className="space-y-3">
              {dailyProfiles.map((profile, i) => (
                <div
                  key={i}
                  className="rounded-xl bg-white/5 border border-white/10 overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedProfile(expandedProfile === i ? null : i)}
                    className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <Badge className={`bg-${profile.color}-500/20 text-${profile.color}-500 border-${profile.color}-500/30`}>
                        {profile.type}
                      </Badge>
                      <span className="font-display font-semibold text-white">{profile.name}</span>
                    </div>
                    {expandedProfile === i ? (
                      <ChevronUp className="text-white/40" size={20} />
                    ) : (
                      <ChevronDown className="text-white/40" size={20} />
                    )}
                  </button>

                  {expandedProfile === i && (
                    <div className="px-4 pb-4 border-t border-white/10">
                      <p className="text-white/60 text-sm my-4">{profile.description}</p>
                      
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="text-white font-medium text-sm mb-2">Structure:</h4>
                          <ul className="space-y-1">
                            {profile.structure.map((item, j) => (
                              <li key={j} className="text-white/50 text-xs flex items-start gap-2">
                                <span className="text-emerald-500 mt-0.5">•</span>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="text-white font-medium text-sm mb-2">Entries:</h4>
                          <ul className="space-y-1">
                            {profile.entries.map((item, j) => (
                              <li key={j} className="text-white/50 text-xs flex items-start gap-2">
                                <span className="text-electric-blue mt-0.5">→</span>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Candle Range Theory */}
          <div className="bias-card p-6 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-transparent border border-emerald-500/30">
            <h3 className="font-display font-semibold text-white text-xl mb-4">
              Candle Range Theory (CRT)
            </h3>
            <p className="text-white/60 mb-6">
              Framework mapping HTF OHLC data points to LTF AMD phases. Every candle has four data points 
              that map directly to the Power of 3 phases.
            </p>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { phase: 'Candle 1', name: 'Accumulation', desc: 'Establishes reference range. Consolidation/basing structure.', color: 'blue' },
                { phase: 'Candle 2', name: 'Manipulation', desc: 'Breaks one side of range, raids liquidity, false breakout.', color: 'orange' },
                { phase: 'Candle 3', name: 'Distribution', desc: 'Delivers true move in opposite direction of sweep.', color: 'emerald' },
              ].map((candle, i) => (
                <div key={i} className="p-4 rounded-xl bg-white/5">
                  <div className={`text-${candle.color}-500 font-display font-bold text-lg mb-1`}>{candle.phase}</div>
                  <div className="text-white font-semibold mb-2">{candle.name}</div>
                  <p className="text-white/50 text-sm">{candle.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Module2Bias;
