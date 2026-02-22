import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  BookOpen, 
  TrendingUp, 
  Eye, 
  Crosshair, 
  Shield, 
  Brain,
  Newspaper,
  BarChart3,
  CheckSquare,
  Lightbulb
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ModuleOverview = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.module-card',
        { y: 60, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const modules = [
    {
      num: '01',
      title: 'The Dictionary',
      subtitle: 'Core Concepts',
      desc: 'Master the essential vocabulary of institutional trading—from market structure to liquidity concepts.',
      topics: ['50+ Terms', 'Market Structure', 'Liquidity', 'Order Blocks', 'FVGs'],
      icon: BookOpen,
      color: 'from-blue-500/20 to-transparent',
      href: '#dictionary',
    },
    {
      num: '02',
      title: 'Bias Formation',
      subtitle: 'Market Direction',
      desc: 'Learn to form high-confidence directional bias using multi-timeframe analysis.',
      topics: ['Daily Bias', 'Top-Down Analysis', 'Daily Profiles', 'Candle Range Theory'],
      icon: TrendingUp,
      color: 'from-emerald-500/20 to-transparent',
      href: '#bias',
    },
    {
      num: '03',
      title: 'Visual Definitions',
      subtitle: 'Advanced Concepts',
      desc: 'Deep dive into Fair Value Gaps, Order Blocks, Breakers, and institutional zones.',
      topics: ['FVGs', 'IFVGs', 'Breaker Blocks', 'SMT Divergence'],
      icon: Eye,
      color: 'from-purple-500/20 to-transparent',
      href: '#visual-defs',
    },
    {
      num: '04',
      title: 'Entry Models',
      subtitle: 'Precision Execution',
      desc: 'Master battle-tested entry strategies used by professional traders.',
      topics: ['Silver Bullet', 'Turtle Soup', 'Unicorn', 'OTE', 'AMD'],
      icon: Crosshair,
      color: 'from-orange-500/20 to-transparent',
      href: '#entry-models',
    },
    {
      num: '05',
      title: 'Risk Management',
      subtitle: 'Capital Protection',
      desc: 'Institutional-grade risk architecture for long-term survival and growth.',
      topics: ['1% Rule', 'Drawdown', 'Prop Scaling', 'Live Accounts'],
      icon: Shield,
      color: 'from-red-500/20 to-transparent',
      href: '#risk',
    },
    {
      num: '06',
      title: 'Trading Psychology',
      subtitle: 'Mental Mastery',
      desc: 'Overcome the psychological barriers that destroy retail traders.',
      topics: ['Ego', 'Fear', 'Greed', 'Discipline'],
      icon: Brain,
      color: 'from-cyan-500/20 to-transparent',
      href: '#psychology',
    },
    {
      num: '07',
      title: 'News & Events',
      subtitle: 'Economic Calendar',
      desc: 'Navigate high-impact news events and market-moving catalysts.',
      topics: ['Red Folder Events', 'FOMC', 'NFP', 'CPI'],
      icon: Newspaper,
      color: 'from-yellow-500/20 to-transparent',
      href: '#news',
    },
    {
      num: '08',
      title: 'Confluence',
      subtitle: 'Probability',
      desc: 'Stack confluence factors to identify high-probability setups.',
      topics: ['Scoring System', 'Hierarchy', 'Price Cycle'],
      icon: BarChart3,
      color: 'from-pink-500/20 to-transparent',
      href: '#confluence',
    },
    {
      num: '09',
      title: 'Trading Checklist',
      subtitle: 'Execution Framework',
      desc: 'Systematic approach to trade validation and management.',
      topics: ['Pre-Trade', 'Setup', 'Entry', 'Management'],
      icon: CheckSquare,
      color: 'from-indigo-500/20 to-transparent',
      href: '#checklist',
    },
    {
      num: '10',
      title: 'Smart Money Philosophy',
      subtitle: 'Core Principles',
      desc: 'Understand the foundational philosophy behind institutional trading.',
      topics: ['SMC/ICT', 'Liquidity Theory', 'Price Cycle', 'Killzones'],
      icon: Lightbulb,
      color: 'from-teal-500/20 to-transparent',
      href: '#philosophy',
    },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="modules"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-electric-blue/5 rounded-full blur-[200px]" />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-16">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-medium text-electric-blue uppercase tracking-widest mb-4">
            Learning Path
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-4">
            10 Comprehensive Modules
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto mb-6">
            A structured educational pathway from foundational terminology to advanced execution frameworks
          </p>
          <button
            onClick={() => scrollToSection('#quiz')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-electric-blue/10 border border-electric-blue/30 text-electric-blue text-sm hover:bg-electric-blue/20 transition-colors"
          >
            <Brain size={16} />
            Test Your Knowledge with the Mastery Quiz
          </button>
        </div>

        {/* Module Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
          {modules.map((module, i) => (
            <button
              key={i}
              onClick={() => scrollToSection(module.href)}
              className="module-card group relative text-left p-6 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-electric-blue/50 hover:shadow-glow-blue"
            >
              {/* Module Number */}
              <div className="absolute top-4 right-4 text-4xl font-display font-bold text-white/5 group-hover:text-electric-blue/20 transition-colors">
                {module.num}
              </div>

              {/* Icon */}
              <div className="mb-4 p-3 rounded-xl bg-gradient-to-br ${module.color} bg-white/5 w-fit group-hover:bg-electric-blue/20 transition-colors">
                <module.icon className="text-electric-blue" size={24} />
              </div>

              {/* Content */}
              <h3 className="font-display font-semibold text-white text-lg mb-1 group-hover:text-electric-blue transition-colors">
                {module.title}
              </h3>
              <p className="text-sm text-electric-blue mb-2">{module.subtitle}</p>
              <p className="text-sm text-white/50 mb-4 line-clamp-2">{module.desc}</p>

              {/* Topics */}
              <div className="flex flex-wrap gap-1.5">
                {module.topics.slice(0, 3).map((topic, j) => (
                  <span
                    key={j}
                    className="text-xs px-2 py-1 rounded-full bg-white/5 text-white/60"
                  >
                    {topic}
                  </span>
                ))}
                {module.topics.length > 3 && (
                  <span className="text-xs px-2 py-1 rounded-full bg-white/5 text-white/60">
                    +{module.topics.length - 3}
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ModuleOverview;
