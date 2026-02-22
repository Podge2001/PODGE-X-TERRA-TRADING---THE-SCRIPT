import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Twitter, Youtube, MessageCircle, Send, ArrowRight, CheckCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.footer-content',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  const quickLinks = [
    { label: 'Home', href: '#' },
    { label: 'Glossary', href: '#dictionary' },
    { label: 'Strategies', href: '#entry-models' },
    { label: 'Risk Management', href: '#risk' },
    { label: 'Psychology', href: '#psychology' },
  ];

  const modules = [
    { label: 'Dictionary', href: '#dictionary' },
    { label: 'Bias Formation', href: '#bias' },
    { label: 'Entry Models', href: '#entry-models' },
    { label: 'Risk Management', href: '#risk' },
  ];

  const socialLinks = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: MessageCircle, href: '#', label: 'Discord' },
    { icon: Youtube, href: '#', label: 'YouTube' },
  ];

  return (
    <footer
      ref={footerRef}
      className="relative py-16 lg:py-24 overflow-hidden border-t border-white/10"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-black" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-electric-blue/5 rounded-full blur-[200px]" />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-16">
        <div className="footer-content grid lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <span className="font-display text-xl font-bold text-white">PODGE</span>
              <span className="text-electric-blue">X</span>
              <span className="font-display text-xl font-bold text-white">TERRA</span>
            </a>
            <p className="text-white/50 text-sm mb-6">
              Institutional Trading Education. Master Smart Money Concepts and trade like the institutions.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-white/50 hover:bg-electric-blue/20 hover:text-electric-blue transition-colors"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <a
                    href={link.href}
                    className="text-white/50 hover:text-electric-blue transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Modules */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Modules</h4>
            <ul className="space-y-2">
              {modules.map((module, i) => (
                <li key={i}>
                  <a
                    href={module.href}
                    className="text-white/50 hover:text-electric-blue transition-colors text-sm"
                  >
                    {module.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-display font-semibold text-white mb-4">Stay Updated</h4>
            <p className="text-white/50 text-sm mb-4">
              Get trading insights and updates delivered to your inbox.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <div className="relative flex-1">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pr-10 bg-white/5 border-white/10 text-white placeholder:text-white/40"
                  disabled={subscribed}
                />
                <Send className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30" size={16} />
              </div>
              <Button
                type="submit"
                className={`px-4 transition-all ${
                  subscribed
                    ? 'bg-emerald-500 hover:bg-emerald-500'
                    : 'bg-electric-blue hover:bg-electric-blue/90'
                }`}
                disabled={subscribed}
              >
                {subscribed ? (
                  <CheckCircle size={18} />
                ) : (
                  <ArrowRight size={18} />
                )}
              </Button>
            </form>
            {subscribed && (
              <p className="text-emerald-500 text-sm mt-2">Thanks for subscribing!</p>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © 2024 PODGE X TERRA. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-white/40 hover:text-white text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-white/40 hover:text-white text-sm transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
