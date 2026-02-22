import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Eye, Layers, Zap, ArrowRightLeft, GitBranch, Activity } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

gsap.registerPlugin(ScrollTrigger);

const Module3VisualDefs = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState('fvg');

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.visual-header',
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
        '.visual-content',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.visual-content',
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const fvgContent = {
    title: 'Fair Value Gaps (FVG)',
    description: 'A three-candle price imbalance where one side is inefficiently traded. Price often returns to these gaps to restore balance.',
    types: [
      { name: 'Bullish FVG', desc: 'Gap between candle 1 high and candle 3 low during upward move', color: 'emerald' },
      { name: 'Bearish FVG', desc: 'Gap between candle 1 low and candle 3 high during downward move', color: 'red' },
      { name: 'Inversion FVG (IFVG)', desc: 'FVG that fails and flips polarity when respected from opposite side', color: 'orange' },
      { name: 'Breakaway Gap', desc: 'Unfilled FVG that stays open, showing strong momentum', color: 'purple' },
    ],
    keyPoints: [
      'Use the body of the middle candle, aligned between wicks of first and third candles',
      'Stop loss typically placed at wick of first candle forming the gap',
      'Combined with HTF liquidity sweep + MSS = potential reversal signal',
      'Consequent Encroachment (CE) is the 50% midpoint of the FVG',
    ]
  };

  const obContent = {
    title: 'Order Blocks (OB)',
    description: 'Zones where institutional orders were placed, creating significant price moves. The last opposing candle before displacement.',
    types: [
      { name: 'Bullish OB', desc: 'Last bearish candle before a strong rally/displacement', color: 'emerald' },
      { name: 'Bearish OB', desc: 'Last bullish candle before a strong drop/displacement', color: 'red' },
      { name: 'Breaker Block', desc: 'Failed OB that now acts as support/resistance in opposite direction', color: 'orange' },
      { name: 'Mitigation Block', desc: 'Failed price swing that acts as reversal zone', color: 'yellow' },
    ],
    keyPoints: [
      'Represents areas where significant buying/selling pressure occurred',
      'Valid if unmitigated (price has not yet returned)',
      'Mean Threshold (MT) is the 50% midpoint of the OB candle body',
      'Use with FVGs to confirm trade setups',
    ]
  };

  const structureContent = {
    title: 'Market Structure',
    description: 'The framework for understanding price movement and trend direction through swing highs and lows.',
    types: [
      { name: 'Break of Structure (BOS)', desc: 'Trend continuation - price breaks past recent swing high/low', color: 'emerald' },
      { name: 'Change of Character (CHoCH)', desc: 'Internal shift signaling potential reversal before BOS', color: 'orange' },
      { name: 'Market Structure Shift (MSS)', desc: 'Definitive change in direction confirmed by displacement', color: 'blue' },
      { name: 'CISD', desc: 'Candle closes above/below opening of opposing sequence', color: 'purple' },
    ],
    keyPoints: [
      'External Structure: Daily & 4H timeframe for overall order flow',
      'Internal Structure: 15M/30M for entries',
      'Higher High (HH) and Higher Low (HL) = Bullish structure',
      'Lower High (LH) and Lower Low (LL) = Bearish structure',
    ]
  };

  const liquidityContent = {
    title: 'Liquidity Concepts',
    description: 'Understanding where stop-losses and pending orders cluster, creating price magnets.',
    types: [
      { name: 'Buy-Side Liquidity (BSL)', desc: 'Clusters above recent swing highs', color: 'emerald' },
      { name: 'Sell-Side Liquidity (SSL)', desc: 'Clusters below recent swing lows', color: 'red' },
      { name: 'Internal Range Liquidity (IRL)', desc: 'Equal highs/lows within dealing range', color: 'blue' },
      { name: 'External Range Liquidity (ERL)', desc: 'Significant highs/lows beyond dealing range', color: 'purple' },
    ],
    keyPoints: [
      'Liquidity Sweep: Price briefly breaches level to trigger stops before reversing',
      'Inducement: Price move designed to lure retail into wrong positions',
      'Liquidity Void: Area with minimal trading activity, often becomes magnetic',
      'DOL (Draw on Liquidity): The market\'s specific target objective',
    ]
  };

  const renderContent = (content: typeof fvgContent) => (
    <div className="space-y-6">
      <p className="text-white/70">{content.description}</p>
      
      <div className="grid sm:grid-cols-2 gap-4">
        {content.types.map((type, i) => (
          <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/10">
            <Badge className={`mb-2 bg-${type.color}-500/20 text-${type.color}-500 border-${type.color}-500/30`}>
              {type.name}
            </Badge>
            <p className="text-white/60 text-sm">{type.desc}</p>
          </div>
        ))}
      </div>

      <div className="p-4 rounded-xl bg-electric-blue/5 border border-electric-blue/20">
        <h4 className="text-electric-blue font-semibold mb-3">Key Points:</h4>
        <ul className="space-y-2">
          {content.keyPoints.map((point, i) => (
            <li key={i} className="text-white/60 text-sm flex items-start gap-2">
              <span className="text-electric-blue mt-0.5">•</span>
              {point}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  return (
    <section
      id="visual-defs"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a0a] to-black" />
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-[200px]" />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-16">
        {/* Header */}
        <div className="visual-header text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 mb-6">
            <Eye size={16} className="text-purple-500" />
            <span className="text-sm font-medium text-purple-500">Module 3</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-4">
            Visual Definitions
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Deep dive into Fair Value Gaps, Order Blocks, Breakers, and institutional zones 
            that form the foundation of SMC analysis.
          </p>
        </div>

        {/* Content Tabs */}
        <div className="visual-content">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="w-full grid grid-cols-2 lg:grid-cols-4 gap-2 bg-white/5 p-2 rounded-xl mb-8">
              <TabsTrigger 
                value="fvg" 
                className="data-[state=active]:bg-electric-blue data-[state=active]:text-white text-white/60 rounded-lg"
              >
                <Layers className="w-4 h-4 mr-2" />
                FVGs
              </TabsTrigger>
              <TabsTrigger 
                value="ob"
                className="data-[state=active]:bg-electric-blue data-[state=active]:text-white text-white/60 rounded-lg"
              >
                <Zap className="w-4 h-4 mr-2" />
                Order Blocks
              </TabsTrigger>
              <TabsTrigger 
                value="structure"
                className="data-[state=active]:bg-electric-blue data-[state=active]:text-white text-white/60 rounded-lg"
              >
                <GitBranch className="w-4 h-4 mr-2" />
                Structure
              </TabsTrigger>
              <TabsTrigger 
                value="liquidity"
                className="data-[state=active]:bg-electric-blue data-[state=active]:text-white text-white/60 rounded-lg"
              >
                <Activity className="w-4 h-4 mr-2" />
                Liquidity
              </TabsTrigger>
            </TabsList>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <TabsContent value="fvg" className="mt-0">
                <h3 className="font-display font-bold text-white text-2xl mb-4">{fvgContent.title}</h3>
                {renderContent(fvgContent)}
              </TabsContent>
              <TabsContent value="ob" className="mt-0">
                <h3 className="font-display font-bold text-white text-2xl mb-4">{obContent.title}</h3>
                {renderContent(obContent)}
              </TabsContent>
              <TabsContent value="structure" className="mt-0">
                <h3 className="font-display font-bold text-white text-2xl mb-4">{structureContent.title}</h3>
                {renderContent(structureContent)}
              </TabsContent>
              <TabsContent value="liquidity" className="mt-0">
                <h3 className="font-display font-bold text-white text-2xl mb-4">{liquidityContent.title}</h3>
                {renderContent(liquidityContent)}
              </TabsContent>
            </div>
          </Tabs>
        </div>

        {/* Additional Concepts Grid */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { 
              title: 'SMT Divergence', 
              desc: 'Smart Money Technique showing divergence between correlated assets (ES vs NQ)',
              icon: ArrowRightLeft 
            },
            { 
              title: 'Grey Zones', 
              desc: 'Specialized zones representing hidden institutional liquidity',
              icon: Layers 
            },
            { 
              title: 'Displacement', 
              desc: 'Strong impulsive move with large-bodied candles and minimal wicks',
              icon: Zap 
            },
          ].map((concept, i) => (
            <div key={i} className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition-colors">
              <concept.icon className="text-purple-500 mb-3" size={24} />
              <h4 className="font-display font-semibold text-white mb-2">{concept.title}</h4>
              <p className="text-white/50 text-sm">{concept.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Module3VisualDefs;
