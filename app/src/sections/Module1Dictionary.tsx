import { useState, useEffect, useRef, useMemo } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search, BookOpen, ChevronRight, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

gsap.registerPlugin(ScrollTrigger);

// Comprehensive glossary data from the PDF
const glossaryTerms = [
  // A
  { term: 'Accumulation (A)', category: 'Market Structure', definition: 'The first phase of the PO3 where price stays in a sideways range to build liquidity.' },
  { term: 'ADR (Average Daily Range)', category: 'Risk & Range', definition: 'Used to identify the expected price movement for a given day for target setting.' },
  { term: 'Algorithmic Price Delivery', category: 'Advanced Concepts', definition: 'The core belief that price is not random but follows a programmed logic.' },
  { term: 'AMD (Accumulation, Manipulation, Distribution)', category: 'Market Structure', definition: 'The sequence used to map institutional delivery across a daily cycle.' },
  { term: 'AMD Setup', category: 'Entry Models', definition: 'Intraday pattern recognition using the PO3 phases.' },
  { term: 'Asian Session Range', category: 'Time-Based', definition: 'A low-volatility accumulation phase used for range building.' },
  { term: 'ATR (Average True Range)', category: 'Risk & Range', definition: 'A measure of market volatility used for stop-loss and target calibration.' },
  // B
  { term: 'Balanced Price Range (BPR)', category: 'FVGs', definition: 'The intersection or overlap between a bullish and bearish Fair Value Gap.' },
  { term: 'Bearish Daily Bias', category: 'Bias', definition: 'The expectation that price will seek Sell-Side Liquidity (SSL).' },
  { term: 'Bearish FVG', category: 'FVGs', definition: 'An imbalance formed during bearish displacement (Gap between candle 1 low and candle 3 high).' },
  { term: 'Bias Filter', category: 'Bias', definition: 'Using a Daily Profile as a "go/no-go" filter for lower-timeframe trades.' },
  { term: 'BISI (Buyside Imbalance Sellside Inefficiency)', category: 'FVGs', definition: 'A specific type of bullish Fair Value Gap.' },
  { term: 'BOS (Break of Structure)', category: 'Market Structure', definition: 'Trend continuation confirmed by a candle body closing past a previous wick.' },
  { term: 'Break of Structure (BOS)', category: 'Market Structure', definition: 'Price pushing past recent swing highs/lows in the direction of the trend.' },
  { term: 'Breakaway Gap', category: 'FVGs', definition: 'An unfilled FVG that stays open after another FVG in the same swing has been respected.' },
  { term: 'Breaker Block (BB)', category: 'Order Blocks', definition: 'A failed order block that acts as support or resistance in the opposite direction.' },
  { term: 'Breaker Entry', category: 'Entry Models', definition: 'Entry on the retest of a breaker block.' },
  { term: 'BSL (Buy-Side Liquidity)', category: 'Liquidity', definition: 'Clusters of stop-losses and pending buy orders above recent swing highs.' },
  { term: 'Bullish Daily Bias', category: 'Bias', definition: 'The expectation that price will seek Buy-Side Liquidity (BSL).' },
  { term: 'Bullish FVG', category: 'FVGs', definition: 'An imbalance formed during bullish displacement (Gap between candle 1 high and candle 3 low).' },
  { term: 'Buy-Side Liquidity (BSL)', category: 'Liquidity', definition: 'Target for bearish moves or resistance levels.' },
  // C
  { term: 'Candle Range Expansion', category: 'Displacement', definition: 'A sudden increase in candle size compared to the prior average.' },
  { term: 'CE (Consequent Encroachment)', category: 'FVGs', definition: 'The 50% midpoint of a Fair Value Gap or price inefficiency.' },
  { term: 'Change in State of Delivery (CISD)', category: 'Market Structure', definition: 'Shift in price momentum indicated by a candle closing above/below an opposing sequence opening.' },
  { term: 'Change of Character (CHoCH)', category: 'Market Structure', definition: 'Internal shift in momentum within a dealing range, signaling potential reversal before BOS.' },
  { term: 'CHOCH (Change of Character)', category: 'Market Structure', definition: 'An internal shift in momentum signaling potential reversal.' },
  { term: 'CISD (Change in State of Delivery)', category: 'Market Structure', definition: 'Shift in momentum indicated by candle close relative to the opening price of an opposing sequence.' },
  { term: 'CISD Entry', category: 'Entry Models', definition: 'Entry on confirmation of a change in delivery state.' },
  { term: 'Classic Buy Day Template', category: 'Daily Profiles', definition: 'A bullish trending profile where London creates the low and New York expands.' },
  { term: 'Compression', category: 'Displacement', definition: 'Contracting volatility that often precedes a large price expansion.' },
  { term: 'Confluence Hierarchy', category: 'Confluence', definition: 'The ranking of trading signals from highest to lowest probability.' },
  { term: 'Confluence Scoring System', category: 'Confluence', definition: 'Method of assigning points to different signals to determine trade quality.' },
  { term: 'Consequent Encroachment (CE)', category: 'FVGs', definition: 'The 50% midpoint of the FVG imbalance.' },
  { term: 'Consolidation Raid On News Release', category: 'Daily Profiles', definition: 'A daily profile where price raids liquidity during high-impact news.' },
  { term: 'Contingency & Disaster Recovery', category: 'Risk & Range', definition: 'Risk management protocols for unexpected technical failures.' },
  { term: 'CRT (Candle Range Theory)', category: 'Advanced Concepts', definition: 'Framework mapping HTF OHLC data points to LTF AMD phases.' },
  // D
  { term: 'Daily Bias', category: 'Bias', definition: 'Your directional outlook (bullish, bearish, or range-bound) for a trading day.' },
  { term: 'Daily Open', category: 'Time-Based', definition: 'The reference equilibrium for the day; price above is bullish context, below is bearish.' },
  { term: 'Daily Profiles', category: 'Daily Profiles', definition: 'Six session-based trend templates used to filter setups.' },
  { term: 'Daily Range', category: 'Risk & Range', definition: 'The total expected price movement for a given day.' },
  { term: 'Dark Pools', category: 'Advanced Concepts', definition: 'Private exchanges where institutional trades are not immediately visible.' },
  { term: 'Dealing Range (DR)', category: 'Market Structure', definition: 'The active trading zone between the most recent significant swing high and low.' },
  { term: 'Demand', category: 'Order Blocks', definition: 'A bullish order block valid if unmitigated.' },
  { term: 'Discount Zone', category: 'Market Structure', definition: 'The lower 50% of a dealing range ("cheap" prices).' },
  { term: 'Displacement', category: 'Displacement', definition: 'A strong impulsive price move characterized by large-bodied candles and minimal wicks.' },
  { term: 'Distribution (D)', category: 'Market Structure', definition: 'The phase where price moves aggressively toward an actual target.' },
  { term: 'DOL (Draw on Liquidity)', category: 'Liquidity', definition: 'The specific market objective or target (BSL or SSL).' },
  { term: 'Draw on Liquidity (DOL)', category: 'Liquidity', definition: 'The market\'s target objective.' },
  { term: 'Drawdown Management', category: 'Risk & Range', definition: 'Systematic approach to reducing risk when equity drops by a certain percentage.' },
  // E
  { term: 'Ego & Humility', category: 'Psychology', definition: 'Psychological framework for managing the need to be "right."' },
  { term: 'EQ / Equilibrium', category: 'Market Structure', definition: 'The 50% midpoint of a dealing range or candle.' },
  { term: 'Equilibrium (EQ)', category: 'Market Structure', definition: 'Calculate as (Swing High + Swing Low) / 2.' },
  { term: 'Equilibrium Target', category: 'Risk & Range', definition: 'Mean reversion objective used for partial profits.' },
  { term: 'ERL (External Range Liquidity)', category: 'Liquidity', definition: 'Liquidity resting outside the dealing range boundaries.' },
  { term: 'Expansion', category: 'Displacement', definition: 'Acceleration of price away from a range.' },
  { term: 'External Displacement', category: 'Displacement', definition: 'Displacement occurring beyond the boundaries of the current dealing range.' },
  { term: 'External Range Liquidity (ERL)', category: 'Liquidity', definition: 'Previous significant highs/lows beyond current dealing range boundaries.' },
  { term: 'External Structure', category: 'Market Structure', definition: 'Market structure found on Daily and 4H timeframes.' },
  { term: 'External vs. Internal Structure', category: 'Market Structure', definition: 'Differentiating between major swing points (HTF) and sub-structure (LTF).' },
  // F
  { term: 'Failed FVG', category: 'FVGs', definition: 'A Fair Value Gap that does not hold as support or resistance.' },
  { term: 'Fair Value Gap (FVG)', category: 'FVGs', definition: 'A three-candle price imbalance where one side is inefficiently traded.' },
  { term: 'Fear & Confidence', category: 'Psychology', definition: 'Addressing execution anxiety and building confidence through backtesting.' },
  { term: 'Fibonacci Retracement', category: 'Entry Models', definition: 'Technical tool used to find percentage-based entry areas (50%, 61.8%, 70.5%, 79%).' },
  { term: 'Full Mitigation', category: 'FVGs', definition: 'Price fully trades through an FVG.' },
  { term: 'FVG Entry', category: 'Entry Models', definition: 'Entry on a retracement to a fair value gap.' },
  // G
  { term: 'Greed & Risk Management', category: 'Psychology', definition: 'Tension between wanting high returns and maintaining discipline.' },
  { term: 'Grey Zones / Grey Pools', category: 'Advanced Concepts', definition: 'Specialized zones representing hidden institutional liquidity.' },
  // H
  { term: 'Handling the Markets', category: 'Psychology', definition: 'Mental resilience during drawdowns or winning streaks.' },
  { term: 'HH (Higher High)', category: 'Market Structure', definition: 'A peak exceeding the previous high in an uptrend.' },
  { term: 'High-Impact News (Red Folder)', category: 'News', definition: 'Major scheduled economic events like FOMC, CPI, or NFP.' },
  { term: 'Higher High (HH)', category: 'Market Structure', definition: 'Bullish structure confirmation.' },
  { term: 'Higher Low (HL)', category: 'Market Structure', definition: 'Current low is higher than previous swing low.' },
  { term: 'HL (Higher Low)', category: 'Market Structure', definition: 'A trough exceeding the previous low in an uptrend.' },
  { term: 'HTF (Higher Timeframe)', category: 'Time-Based', definition: 'Macro timeframes used to establish bias.' },
  // I
  { term: 'IB (Internal Break of Structure)', category: 'Market Structure', definition: 'A break within the range that confirms trend continuation.' },
  { term: 'ICT London Swing To Seek & Destroy', category: 'Daily Profiles', definition: 'A specialized advanced daily profile.' },
  { term: 'ICT Unicorn', category: 'Entry Models', definition: 'Confluence of an FVG and a Breaker Block.' },
  { term: 'IFVG (Inversion Fair Value Gap)', category: 'FVGs', definition: 'An FVG that fails and flips polarity.' },
  { term: 'IFVG + BOS Entry Model', category: 'Entry Models', definition: 'Entry combining respect of an IFVG with a confirmed BOS.' },
  { term: 'Inducement', category: 'Liquidity', definition: 'Price move designed to lure retail traders into wrong positions.' },
  { term: 'Institutional Order Flow', category: 'Advanced Concepts', definition: 'The movement of price directed by institutional participation.' },
  { term: 'Intermarket Analysis', category: 'Advanced Concepts', definition: 'Comparing correlated assets (ES vs. NQ) for confirmation.' },
  { term: 'Internal Displacement', category: 'Displacement', definition: 'Displacement occurring within the dealing range.' },
  { term: 'Internal Range Liquidity (IRL)', category: 'Liquidity', definition: 'Liquidity resting inside the dealing range (equal highs/lows).' },
  { term: 'Internal Structure', category: 'Market Structure', definition: 'Market structure found on lower timeframes used for execution.' },
  { term: 'Inversion Fair Value Gap (IFVG)', category: 'FVGs', definition: 'FVG that fails and is respected from the opposite side.' },
  { term: 'IPH (Internal Protected High)', category: 'Market Structure', definition: 'The highest point prior to an internal BOS.' },
  { term: 'IPL (Internal Protected Low)', category: 'Market Structure', definition: 'The lowest point prior to an internal BOS.' },
  { term: 'IRL (Internal Range Liquidity)', category: 'Liquidity', definition: 'Intraday targets found between current swing high and low.' },
  // J
  { term: 'Judas Swing', category: 'Time-Based', definition: 'A false move or fakeout during the London session that raids liquidity.' },
  // K
  { term: 'Kill Zones', category: 'Time-Based', definition: 'High-probability trading windows (London Open, New York Open, London Close).' },
  // L
  { term: 'LH (Lower High)', category: 'Market Structure', definition: 'A peak failing to exceed the previous high in a downtrend.' },
  { term: 'LIquidity Engineering', category: 'Advanced Concepts', definition: 'The intentional creation of inducement or retail traps.' },
  { term: 'Liquidity Grab', category: 'Liquidity', definition: 'Aggressive move to collect orders at a specific price level.' },
  { term: 'Liquidity Sweep', category: 'Liquidity', definition: 'Price briefly breaching a liquidity level to trigger stops before reversing.' },
  { term: 'Liquidity Void', category: 'Liquidity', definition: 'Area with minimal trading activity; often becomes magnetic.' },
  { term: 'Live Account Scaling', category: 'Risk & Range', definition: 'Transitioning from "virtual" prop firm funds to managing actual liquidity.' },
  { term: 'Live Account Scaling Pipeline', category: 'Risk & Range', definition: 'Structured approach to increasing position sizes on live capital.' },
  { term: 'LL (Lower Low)', category: 'Market Structure', definition: 'A trough falling below the previous low in a downtrend.' },
  { term: 'London Close Killzone', category: 'Time-Based', definition: 'Window (16:00 – 17:00 GMT) involving profit-taking or reversals.' },
  { term: 'London Manipulation', category: 'Time-Based', definition: 'Liquidity sweep of the Asian range during the London session.' },
  { term: 'London Open Killzone', category: 'Time-Based', definition: 'Window (08:00 – 10:00 GMT) where institutional grabs occur.' },
  { term: 'London Swing To NYO/LC Reversal', category: 'Daily Profiles', definition: 'Profile where London momentum reverses during NY.' },
  { term: 'London Swing To Z Day', category: 'Daily Profiles', definition: 'A specific daily trend profile.' },
  { term: 'Lower High (LH)', category: 'Market Structure', definition: 'Peak failing to exceed previous high in downtrend.' },
  { term: 'Lower Low (LL)', category: 'Market Structure', definition: 'Trough falling below previous low in downtrend.' },
  { term: 'LTF (Lower Timeframe)', category: 'Time-Based', definition: 'Execution timeframes used for refined entries.' },
  // M
  { term: 'Manipulation (M)', category: 'Market Structure', definition: 'Phase of PO3 where price raids liquidity opposite to the intended direction.' },
  { term: 'Market Structure Shift (MSS)', category: 'Market Structure', definition: 'Definitive change in direction confirmed by displacement.' },
  { term: 'Mean Threshold (MT)', category: 'Order Blocks', definition: 'Specifically defined as the 50% midpoint of an Order Block\'s candle body.' },
  { term: 'Mean Threshold of the Body', category: 'Order Blocks', definition: 'Refinement targeting the 50% level of a candle\'s real body.' },
  { term: 'Mitigation Block', category: 'Order Blocks', definition: 'Failed price swing that acts as a reversal zone after the market breaks the opposite swing.' },
  { term: 'Model Completeness', category: 'Confluence', definition: 'When all conditions (bias, liquidity, signal) are met before entry.' },
  { term: 'Momentum Shift', category: 'Displacement', definition: 'Change in directional pressure indicated by strong closes against the flow.' },
  { term: 'MT (Mean Threshold)', category: 'Order Blocks', definition: 'The 50% midpoint of an order block or specific candle body.' },
  { term: 'Multi-Timeframe Confluence', category: 'Confluence', definition: 'Alignment of signals across multiple timeframes.' },
  // N
  { term: 'Narrative Alignment', category: 'Advanced Concepts', definition: 'Matching higher timeframe bias with lower timeframe execution.' },
  { term: 'New York Distribution', category: 'Time-Based', definition: 'The expansion phase and true directional move of the day.' },
  { term: 'News Management Rules', category: 'News', definition: 'Protocols for trading around high-impact economic releases.' },
  // O
  { term: 'OB (Order Block)', category: 'Order Blocks', definition: 'Zone where institutional orders were placed, last opposing candle before displacement.' },
  { term: 'OB + FVG Entry Model', category: 'Entry Models', definition: 'Confluence model using an OB and FVG together.' },
  { term: 'OB Entry', category: 'Entry Models', definition: 'Entry on a retest of an order block.' },
  { term: 'OHLC (Open, High, Low, Close)', category: 'Advanced Concepts', definition: 'Data points used in Candle Range Theory to map AMD phases.' },
  { term: 'OHLC Mapping', category: 'Advanced Concepts', definition: 'Mapping candle data points to PO3 phases.' },
  { term: 'Optimal Trade Entry (OTE)', category: 'Entry Models', definition: 'Fibonacci-based entry zone (62%–79%).' },
  { term: 'Optimal Trading Windows', category: 'Time-Based', definition: 'Specific hours (Macros and Killzones) where the algorithm is active.' },
  { term: 'Order Block (OB)', category: 'Order Blocks', definition: 'Last opposing candle before a strong displacement move.' },
  { term: 'OTE Entry', category: 'Entry Models', definition: 'Entry at the optimal Fibonacci retracement level.' },
  // P
  { term: 'Partial Fill', category: 'FVGs', definition: 'Price taps part of an FVG and reacts.' },
  { term: 'PD Array (Premium/Discount Array)', category: 'Advanced Concepts', definition: 'Specific institutional zones used as entry or exit filters.' },
  { term: 'Power of Three (PO3)', category: 'Market Structure', definition: 'The daily cycle of Accumulation, Manipulation, and Distribution.' },
  { term: 'Premium Zone', category: 'Market Structure', definition: 'Upper 50% of a dealing range ("expensive" prices).' },
  { term: 'Price Delivery', category: 'Advanced Concepts', definition: 'The smooth or erratic way price moves between liquidity points.' },
  { term: 'Prop Firm Scaling', category: 'Risk & Range', definition: 'Capital management strategy for growing funded accounts.' },
  { term: 'Propulsion Block', category: 'Order Blocks', definition: 'Order block that drives strong movement with minimal retracement.' },
  { term: 'Psychological Risk Management', category: 'Psychology', definition: 'Managing the emotional impact of financial risk.' },
  // R
  { term: 'Range Contraction Day', category: 'Daily Profiles', definition: 'Low-volatility session where traders should "stand aside."' },
  { term: 'Range Expansion Day', category: 'Daily Profiles', definition: 'Day exceeding normal volatility; expect continuation.' },
  { term: 'Range To NYO/LC Rally', category: 'Daily Profiles', definition: 'Profile where a breakout occurs late in the day.' },
  { term: 'Reclaimed Order Block', category: 'Order Blocks', definition: 'Breaker or mitigation block that reverts to its original OB function.' },
  { term: 'Rejection Block', category: 'Order Blocks', definition: 'Zone where price attempted to move but was strongly rejected (long wicks).' },
  { term: 'Retracement / Reaccumulation', category: 'Market Structure', definition: 'Phases following distribution.' },
  { term: 'Risk-to-Reward (R:R)', category: 'Risk & Range', definition: 'Ratio of potential gain to loss (Minimum 1:2).' },
  // S
  { term: 'Sell-Side Liquidity (SSL)', category: 'Liquidity', definition: 'Clusters of stop-losses and pending sell orders below recent swing lows.' },
  { term: 'Session High/Low', category: 'Time-Based', definition: 'Intraday liquidity reference points.' },
  { term: 'SIBI (Sellside Imbalance Buyside Inefficiency)', category: 'FVGs', definition: 'A specific type of bearish Fair Value Gap.' },
  { term: 'Silver Bullet Strategy', category: 'Entry Models', definition: 'Time-based model repeating in specific windows (e.g., 10 AM – 11 AM EST).' },
  { term: 'SMC (Smart Money Concepts)', category: 'Advanced Concepts', definition: 'Framework describing institutional behavior.' },
  { term: 'SMT Divergence (Smart Money Technique)', category: 'Advanced Concepts', definition: 'Divergence between correlated assets.' },
  { term: 'SMT Divergence Execution', category: 'Entry Models', definition: 'Step-by-step process of using intermarket divergence for entry.' },
  { term: 'Stop Hunt', category: 'Liquidity', definition: 'Deliberate price move to trigger retail stop-losses.' },
  { term: 'Stop-Loss Placement', category: 'Risk & Range', definition: 'Defined risk point beyond swing points or liquidity.' },
  { term: 'Strong Close', category: 'Displacement', definition: 'Candle closing near its high or low (top/bottom 25%).' },
  { term: 'Supply', category: 'Order Blocks', definition: 'A bearish order block valid if unmitigated.' },
  { term: 'Supply & Demand Strategy (Advanced)', category: 'Entry Models', definition: 'Modified SMC approach integrating traditional S&D with timing.' },
  { term: 'Swing High', category: 'Market Structure', definition: 'High point with lower highs on either side.' },
  { term: 'Swing Low', category: 'Market Structure', definition: 'Low point with higher lows on either side.' },
  // T
  { term: 'The Three Chains', category: 'Psychology', definition: 'Framework to identify and break mental barriers to execution.' },
  { term: 'Time-Based High/Low', category: 'Time-Based', definition: 'Expected turning points at session transitions.' },
  { term: 'Timeframe Alignment', category: 'Advanced Concepts', definition: 'Top-down approach establishing bias on HTF and entering on LTF.' },
  { term: 'Top-Down Analysis', category: 'Bias', definition: 'Framework starting from macro timeframes down to 1M.' },
  { term: 'TOPKE (Turtle OTE PM Killzone Entry)', category: 'Entry Models', definition: 'Specific entry model for the New York PM session.' },
  { term: 'Turtle OTE AM Killzone Entry', category: 'Entry Models', definition: 'Specialized OTE model for the New York AM session.' },
  { term: 'Turtle Soup', category: 'Entry Models', definition: 'Intraday reversal strategy exploiting false breakouts.' },
  // U
  { term: 'Unicorn Setup', category: 'Entry Models', definition: 'High-probability model where a Breaker Block and FVG overlap.' },
  { term: 'Universal Risk Management Checklist', category: 'Risk & Range', definition: 'Final set of filters before executing a trade.' },
  { term: 'Unmitigated FVG', category: 'FVGs', definition: 'Fair Value Gap not yet revisited by price.' },
  { term: 'Unmitigated Order Block', category: 'Order Blocks', definition: 'Order block that price has not yet returned to.' },
  // V
  { term: 'Vacuum Block', category: 'Order Blocks', definition: 'Area where price moves rapidly due to a lack of opposing orders.' },
  // W
  { term: 'Weak Close', category: 'Displacement', definition: 'Candle closing mid-range, showing lack of commitment.' },
  { term: 'Weekly Open', category: 'Time-Based', definition: 'Higher timeframe equilibrium for framing weekly bias.' },
  { term: 'Weekly Range', category: 'Risk & Range', definition: 'Total volatility and movement expected for the week.' },
];

