import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, ArrowRight, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Canvas particle animation
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx2d = canvas.getContext('2d');
        if (ctx2d) {
          canvas.width = window.innerWidth;
          canvas.height = window.innerHeight;

          const particles: Array<{
            x: number;
            y: number;
            vx: number;
            vy: number;
            size: number;
            alpha: number;
          }> = [];

          for (let i = 0; i < 50; i++) {
            particles.push({
              x: Math.random() * canvas.width,
              y: Math.random() * canvas.height,
              vx: (Math.random() - 0.5) * 0.5,
              vy: (Math.random() - 0.5) * 0.5,
              size: Math.random() * 2 + 1,
              alpha: Math.random() * 0.5 + 0.2,
            });
          }

          let animationId: number;
          const animate = () => {
            ctx2d.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach((p, i) => {
              p.x += p.vx;
              p.y += p.vy;

              if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
              if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

              ctx2d.beginPath();
              ctx2d.arc(p.x, p.y, p.size, 0, Math.PI * 2);
              ctx2d.fillStyle = `rgba(0, 102, 255, ${p.alpha})`;
              ctx2d.fill();

              // Draw connections
              particles.slice(i + 1).forEach((p2) => {
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 150) {
                  ctx2d.beginPath();
                  ctx2d.moveTo(p.x, p.y);
                  ctx2d.lineTo(p2.x, p2.y);
                  ctx2d.strokeStyle = `rgba(0, 102, 255, ${0.1 * (1 - dist / 150)})`;
                  ctx2d.stroke();
                }
              });
            });

            animationId = requestAnimationFrame(animate);
          };

          animate();

          return () => cancelAnimationFrame(animationId);
        }
      }

      // GSAP Animations
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

      tl.fromTo(
        '.hero-eyebrow',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        0.5
      )
        .fromTo(
          '.hero-title-word',
          { y: 100, opacity: 0, rotateX: -90 },
          { y: 0, opacity: 1, rotateX: 0, duration: 1, stagger: 0.15 },
          0.8
        )
        .fromTo(
          '.hero-subtitle',
          { filter: 'blur(20px)', opacity: 0 },
          { filter: 'blur(0px)', opacity: 1, duration: 0.8 },
          1.2
        )
        .fromTo(
          '.hero-cta-primary',
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.6, ease: 'elastic.out(1, 0.5)' },
          1.5
        )
        .fromTo(
          '.hero-cta-secondary',
          { x: 50, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.5 },
          1.65
        )
        .fromTo(
          '.scroll-indicator',
          { opacity: 0 },
          { opacity: 1, duration: 0.5 },
          2
        );

      // Scroll-triggered fade out
      ScrollTrigger.create({
        trigger: heroRef.current,
        start: 'top top',
        end: '50% top',
        scrub: true,
        onUpdate: (self) => {
          if (contentRef.current) {
            gsap.set(contentRef.current, {
              y: -self.progress * 100,
              opacity: 1 - self.progress,
            });
          }
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToContent = () => {
    const element = document.querySelector('#introduction');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black z-[1]" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-30 z-[1]" />

      {/* Animated Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-electric-blue/20 rounded-full blur-[120px] animate-pulse-glow z-[1]" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-electric-blue/10 rounded-full blur-[100px] animate-float z-[1]" />

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
      >
        {/* Eyebrow */}
        <div className="hero-eyebrow mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-electric-blue">
            <Play size={14} className="fill-electric-blue" />
            INSTITUTIONAL TRADING MASTERY
          </span>
        </div>

        {/* Title */}
        <h1
          ref={titleRef}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-bold text-white mb-6 leading-tight"
          style={{ perspective: '1000px' }}
        >
          <span className="hero-title-word inline-block">MASTER</span>{' '}
          <span className="hero-title-word inline-block text-gradient">SMART</span>{' '}
          <span className="hero-title-word inline-block text-gradient">MONEY</span>{' '}
          <span className="hero-title-word inline-block">CONCEPTS</span>
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="hero-subtitle text-lg sm:text-xl md:text-2xl text-white/70 max-w-3xl mx-auto mb-10 font-light"
        >
          The Complete ICT Trading Framework — From Foundation to Advanced Execution
        </p>

        {/* CTAs */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            onClick={scrollToContent}
            className="hero-cta-primary btn-primary text-lg px-8 py-6 rounded-xl group"
          >
            Begin Your Journey
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            onClick={() => {
              const el = document.querySelector('#modules');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            variant="outline"
            className="hero-cta-secondary text-lg px-8 py-6 rounded-xl border-white/20 text-white hover:bg-white/10"
          >
            Explore Modules
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          {[
            { value: '10+', label: 'Modules' },
            { value: '50+', label: 'Terms' },
            { value: '8', label: 'Strategies' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-electric-blue">
                {stat.value}
              </div>
              <div className="text-sm text-white/50 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="scroll-indicator absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <button
          onClick={scrollToContent}
          className="flex flex-col items-center gap-2 text-white/50 hover:text-white transition-colors"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ChevronDown className="animate-bounce" size={24} />
        </button>
      </div>
    </section>
  );
};

export default Hero;
