import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BookOpen, Target, Shield, Brain } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Introduction = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          end: 'center center',
          toggleActions: 'play none none reverse',
        },
      });

      tl.fromTo(
        '.intro-eyebrow',
        { x: -50, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.6, ease: 'expo.out' }
      )
        .fromTo(
          '.intro-title span',
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'expo.out' },
          0.2
        )
        .fromTo(
          '.intro-body',
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'smooth' },
          0.6
        )
        .fromTo(
          '.intro-highlight',
          { scale: 0.95, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.4, ease: 'elastic.out(1, 0.5)' },
          1
        )
        .fromTo(
          '.intro-feature',
          { x: -30, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.4, stagger: 0.1, ease: 'expo.out' },
          1.2
        )
        .fromTo(
          '.intro-card',
          { rotateY: -90, opacity: 0 },
          { rotateY: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'expo.out' },
          0.4
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const features = [
    { icon: BookOpen, text: '10 Progressive Learning Modules' },
    { icon: Target, text: 'Advanced Entry Models & Strategies' },
    { icon: Shield, text: 'Professional Risk Architecture' },
    { icon: Brain, text: 'Psychological Mastery Framework' },
  ];

  return (
    <section
      id="introduction"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-electric-blue/5 to-transparent" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-electric-blue/5 rounded-full blur-[150px]" />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div>
            <span className="intro-eyebrow inline-block text-sm font-medium text-electric-blue uppercase tracking-widest mb-4">
              Your Transformation Starts Here
            </span>

            <h2 className="intro-title text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-6 leading-tight">
              <span className="inline-block">From</span>{' '}
              <span className="inline-block">Retail</span>{' '}
              <span className="inline-block">to</span>{' '}
              <span className="inline-block text-gradient">Institutional</span>
            </h2>

            <div className="intro-body space-y-4 text-white/70 text-lg leading-relaxed mb-8">
              <p>
                Welcome to The Institutional Trader&apos;s Manual, a structured blueprint for mastering 
                Smart Money Concepts (SMC) and ICT methodology developed by Michael J. Huddleston.
              </p>
              <p>
                This manual was created for traders ready to transition from speculation and indicator 
                dependency into institutional-level market analysis—replacing confusion with clarity, 
                randomness with structure, and emotional execution with calculated precision.
              </p>
            </div>

            <div className="intro-highlight p-4 rounded-xl bg-electric-blue/10 border border-electric-blue/30 mb-8">
              <p className="text-electric-blue font-display font-semibold text-lg">
                &ldquo;Markets are not chaotic—they are engineered.&rdquo;
              </p>
            </div>

            <div className="space-y-3">
              {features.map((feature, i) => (
                <div
                  key={i}
                  className="intro-feature flex items-center gap-3 text-white/80"
                >
                  <feature.icon className="text-electric-blue" size={20} />
                  <span>{feature.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Cards */}
          <div className="relative" style={{ perspective: '1000px' }}>
            <div className="grid gap-4">
              {[
                {
                  title: 'Complete Framework',
                  desc: 'From foundational terminology to advanced execution',
                  icon: BookOpen,
                  gradient: 'from-electric-blue/20 to-transparent',
                },
                {
                  title: 'Institutional Mindset',
                  desc: 'Think like smart money, not retail traders',
                  icon: Brain,
                  gradient: 'from-purple-500/20 to-transparent',
                },
                {
                  title: 'Precision Execution',
                  desc: 'Battle-tested entry models with high probability',
                  icon: Target,
                  gradient: 'from-emerald-500/20 to-transparent',
                },
              ].map((card, i) => (
                <div
                  key={i}
                  className={`intro-card relative p-6 rounded-2xl bg-gradient-to-br ${card.gradient} border border-white/10 backdrop-blur-sm card-hover`}
                  style={{
                    transform: `rotateY(${i % 2 === 0 ? '-5' : '5'}deg) translateZ(${20 + i * 10}px)`,
                  }}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-white/5">
                      <card.icon className="text-electric-blue" size={24} />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-white text-lg mb-1">
                        {card.title}
                      </h3>
                      <p className="text-white/60 text-sm">{card.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-4 -right-4 p-4 rounded-xl bg-electric-blue text-white shadow-glow-blue">
              <div className="text-2xl font-display font-bold">100+</div>
              <div className="text-xs opacity-80">Pages of Content</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Introduction;
