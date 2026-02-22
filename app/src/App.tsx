import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import Introduction from './sections/Introduction';
import ModuleOverview from './sections/ModuleOverview';
import Module1Dictionary from './sections/Module1Dictionary';
import Module2Bias from './sections/Module2Bias';
import Module3VisualDefs from './sections/Module3VisualDefs';
import Module4EntryModels from './sections/Module4EntryModels';
import Module5Risk from './sections/Module5Risk';
import Module6Psychology from './sections/Module6Psychology';
import Module7News from './sections/Module7News';
import Module8Confluence from './sections/Module8Confluence';
import Module9Checklist from './sections/Module9Checklist';
import Module10Philosophy from './sections/Module10Philosophy';
import QuizContainer from './components/quiz/QuizContainer';
import CTASection from './sections/CTASection';
import Footer from './sections/Footer';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize scroll-triggered animations
    const ctx = gsap.context(() => {
      // Smooth scroll behavior for anchor links
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (this: HTMLAnchorElement, e: Event) {
          e.preventDefault();
          const href = this.getAttribute('href');
          if (href) {
            const target = document.querySelector(href);
            if (target) {
              target.scrollIntoView({ behavior: 'smooth' });
            }
          }
        });
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainRef} className="min-h-screen bg-black text-white overflow-x-hidden">
      <Navigation />
      <main>
        <Hero />
        <Introduction />
        <ModuleOverview />
        <Module1Dictionary />
        <Module2Bias />
        <Module3VisualDefs />
        <Module4EntryModels />
        <Module5Risk />
        <Module6Psychology />
        <Module7News />
        <Module8Confluence />
        <Module9Checklist />
        <Module10Philosophy />
        <QuizContainer />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
