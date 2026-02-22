import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Shield, TrendingDown, Wallet, AlertTriangle, CheckCircle, Calculator } from 'lucide-react';
import { Slider } from '@/components/ui/slider';

gsap.registerPlugin(ScrollTrigger);

const Module5Risk = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [accountSize, setAccountSize] = useState(100000);
  const [riskPercent, setRiskPercent] = useState(1);
  const [stopLoss, setStopLoss] = useState(20);

  const positionSize = Math.floor((accountSize * (riskPercent / 100)) / stopLoss);
  const dollarRisk = accountSize * (riskPercent / 100);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.risk-header',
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
        '.risk-card',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.risk-content',
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const drawdownRules = [
    { threshold: '50%', action: 'Reduce size 25%', color: 'yellow' },
    { threshold: '75%', action: 'Reduce size 50%, only A+ setups', color: 'orange' },
    { threshold: '90%', action: 'Stop trading immediately', color: 'red' },
  ];

  const scalingPhases = [
    { phase: 'Phase 1', name: 'Master Prop First', desc: 'Focus on passing evaluations and reaching payout targets' },
    { phase: 'Phase 2', name: 'Parallel Track', desc: 'Withdraw profits and allocate to personal live account' },
    { phase: 'Phase 3', name: 'Full Transition', desc: 'Live account income matches or exceeds prop payouts' },
  ];

  return (
    <section
      id="risk"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a0a] to-black" />
      <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-red-500/5 rounded-full blur-[200px]" />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-16">
        {/* Header */}
        <div className="risk-header text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/30 mb-6">
            <Shield size={16} className="text-red-500" />
            <span className="text-sm font-medium text-red-500">Module 5</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-4">
            Risk Management
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Institutional-grade risk architecture for long-term survival and growth. 
            Professional risk management ensures no single loss eliminates your ability to trade.
          </p>
        </div>

        <div className="risk-content space-y-8">
          {/* The 1% Rule */}
          <div className="risk-card grid lg:grid-cols-2 gap-8">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <h3 className="font-display font-semibold text-white text-xl mb-4 flex items-center gap-2">
                <TrendingDown className="text-red-500" size={24} />
                The 1% Rule
              </h3>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30">
                  <p className="text-white font-semibold mb-2">Never risk more than 1% per trade</p>
                  <p className="text-white/60 text-sm">Maximum 2% daily risk. Survive up to 10 consecutive losses.</p>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-white/60">High-confluence setups:</span>
                    <span className="text-emerald-500">1.5-2%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/60">Standard setups:</span>
                    <span className="text-white">1%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/60">Lower conviction:</span>
                    <span className="text-yellow-500">0.5%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/60">During drawdown:</span>
                    <span className="text-red-500">0.25-0.5%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Position Size Calculator */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <h3 className="font-display font-semibold text-white text-xl mb-4 flex items-center gap-2">
                <Calculator className="text-electric-blue" size={24} />
                Position Size Calculator
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="text-white/60 text-sm mb-2 block">Account Size: ${accountSize.toLocaleString()}</label>
                  <Slider
                    value={[accountSize]}
                    onValueChange={(v) => setAccountSize(v[0])}
                    min={10000}
                    max={500000}
                    step={5000}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-white/60 text-sm mb-2 block">Risk %: {riskPercent}%</label>
                  <Slider
                    value={[riskPercent]}
                    onValueChange={(v) => setRiskPercent(v[0])}
                    min={0.25}
                    max={3}
                    step={0.25}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="text-white/60 text-sm mb-2 block">Stop Loss (pips/points): {stopLoss}</label>
                  <Slider
                    value={[stopLoss]}
                    onValueChange={(v) => setStopLoss(v[0])}
                    min={5}
                    max={100}
                    step={5}
                    className="w-full"
                  />
                </div>
                <div className="p-4 rounded-xl bg-electric-blue/10 border border-electric-blue/30">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-white/60 text-xs mb-1">Position Size</div>
                      <div className="text-2xl font-display font-bold text-electric-blue">{positionSize.toLocaleString()}</div>
                    </div>
                    <div>
                      <div className="text-white/60 text-xs mb-1">Dollar Risk</div>
                      <div className="text-2xl font-display font-bold text-white">${dollarRisk.toLocaleString()}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Drawdown Management */}
          <div className="risk-card p-6 rounded-2xl bg-white/5 border border-white/10">
            <h3 className="font-display font-semibold text-white text-xl mb-6 flex items-center gap-2">
              <AlertTriangle className="text-orange-500" size={24} />
              Drawdown Management (50/75/90 Rule)
            </h3>
            <div className="grid sm:grid-cols-3 gap-4">
              {drawdownRules.map((rule, i) => (
                <div key={i} className={`p-4 rounded-xl bg-${rule.color}-500/10 border border-${rule.color}-500/30`}>
                  <div className={`text-${rule.color}-500 font-display font-bold text-2xl mb-2`}>{rule.threshold}</div>
                  <p className="text-white/70 text-sm">{rule.action}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 rounded-xl bg-white/5">
              <h4 className="text-white font-semibold mb-3">Recovery Protocol:</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">5% down:</span>
                  <span className="text-white/60">Risk 0.5%, high-confluence only, single session</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">8% down:</span>
                  <span className="text-white/60">Risk 0.25%, kill zones only, max 1 trade/day, 24h break after loss</span>
                </div>
              </div>
            </div>
          </div>

          {/* Prop Firm Scaling */}
          <div className="risk-card p-6 rounded-2xl bg-white/5 border border-white/10">
            <h3 className="font-display font-semibold text-white text-xl mb-6 flex items-center gap-2">
              <Wallet className="text-emerald-500" size={24} />
              Prop Firm Scaling Pipeline
            </h3>
            <div className="grid sm:grid-cols-3 gap-4">
              {scalingPhases.map((phase, i) => (
                <div key={i} className="relative p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="absolute -top-3 left-4 px-2 py-1 rounded bg-emerald-500/20 text-emerald-500 text-xs font-bold">
                    {phase.phase}
                  </div>
                  <h4 className="text-white font-semibold mt-2 mb-2">{phase.name}</h4>
                  <p className="text-white/50 text-sm">{phase.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white/5">
                <h4 className="text-white font-semibold mb-2">Scaling Rules</h4>
                <ul className="space-y-1 text-sm text-white/60">
                  <li>• Keep risk % constant</li>
                  <li>• Increase absolute $ risk proportionally</li>
                  <li>• Maintain trade quality</li>
                  <li>• Compound profits</li>
                </ul>
              </div>
              <div className="p-4 rounded-xl bg-white/5">
                <h4 className="text-white font-semibold mb-2">Reinvestment Strategy</h4>
                <ul className="space-y-1 text-sm text-white/60">
                  <li>• 70-80% reinvest</li>
                  <li>• 20-30% withdraw</li>
                  <li>• Build 5-15 accounts across firms</li>
                  <li>• Hybrid: 70% prop / 30% live</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Universal Checklist */}
          <div className="risk-card p-6 rounded-2xl bg-gradient-to-br from-red-500/10 to-transparent border border-red-500/30">
            <h3 className="font-display font-semibold text-white text-xl mb-6 flex items-center gap-2">
              <CheckCircle className="text-red-500" size={24} />
              Universal Risk Management Checklist
            </h3>
            <div className="grid sm:grid-cols-3 gap-6">
              <div>
                <h4 className="text-white font-semibold mb-3">Prop Firm</h4>
                <ul className="space-y-2 text-sm">
                  {['Risk ≤1% per trade', 'Daily loss ≤2-4%', 'Max drawdown ≤8-10%', 'Reduce size 50% after 2 losses'].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-white/60">
                      <CheckCircle size={14} className="text-emerald-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-3">Live Account</h4>
                <ul className="space-y-2 text-sm">
                  {['Risk 0.5-1% per trade', 'Daily limit ≤2%', 'Max drawdown 10-15%', '6-month emergency fund'].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-white/60">
                      <CheckCircle size={14} className="text-emerald-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-3">Scaling</h4>
                <ul className="space-y-2 text-sm">
                  {['Prop scaling: 10% every 3-4 months', 'Live scaling: match prop size', 'Multiple accounts: 5-15', 'Long-term: fund live growth'].map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-white/60">
                      <CheckCircle size={14} className="text-emerald-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Module5Risk;
