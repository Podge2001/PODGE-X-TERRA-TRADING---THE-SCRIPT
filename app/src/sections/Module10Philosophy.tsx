import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Lightbulb, Users, TrendingUp, Clock, Target, BookOpen, Zap, Shield } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Module10Philosophy = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.philosophy-header',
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
        '.philosophy-card',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.philosophy-content',
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const philosophyPoints = [
    {
      title: 'What is SMC / ICT',
      icon: BookOpen,
      description: 'Smart Money Concepts is a trading framework that studies how institutional players operate. Unlike conventional methods, SMC focuses on understanding the mechanics behind price movements.',
      points: [
        'Focuses on order blocks, liquidity pools, and market structure',
        'Emphasizes cause-and-effect nature of market moves',
        'Provides repeatable patterns rooted in institutional behavior',
      ],
      color: 'blue'
    },
    {
      title: 'Institutional vs. Retail Mindset',
      icon: Users,
      description: 'Retail traders often lose because they fight the smart money. SMC trains traders to think like institutions.',
      points: [
        'Retail: Quick wins, guessing direction, emotional decisions',
        'Institutional: Secure liquidity, patient, strategic, meticulous risk control',
        'Price moves are engineered for liquidity capture',
      ],
      color: 'purple'
    },
    {
      title: 'Liquidity Theory',
      icon: TrendingUp,
      description: 'Markets move for one primary reason: liquidity. Institutions cannot move markets without sufficient liquidity.',
      points: [
        'Price is drawn to areas where orders cluster',
        'Institutions engineer price to collect liquidity',
        'Markets are designed to harvest liquidity before major moves',
      ],
      color: 'emerald'
    },
  ];

  const priceCycle = [
    { phase: 'Accumulation', desc: 'Institutions quietly accumulate positions. Price moves sideways.', icon: Target },
    { phase: 'Manipulation', desc: 'Artificial price moves to harvest liquidity. Stop hunts and fake breakouts.', icon: Zap },
    { phase: 'Distribution', desc: 'Institutions take profits by selling to late retail participants.', icon: TrendingUp },
    { phase: 'Retracement', desc: 'Market retraces or reaccumulates for the next cycle.', icon: Clock },
  ];

  const keyTakeaways = [
    'Markets are engineered by institutions, not random',
    'Liquidity drives price—observe it, don\'t chase it',
    'The Price-Cycle: Accumulation, Manipulation, Distribution, Retracement',
    'Session times and killzones provide timing advantages',
    'Align trades with macro session trends',
  ];

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a0a] to-black" />
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-teal-500/5 to-transparent" />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-16">
        {/* Header */}
        <div className="philosophy-header text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/30 mb-6">
            <Lightbulb size={16} className="text-teal-500" />
            <span className="text-sm font-medium text-teal-500">Module 10</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-4">
            Smart Money Philosophy
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Understand the foundational philosophy behind institutional trading. 
            Markets are not random—they are engineered.
          </p>
        </div>

        <div className="philosophy-content space-y-8">
          {/* Core Philosophy Cards */}
          <div className="grid lg:grid-cols-3 gap-6">
            {philosophyPoints.map((point, i) => (
              <div
                key={i}
                className={`philosophy-card p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-${point.color}-500/50 transition-all`}
              >
                <div className={`p-3 rounded-xl bg-${point.color}-500/20 w-fit mb-4`}>
                  <point.icon className={`text-${point.color}-500`} size={24} />
                </div>
                <h3 className="font-display font-semibold text-white text-lg mb-3">{point.title}</h3>
                <p className="text-white/60 text-sm mb-4">{point.description}</p>
                <ul className="space-y-2">
                  {point.points.map((p, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm">
                      <span className={`text-${point.color}-500 mt-0.5`}>•</span>
                      <span className="text-white/50">{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* The Price Cycle */}
          <div className="philosophy-card p-6 rounded-2xl bg-gradient-to-br from-teal-500/10 to-transparent border border-teal-500/30">
            <h3 className="font-display font-semibold text-white text-xl mb-6 text-center">
              The Price-Cycle Model
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {priceCycle.map((item, i) => (
                <div key={i} className="relative p-4 rounded-xl bg-white/5 text-center">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center">
                    <item.icon size={16} className="text-white" />
                  </div>
                  <h4 className="text-teal-500 font-display font-semibold mt-4 mb-2">{item.phase}</h4>
                  <p className="text-white/50 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Core Principle */}
          <div className="philosophy-card p-8 rounded-2xl bg-gradient-to-r from-teal-500/20 via-cyan-500/20 to-blue-500/20 border border-white/10 text-center">
            <Shield className="mx-auto text-teal-500 mb-4" size={40} />
            <h3 className="font-display font-bold text-white text-2xl mb-4">
              Core Principle: Markets Are Engineered, Not Random
            </h3>
            <p className="text-white/70 max-w-3xl mx-auto mb-6">
              Every price swing, candle, and liquidity grab serves a purpose for large participants. 
              Retail traders lose when they assume price moves randomly. SMC gives you the framework 
              to anticipate these moves, creating a repeatable edge.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {['Where is the liquidity?', 'Who is in control?', 'What is the next engineered move?'].map((q, i) => (
                <span key={i} className="px-4 py-2 rounded-full bg-white/10 text-white text-sm">
                  {q}
                </span>
              ))}
            </div>
          </div>

          {/* Key Takeaways */}
          <div className="philosophy-card p-6 rounded-2xl bg-white/5 border border-white/10">
            <h3 className="font-display font-semibold text-white text-xl mb-6">
              Summary of Key Takeaways
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {keyTakeaways.map((takeaway, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-white/5">
                  <div className="w-6 h-6 rounded-full bg-teal-500/20 text-teal-500 flex items-center justify-center text-xs font-bold flex-shrink-0">
                    {i + 1}
                  </div>
                  <span className="text-white/70">{takeaway}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Module10Philosophy;
