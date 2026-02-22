import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Newspaper, AlertCircle, Clock, Calendar, TrendingUp, AlertTriangle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

gsap.registerPlugin(ScrollTrigger);

const Module7News = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.news-header',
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
        '.news-card',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.news-content',
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const highImpactEvents = [
    { event: 'FOMC Rate Decision', currency: 'USD', impact: 'EXTREME', action: 'No trading during' },
    { event: 'Non-Farm Payrolls', currency: 'USD', impact: 'EXTREME', action: 'Seek & Destroy (low probability)' },
    { event: 'ECB Rate Decision', currency: 'EUR', impact: 'EXTREME', action: 'No trading during news' },
    { event: 'CPI / PPI', currency: 'All', impact: 'HIGH', action: 'Caution, widen stops' },
    { event: 'GDP Reports', currency: 'All', impact: 'HIGH', action: 'Reduce size' },
    { event: 'Retail Sales', currency: 'USD', impact: 'HIGH', action: 'Monitor AMD' },
    { event: 'ISM Manufacturing', currency: 'USD', impact: 'MED-HIGH', action: 'Trade with caution' },
    { event: 'Unemployment Claims', currency: 'USD', impact: 'MEDIUM', action: 'Normal trading' },
  ];

  const newsRules = [
    'Match news to instrument (USD news for NASDAQ, etc.)',
    'Never trade into red-folder news',
    'Use news sweeps as liquidity confirmation',
    'Stand aside during extreme volatility',
  ];

  const fridayPattern = {
    title: 'Friday Seek & Destroy Pattern',
    description: 'A common pattern where the market consolidates Monday-Thursday, then makes its true move on Friday after news.',
    structure: [
      'Mon-Thu: Consolidation and accumulation',
      'Friday: News release triggers HTF sweep',
      'True move (distribution) follows the sweep',
    ],
    action: 'Wait for sweep + MSS/CISD before entering',
  };

  return (
    <section
      id="news"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a0a] to-black" />
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-[200px]" />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-16">
        {/* Header */}
        <div className="news-header text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/30 mb-6">
            <Newspaper size={16} className="text-yellow-500" />
            <span className="text-sm font-medium text-yellow-500">Module 7</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-4">
            News & Economic Events
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Navigate high-impact news events and market-moving catalysts. 
            Learn when to trade and when to stand aside.
          </p>
        </div>

        <div className="news-content space-y-8">
          {/* News Sources */}
          <div className="news-card p-6 rounded-2xl bg-white/5 border border-white/10">
            <h3 className="font-display font-semibold text-white text-xl mb-4 flex items-center gap-2">
              <Calendar className="text-yellow-500" size={24} />
              News Sources & Impact Levels
            </h3>
            <div className="grid sm:grid-cols-3 gap-4 mb-6">
              <div className="p-4 rounded-xl bg-white/5">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <span className="text-white font-medium">Low Impact</span>
                </div>
                <p className="text-white/50 text-sm">Normal trading conditions</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 rounded-full bg-orange-500" />
                  <span className="text-white font-medium">Medium Impact</span>
                </div>
                <p className="text-white/50 text-sm">Reduce size, selective entries</p>
              </div>
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-red-500 font-medium">High Impact (Red Folder)</span>
                </div>
                <p className="text-red-400 text-sm">No trading ±10 min of release</p>
              </div>
            </div>
            <p className="text-white/60 text-sm">
              Primary Source: <span className="text-yellow-500">Forex Factory</span> (color-coded impact) | 
              Alternatives: Investing.com, DailyFX, Bloomberg Terminal
            </p>
          </div>

          {/* High Impact Events Table */}
          <div className="news-card p-6 rounded-2xl bg-white/5 border border-white/10">
            <h3 className="font-display font-semibold text-white text-xl mb-6 flex items-center gap-2">
              <AlertCircle className="text-red-500" size={24} />
              High-Impact News (Red Folder Events)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 px-4 text-white/60 font-medium text-sm">Event</th>
                    <th className="text-left py-3 px-4 text-white/60 font-medium text-sm">Currency</th>
                    <th className="text-left py-3 px-4 text-white/60 font-medium text-sm">Impact</th>
                    <th className="text-left py-3 px-4 text-white/60 font-medium text-sm">Trading Action</th>
                  </tr>
                </thead>
                <tbody>
                  {highImpactEvents.map((event, i) => (
                    <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-3 px-4 text-white">{event.event}</td>
                      <td className="py-3 px-4">
                        <Badge className="bg-white/10 text-white/70">{event.currency}</Badge>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`text-sm font-medium ${
                          event.impact === 'EXTREME' ? 'text-red-500' :
                          event.impact === 'HIGH' ? 'text-orange-500' :
                          event.impact === 'MED-HIGH' ? 'text-yellow-500' :
                          'text-white/60'
                        }`}>
                          {event.impact}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-white/60 text-sm">{event.action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* News Management Rules */}
          <div className="news-card grid lg:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <h3 className="font-display font-semibold text-white text-xl mb-4 flex items-center gap-2">
                <AlertTriangle className="text-yellow-500" size={24} />
                News Management Rules
              </h3>
              <ul className="space-y-3">
                {newsRules.map((rule, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-yellow-500/20 text-yellow-500 flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {i + 1}
                    </div>
                    <span className="text-white/70">{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-yellow-500/10 to-transparent border border-yellow-500/30">
              <h3 className="font-display font-semibold text-white text-xl mb-4 flex items-center gap-2">
                <TrendingUp className="text-yellow-500" size={24} />
                {fridayPattern.title}
              </h3>
              <p className="text-white/60 mb-4">{fridayPattern.description}</p>
              <div className="space-y-2 mb-4">
                {fridayPattern.structure.map((step, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm">
                    <span className="text-yellow-500">•</span>
                    <span className="text-white/70">{step}</span>
                  </div>
                ))}
              </div>
              <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
                <span className="text-yellow-500 text-sm font-medium">Action: </span>
                <span className="text-white/70 text-sm">{fridayPattern.action}</span>
              </div>
            </div>
          </div>

          {/* Killzones & Macros */}
          <div className="news-card p-6 rounded-2xl bg-white/5 border border-white/10">
            <h3 className="font-display font-semibold text-white text-xl mb-6 flex items-center gap-2">
              <Clock className="text-electric-blue" size={24} />
              Killzones & Macros (EST Times)
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { name: 'London Open', time: '2:00 AM - 5:00 AM', type: 'Killzone', desc: 'Manipulation, directional clarity' },
                { name: 'New York AM', time: '8:30 AM - 12:00 PM', type: 'Killzone', desc: 'Distribution, main execution' },
                { name: 'New York PM', time: '1:00 PM - 4:30 PM', type: 'Killzone', desc: 'Continuation, PM reversals' },
                { name: 'London Close', time: '11:00 AM - 12:00 PM', type: 'Killzone', desc: 'Profit-taking, reversals' },
              ].map((kz, i) => (
                <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white font-semibold">{kz.name}</span>
                    <Badge className="bg-electric-blue/20 text-electric-blue text-xs">{kz.type}</Badge>
                  </div>
                  <div className="text-electric-blue text-sm mb-1">{kz.time}</div>
                  <p className="text-white/50 text-xs">{kz.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 rounded-xl bg-white/5">
              <h4 className="text-white font-semibold mb-2">New York Macros (Intraday Windows)</h4>
              <div className="flex flex-wrap gap-2">
                {['8:50-9:10 AM', '9:50-10:10 AM', '10:50-11:10 AM', '1:10-1:40 PM', '3:15-3:45 PM'].map((macro, i) => (
                  <span key={i} className="px-3 py-1.5 rounded-full bg-electric-blue/10 text-electric-blue text-sm">
                    {macro}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Module7News;