const categories = ['All', 'Market Structure', 'Liquidity', 'FVGs', 'Order Blocks', 'Entry Models', 'Bias', 'Daily Profiles', 'Displacement', 'Time-Based', 'Risk & Range', 'Psychology', 'News', 'Confluence', 'Advanced Concepts'];

const Module1Dictionary = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTerm, setSelectedTerm] = useState<typeof glossaryTerms[0] | null>(null);

  const filteredTerms = useMemo(() => {
    return glossaryTerms.filter((term) => {
      const matchesSearch = term.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           term.definition.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || term.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.dict-header',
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
        '.dict-card',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.03,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.dict-grid',
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [filteredTerms]);

  return (
    <section
      id="dictionary"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a0a0a] to-black" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-electric-blue/5 rounded-full blur-[200px]" />

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 xl:px-16">
        {/* Header */}
        <div className="dict-header text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-electric-blue/10 border border-electric-blue/30 mb-6">
            <BookOpen size={16} className="text-electric-blue" />
            <span className="text-sm font-medium text-electric-blue">Module 1</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-4">
            The Dictionary
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Master the essential vocabulary of institutional trading. 
            Over 100+ terms covering every aspect of Smart Money Concepts.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          {/* Search */}
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
            <Input
              type="text"
              placeholder="Search terms..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white/5 border-white/10 text-white placeholder:text-white/40 rounded-xl focus:border-electric-blue focus:ring-electric-blue/20"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
              >
                <X size={18} />
              </button>
            )}
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-electric-blue text-white'
                    : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="text-center mb-6">
          <span className="text-white/40 text-sm">
            Showing {filteredTerms.length} of {glossaryTerms.length} terms
          </span>
        </div>

        {/* Terms Grid */}
        <div className="dict-grid grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredTerms.map((item, i) => (
            <button
              key={i}
              onClick={() => setSelectedTerm(item)}
              className="dict-card text-left p-4 rounded-xl bg-white/5 border border-white/10 hover:border-electric-blue/50 hover:bg-electric-blue/5 transition-all group"
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-display font-semibold text-white text-sm group-hover:text-electric-blue transition-colors line-clamp-1">
                  {item.term}
                </h3>
                <ChevronRight size={16} className="text-white/30 group-hover:text-electric-blue flex-shrink-0" />
              </div>
              <Badge variant="secondary" className="text-xs bg-white/10 text-white/60 mb-2">
                {item.category}
              </Badge>
              <p className="text-white/50 text-xs line-clamp-2">{item.definition}</p>
            </button>
          ))}
        </div>

        {/* Empty State */}
        {filteredTerms.length === 0 && (
          <div className="text-center py-12">
            <p className="text-white/40">No terms found matching your search.</p>
          </div>
        )}
      </div>

      {/* Term Detail Modal */}
      {selectedTerm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedTerm(null)}
        >
          <div
            className="max-w-lg w-full p-6 rounded-2xl bg-[#111] border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-display font-bold text-white text-xl mb-2">
                  {selectedTerm.term}
                </h3>
                <Badge className="bg-electric-blue/20 text-electric-blue border-electric-blue/30">
                  {selectedTerm.category}
                </Badge>
              </div>
              <button
                onClick={() => setSelectedTerm(null)}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            <p className="text-white/70 leading-relaxed">{selectedTerm.definition}</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Module1Dictionary;
