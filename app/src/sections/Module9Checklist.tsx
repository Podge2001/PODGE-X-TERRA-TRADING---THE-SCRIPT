import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckSquare, ClipboardList, Play, Target, Shield } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Module9Checklist = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  const [beforeTrading, setBeforeTrading] = useState([
    { id: 1, text: 'Check economic calendar for high-impact news', checked: false },
    { id: 2, text: 'Mark higher timeframe bias (Daily/4H)', checked: false },
    { id: 3, text: 'Identify kill zone time window', checked: false },
    { id: 4, text: 'Mark all liquidity levels (BSL/SSL)', checked: false },
    { id: 5, text: 'Identify order blocks and FVGs', checked: false },
  ]);

  const [duringSetup, setDuringSetup] = useState([
    { id: 1, text: 'Price sweeps liquidity (inducement completed)', checked: false },
    { id: 2, text: 'Structure breaks in intended direction (BOS/ChoCH)', checked: false },
    { id: 3, text: 'Price reaches OTE zone or premium/discount array', checked: false },
    { id: 4, text: 'Lower timeframe confirmation (MSS + FVG)', checked: false },
    { id: 5, text: 'Minimum 3 confluence factors present', checked: false },
  ]);

  const [entryExecution, setEntryExecution] = useState([
    { id: 1, text: 'Risk calculated (≤1% of account)', checked: false },
    { id: 2, text: 'Stop loss placed at invalidation', checked: false },
    { id: 3, text: 'Target 1 set at 1R (internal liquidity)', checked: false },
    { id: 4, text: 'Target 2 set at 2R+ (external liquidity)', checked: false },
    { id: 5, text: 'Position size calculated correctly', checked: false },
  ]);

  const [tradeManagement, setTradeManagement] = useState([
    { id: 1, text: 'Move to breakeven at 2R', checked: false },
    { id: 2, text: 'Trail stop behind new structure', checked: false },
    { id: 3, text: 'Take partial profits at targets', checked: false },
    { id: 4, text: 'Journal the trade setup and outcome', checked: false },
  ]);

  const toggleCheck = (list: typeof beforeTrading, setList: typeof setBeforeTrading, id: number) => {
    setList(list.map(item => item.id === id ? { ...item, checked: !item.checked } : item));
  };

  const getProgress = (list: typeof beforeTrading) => {
    return Math.round((list.filter(item => item.checked).length / list.length) * 100);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.checklist-header',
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
        '.checklist-card',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.checklist-content',
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const renderChecklist = (
    title: string,
    Icon: React.ElementType,
    list: typeof beforeTrading,
    setList: typeof setBeforeTrading,
    color: string
  ) => {
    const progress = getProgress(list);
    
    return (
      <div className={`checklist-card p-6 rounded-2xl bg-white/5 border border-white/10`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg bg-${color}-500/20`}>
              <Icon className={`text-${color}-500`} size={20} />
            </div>
            <h3 className="font-display font-semibold text-white">{title}</h3>
          </div>
          <div className={`text-${color}-500 font-display font-bold`}>{progress}%</div>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full h-2 rounded-full bg-white/10 mb-4 overflow-hidden">
          <div 
            className={`h-full bg-${color}-500 transition-all duration-500`}
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="space-y-2">
          {list.map((item) => (
            <button
              key={item.id}
              onClick={() => toggleCheck(list, setList, item.id)}
              className={`w-full flex items-start gap-3 p-3 rounded-lg transition-all ${
                item.checked ? 'bg-white/5' : 'hover:bg-white/5'
              }`}
            >
              <div className={`w-5 h-5 rounded border flex items-center justify-center flex-shrink-0 mt-0.5 ${
                item.checked ? `bg-${color}-500 border-${color}-500` : 'border-white/20'
              }`}>
                {item.checked && <CheckSquare size={12} className="text-white" />}
              </div>
              <span className={`text-left text-sm ${item.checked ? 'text-white/50 line-through' : 'text-white/70'}`}>
                {item.text}
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  };

  const totalProgress = Math.round(
    (getProgress(beforeTrading) + getProgress(duringSetup) + getProgress(entryExecution) + getProgress(tradeManagement)) / 4
  );

  return (
    <section
      id="checklist"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a0a] to-black" />
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-[200px]" />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-16">
        {/* Header */}
        <div className="checklist-header text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/30 mb-6">
            <CheckSquare size={16} className="text-indigo-500" />
            <span className="text-sm font-medium text-indigo-500">Module 9</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-4">
            Complete Trading Checklist
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            A systematic approach to trade validation and management. 
            Never enter a trade without completing your checklist.
          </p>
        </div>

        {/* Overall Progress */}
        <div className="checklist-card mb-8 p-6 rounded-2xl bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/30">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-display font-semibold text-white text-xl">Overall Progress</h3>
              <p className="text-white/60 text-sm">Complete all sections before trading</p>
            </div>
            <div className="text-4xl font-display font-bold text-indigo-500">{totalProgress}%</div>
          </div>
          <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500"
              style={{ width: `${totalProgress}%` }}
            />
          </div>
        </div>

        {/* Checklists Grid */}
        <div className="checklist-content grid lg:grid-cols-2 gap-6">
          {renderChecklist('Before Trading', ClipboardList, beforeTrading, setBeforeTrading, 'blue')}
          {renderChecklist('During Setup', Target, duringSetup, setDuringSetup, 'orange')}
          {renderChecklist('Entry Execution', Play, entryExecution, setEntryExecution, 'emerald')}
          {renderChecklist('Trade Management', Shield, tradeManagement, setTradeManagement, 'purple')}
        </div>

        {/* Reset Button */}
        <div className="mt-8 text-center">
          <button
            onClick={() => {
              setBeforeTrading(beforeTrading.map(i => ({ ...i, checked: false })));
              setDuringSetup(duringSetup.map(i => ({ ...i, checked: false })));
              setEntryExecution(entryExecution.map(i => ({ ...i, checked: false })));
              setTradeManagement(tradeManagement.map(i => ({ ...i, checked: false })));
            }}
            className="px-6 py-3 rounded-xl bg-white/5 text-white/60 hover:bg-white/10 hover:text-white transition-colors text-sm"
          >
            Reset All Checklists
          </button>
        </div>
      </div>
    </section>
  );
};

export default Module9Checklist;
