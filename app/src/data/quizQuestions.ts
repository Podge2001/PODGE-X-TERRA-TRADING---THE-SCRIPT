// ICT Trading Manual - Adaptive Quiz Question Database
// Organized by module and difficulty level

export type Difficulty = 'beginner' | 'intermediate' | 'advanced' | 'institutional';
export type QuestionType = 'multiple_choice' | 'true_false' | 'scenario' | 'identification';

export interface QuizQuestion {
  id: string;
  module: number;
  moduleName: string;
  difficulty: Difficulty;
  type: QuestionType;
  question: string;
  options?: string[];
  correctAnswer: string | number;
  explanation: string;
  conceptTested: string;
  relatedTerms: string[];
  blindSpotIndicator?: string;
}

export interface QuizResult {
  totalQuestions: number;
  correctAnswers: number;
  percentage: number;
  moduleScores: Record<number, { correct: number; total: number; percentage: number }>;
  difficultyBreakdown: Record<Difficulty, { correct: number; total: number }>;
  weakAreas: string[];
  strongAreas: string[];
  recommendations: string[];
  institutionalReadiness: number;
}

// ============================================================================
// MODULE 1: THE DICTIONARY - Core Concepts (50 Questions)
// ============================================================================

const module1Questions: QuizQuestion[] = [
  // BEGINNER - Foundation Terms
  {
    id: 'm1_b_001',
    module: 1,
    moduleName: 'The Dictionary',
    difficulty: 'beginner',
    type: 'multiple_choice',
    question: 'What does FVG stand for in Smart Money Concepts?',
    options: ['Fair Value Gap', 'Fast Volume Growth', 'Forward Value Gradient', 'Fibonacci Validation Grid'],
    correctAnswer: 0,
    explanation: 'FVG stands for Fair Value Gap - a three-candle price imbalance where one side is inefficiently traded. This is one of the most important concepts in ICT trading.',
    conceptTested: 'Fair Value Gap Definition',
    relatedTerms: ['FVG', 'Imbalance', 'Inefficiency'],
    blindSpotIndicator: 'Not knowing basic terminology indicates foundation gaps'
  },
  {
    id: 'm1_b_002',
    module: 1,
    moduleName: 'The Dictionary',
    difficulty: 'beginner',
    type: 'multiple_choice',
    question: 'What is the primary purpose of Buy-Side Liquidity (BSL)?',
    options: ['Support level for longs', 'Target for bearish moves', 'Entry point for buyers', 'Stop loss placement'],
    correctAnswer: 1,
    explanation: 'BSL (Buy-Side Liquidity) consists of clusters of stop-losses and pending buy orders above recent swing highs. It serves as a TARGET for bearish moves, not an entry point.',
    conceptTested: 'Liquidity Concepts',
    relatedTerms: ['BSL', 'SSL', 'Liquidity', 'Swing High'],
    blindSpotIndicator: 'Confusing BSL as entry rather than target'
  },
  {
    id: 'm1_b_003',
    module: 1,
    moduleName: 'The Dictionary',
    difficulty: 'beginner',
    type: 'multiple_choice',
    question: 'What does BOS indicate in market structure?',
    options: ['Bearish Order Signal', 'Break of Structure', 'Balance of Supply', 'Buy Order Setup'],
    correctAnswer: 1,
    explanation: 'BOS (Break of Structure) indicates trend continuation confirmed by a candle body closing past a previous swing high or low in the direction of the trend.',
    conceptTested: 'Market Structure',
    relatedTerms: ['BOS', 'CHoCH', 'Trend Continuation', 'Swing Points'],
    blindSpotIndicator: 'Confusing BOS with CHoCH'
  },
  {
    id: 'm1_b_004',
    module: 1,
    moduleName: 'The Dictionary',
    difficulty: 'beginner',
    type: 'true_false',
    question: 'A Change of Character (CHoCH) indicates trend continuation.',
    correctAnswer: 1, // False
    explanation: 'FALSE - CHoCH (Change of Character) indicates a potential REVERSAL, not continuation. It is an internal shift in momentum signaling a possible trend change before a BOS confirms it.',
    conceptTested: 'CHoCH vs BOS',
    relatedTerms: ['CHoCH', 'BOS', 'Reversal', 'Market Structure'],
    blindSpotIndicator: 'Fundamental misunderstanding of structure shifts'
  },
  {
    id: 'm1_b_005',
    module: 1,
    moduleName: 'The Dictionary',
    difficulty: 'beginner',
    type: 'multiple_choice',
    question: 'What is an Order Block (OB)?',
    options: ['A pending order waiting to be filled', 'The last opposing candle before strong displacement', 'A block of orders at a specific price', 'A type of stop loss placement'],
    correctAnswer: 1,
    explanation: 'An Order Block is the last opposing candle before a strong displacement move. It represents where institutional orders were placed and often acts as support/resistance.',
    conceptTested: 'Order Block Definition',
    relatedTerms: ['OB', 'Displacement', 'Institutional Order Flow'],
    blindSpotIndicator: 'Thinking OB is about pending orders rather than historical price action'
  },
  {
    id: 'm1_b_006',
    module: 1,
    moduleName: 'The Dictionary',
    difficulty: 'beginner',
    type: 'multiple_choice',
    question: 'What does the Power of Three (PO3) consist of?',
    options: ['Price, Volume, Time', 'Accumulation, Manipulation, Distribution', 'Entry, Stop, Target', 'Support, Resistance, Breakout'],
    correctAnswer: 1,
    explanation: 'The Power of Three (PO3) consists of Accumulation (building positions), Manipulation (harvesting liquidity), and Distribution (the true move). This is the daily institutional cycle.',
    conceptTested: 'Power of Three',
    relatedTerms: ['PO3', 'AMD', 'Accumulation', 'Manipulation', 'Distribution'],
    blindSpotIndicator: 'Not understanding the institutional delivery cycle'
  },
  {
    id: 'm1_b_007',
    module: 1,
    moduleName: 'The Dictionary',
    difficulty: 'beginner',
    type: 'multiple_choice',
    question: 'What is the Consequent Encroachment (CE) of an FVG?',
    options: ['The top of the gap', 'The bottom of the gap', 'The 50% midpoint of the gap', 'The full range of the gap'],
    correctAnswer: 2,
    explanation: 'Consequent Encroachment (CE) is the 50% midpoint of a Fair Value Gap. Price often reacts at this level, making it an optimal entry point.',
    conceptTested: 'Consequent Encroachment',
    relatedTerms: ['CE', 'FVG', '50% Level', 'Entry Precision'],
    blindSpotIndicator: 'Not understanding optimal entry within FVGs'
  },
  {
    id: 'm1_b_008',
    module: 1,
    moduleName: 'The Dictionary',
    difficulty: 'beginner',
    type: 'multiple_choice',
    question: 'What is a Breaker Block?',
    options: ['A block that breaks support', 'A failed order block that acts as support/resistance in opposite direction', 'A block of breaking orders', 'A type of FVG'],
    correctAnswer: 1,
    explanation: 'A Breaker Block is a failed order block that now acts as support or resistance in the opposite direction. It forms when price breaks through an OB and returns.',
    conceptTested: 'Breaker Block',
    relatedTerms: ['Breaker', 'Failed OB', 'Reversal Zone'],
    blindSpotIndicator: 'Not recognizing failed OB dynamics'
  },
  {
    id: 'm1_b_009',
    module: 1,
    moduleName: 'The Dictionary',
    difficulty: 'beginner',
    type: 'true_false',
    question: 'The Premium Zone is the lower 50% of a dealing range where prices are considered "cheap".',
    correctAnswer: 1, // False
    explanation: 'FALSE - The Premium Zone is the UPPER 50% of a dealing range where prices are considered "expensive" (where smart money distributes). The Discount Zone is the lower 50% (where smart money accumulates).',
    conceptTested: 'Premium vs Discount',
    relatedTerms: ['Premium Zone', 'Discount Zone', 'Dealing Range', 'PD Arrays'],
    blindSpotIndicator: 'Critical confusion about institutional buying/selling zones'
  },
  {
    id: 'm1_b_010',
    module: 1,
    moduleName: 'The Dictionary',
    difficulty: 'beginner',
    type: 'multiple_choice',
    question: 'What is Displacement in price action?',
    options: ['A slow gradual move', 'A strong impulsive price move with large-bodied candles', 'A sideways consolidation', 'A gap between sessions'],
    correctAnswer: 1,
    explanation: 'Displacement is a strong impulsive price move characterized by large-bodied candles and minimal wicks. It indicates institutional participation and often creates FVGs.',
    conceptTested: 'Displacement',
    relatedTerms: ['Displacement', 'Momentum', 'Institutional Activity'],
    blindSpotIndicator: 'Not recognizing high-conviction moves'
  },

  // INTERMEDIATE - Application
  {
    id: 'm1_i_001',
    module: 1,
    moduleName: 'The Dictionary',
    difficulty: 'intermediate',
    type: 'scenario',
    question: 'Price has just swept above a recent swing high, triggered stops, and immediately reversed with a large bearish candle closing below the swing high. What has likely occurred?',
    options: ['Bullish BOS', 'Bearish CHoCH', 'Liquidity Sweep', 'Trend Continuation'],
    correctAnswer: 2,
    explanation: 'This is a classic Liquidity Sweep - price briefly breached the liquidity level (swing high) to trigger stops and collect orders, then reversed. This is manipulation phase behavior.',
    conceptTested: 'Liquidity Sweep Recognition',
    relatedTerms: ['Liquidity Sweep', 'Manipulation', 'Stop Hunt', 'BSL'],
    blindSpotIndicator: 'Falling for fake breakouts'
  },
  {
    id: 'm1_i_002',
    module: 1,
    moduleName: 'The Dictionary',
    difficulty: 'intermediate',
    type: 'multiple_choice',
    question: 'In a bullish FVG, which price levels create the gap?',
    options: ['Candle 1 low and Candle 3 high', 'Candle 1 high and Candle 3 low', 'Candle 2 open and Candle 2 close', 'Candle 1 close and Candle 3 open'],
    correctAnswer: 1,
    explanation: 'In a bullish FVG, the gap is between Candle 1 HIGH and Candle 3 LOW. This creates an imbalance where the upside was inefficiently traded during bullish displacement.',
    conceptTested: 'FVG Formation Mechanics',
    relatedTerms: ['Bullish FVG', 'BISI', 'Imbalance', 'Three-Candle Pattern'],
    blindSpotIndicator: 'Incorrectly marking FVGs leads to wrong entries'
  },
  {
    id: 'm1_i_003',
    module: 1,
    moduleName: 'The Dictionary',
    difficulty: 'intermediate',
    type: 'multiple_choice',
    question: 'What is the difference between External and Internal Structure?',
    options: ['External is daily, Internal is hourly', 'External is major swing points (HTF), Internal is sub-structure (LTF)', 'External is support/resistance, Internal is trend lines', 'There is no difference'],
    correctAnswer: 1,
    explanation: 'External Structure is found on Daily/4H timeframes (major swing points for bias), while Internal Structure is on 15M/30M (sub-structure for entries).',
    conceptTested: 'External vs Internal Structure',
    relatedTerms: ['External Structure', 'Internal Structure', 'HTF', 'LTF'],
    blindSpotIndicator: 'Using wrong timeframe structure for decisions'
  },
  {
    id: 'm1_i_004',
    module: 1,
    moduleName: 'The Dictionary',
    difficulty: 'intermediate',
    type: 'scenario',
    question: 'You identify a bullish Order Block. Price returns to it, trades through it completely, and continues lower. What is this Order Block now called?',
    options: ['Still an Order Block', 'A Breaker Block', 'A Mitigation Block', 'An Inversion FVG'],
    correctAnswer: 1,
    explanation: 'When price breaks through an Order Block and returns, that broken OB becomes a Breaker Block - it now acts as resistance in the opposite direction.',
    conceptTested: 'Order Block to Breaker Transformation',
    relatedTerms: ['Breaker Block', 'Failed OB', 'Mitigation'],
    blindSpotIndicator: 'Holding onto invalidated zones'
  },
  {
    id: 'm1_i_005',
    module: 1,
    moduleName: 'The Dictionary',
    difficulty: 'intermediate',
    type: 'multiple_choice',
    question: 'What does CISD stand for and indicate?',
    options: ['Change in Structure Direction', 'Change in State of Delivery', 'Consolidation Indicating Strong Demand', 'Candle Intersection Supply Demand'],
    correctAnswer: 1,
    explanation: 'CISD (Change in State of Delivery) indicates a shift in price momentum when a candle closes above/below the opening price of an opposing sequence. It signals early momentum shifts.',
    conceptTested: 'CISD Recognition',
    relatedTerms: ['CISD', 'Momentum Shift', 'State of Delivery'],
    blindSpotIndicator: 'Missing early reversal signals'
  },

  // ADVANCED - Integration
  {
    id: 'm1_a_001',
    module: 1,
    moduleName: 'The Dictionary',
    difficulty: 'advanced',
    type: 'scenario',
    question: 'Price forms a bullish FVG during London session. During NY, price trades through the FVG, respects it from below, and continues higher. What type of FVG is this now?',
    options: ['Failed FVG', 'Inversion FVG (IFVG)', 'Breakaway Gap', 'Standard FVG'],
    correctAnswer: 1,
    explanation: 'This is an Inversion FVG (IFVG). When price trades through an FVG and respects it from the opposite side, the FVG "flips" polarity and acts as support/resistance in the new direction.',
    conceptTested: 'Inversion FVG Dynamics',
    relatedTerms: ['IFVG', 'FVG Flip', 'Polarity Change'],
    blindSpotIndicator: 'Not adapting to changing FVG behavior'
  },
  {
    id: 'm1_a_002',
    module: 1,
    moduleName: 'The Dictionary',
    difficulty: 'advanced',
    type: 'multiple_choice',
    question: 'A Balanced Price Range (BPR) occurs when:',
    options: ['Price is balanced between support and resistance', 'A bullish and bearish FVG overlap/intersect', 'The market is in equilibrium', 'Buyers and sellers are equal'],
    correctAnswer: 1,
    explanation: 'A Balanced Price Range (BPR) is the intersection or overlap between a bullish and bearish FVG. This creates a strong reaction zone where price often reverses.',
    conceptTested: 'Balanced Price Range',
    relatedTerms: ['BPR', 'FVG Overlap', 'Confluence Zone'],
    blindSpotIndicator: 'Missing high-probability BPR setups'
  },
  {
    id: 'm1_a_003',
    module: 1,
    moduleName: 'The Dictionary',
    difficulty: 'advanced',
    type: 'scenario',
    question: 'On the 4H timeframe, you see a large displacement candle. On the 15M, you see accumulation, then a sweep below the 4H low, followed by strong bullish displacement. What concept is being demonstrated?',
    options: ['Random price action', 'Candle Range Theory (CRT)', 'Standard breakout', 'News-driven move'],
    correctAnswer: 1,
    explanation: 'This is Candle Range Theory (CRT) - mapping HTF OHLC data points to LTF AMD phases. The 4H candle body represents accumulation/manipulation/distribution visible on lower timeframes.',
    conceptTested: 'Candle Range Theory Application',
    relatedTerms: ['CRT', 'OHLC Mapping', 'AMD', 'Timeframe Alignment'],
    blindSpotIndicator: 'Not seeing HTF-LTF relationships'
  },

  // INSTITUTIONAL - Mastery
  {
    id: 'm1_inst_001',
    module: 1,
    moduleName: 'The Dictionary',
    difficulty: 'institutional',
    type: 'scenario',
    question: 'You observe: ES makes a higher high while NQ makes a lower high at a key HTF resistance level. DXY is strengthening. What is this signaling and how do you trade it?',
    options: ['Bullish continuation - buy ES', 'Bearish SMT divergence - look for shorts on both', 'No trade - conflicting signals', 'Buy NQ - it will catch up'],
    correctAnswer: 1,
    explanation: 'This is Bearish SMT Divergence - the weaker correlated pair (NQ) failing to make HH while ES does, at HTF resistance with DXY strength = high-probability short setup on both indices.',
    conceptTested: 'SMT Divergence + Intermarket Analysis',
    relatedTerms: ['SMT Divergence', 'Intermarket Analysis', 'Correlation', 'DXY'],
    blindSpotIndicator: 'Trading single instruments without correlation context'
  },
  {
    id: 'm1_inst_002',
    module: 1,
    moduleName: 'The Dictionary',
    difficulty: 'institutional',
    type: 'multiple_choice',
    question: 'In the "London Swing to Seek & Destroy" daily profile, what is the market actually doing?',
    options: ['Trending strongly', 'Accumulating for a big move', 'Engineering liquidity on both sides to stop out directional traders', 'Preparing for news release'],
    correctAnswer: 2,
    explanation: 'Seek & Destroy is engineered liquidity harvesting - price swings aggressively both ways, raids Asian range highs AND lows, creating fake signals designed to stop out directional traders.',
    conceptTested: 'Advanced Daily Profile Recognition',
    relatedTerms: ['Seek & Destroy', 'Liquidity Engineering', 'Daily Profile', 'Institutional Trap'],
    blindSpotIndicator: 'Continuing to trade in engineered chop'
  },
  {
    id: 'm1_inst_003',
    module: 1,
    moduleName: 'The Dictionary',
    difficulty: 'institutional',
    type: 'scenario',
    question: 'You see price approaching an unmitigated bullish OB in the Discount zone, with BSL above as DOL, during NY AM killzone, with ES/NQ aligned. What is missing for A+ setup?',
    options: ['Higher timeframe bias', 'Liquidity sweep/inducement', 'Risk calculation', 'All are present'],
    correctAnswer: 1,
    explanation: 'The missing piece is likely the liquidity sweep/inducement. Even with perfect location and time, institutional entries typically require a sweep of nearby liquidity (equal lows, internal SSL) to fuel the move.',
    conceptTested: 'Setup Completeness Analysis',
    relatedTerms: ['Model Completeness', 'Inducement', 'Liquidity Sweep', 'A+ Setup'],
    blindSpotIndicator: 'Entering without all confluence factors'
  },
];

// ============================================================================
// MODULE 2: BIAS FORMATION (40 Questions)
// ============================================================================

const module2Questions: QuizQuestion[] = [
  // BEGINNER
  {
    id: 'm2_b_001',
    module: 2,
    moduleName: 'Bias Formation',
    difficulty: 'beginner',
    type: 'multiple_choice',
    question: 'What is Daily Bias?',
    options: ['Your broker\'s recommendation', 'Your directional outlook for the trading day', 'The market\'s closing price', 'A technical indicator'],
    correctAnswer: 1,
    explanation: 'Daily Bias is YOUR directional outlook (bullish, bearish, or range-bound) for the trading day, derived from higher timeframe analysis.',
    conceptTested: 'Daily Bias Definition',
    relatedTerms: ['Daily Bias', 'Directional Outlook', 'HTF Analysis'],
    blindSpotIndicator: 'Trading without defined bias'
  },
  {
    id: 'm2_b_002',
    module: 2,
    moduleName: 'Bias Formation',
    difficulty: 'beginner',
    type: 'multiple_choice',
    question: 'In Top-Down Analysis, which timeframe establishes the overall bias?',
    options: ['1-minute', '15-minute', 'Daily/Weekly', 'All timeframes equally'],
    correctAnswer: 2,
    explanation: 'In Top-Down Analysis, Monthly/Weekly/Daily timeframes establish the overall bias and major liquidity targets. Lower timeframes are for execution precision.',
    conceptTested: 'Top-Down Analysis Hierarchy',
    relatedTerms: ['Top-Down', 'HTF Bias', 'Timeframe Alignment'],
    blindSpotIndicator: 'Using LTF for bias instead of HTF'
  },
  {
    id: 'm2_b_003',
    module: 2,
    moduleName: 'Bias Formation',
    difficulty: 'beginner',
    type: 'true_false',
    question: 'A Classic Buy Day Template means London creates the high and New York expands lower.',
    correctAnswer: 1, // False
    explanation: 'FALSE - Classic Buy Day: London creates the LOW (through Judas swing/sweep) and New York expands HIGHER. The structure is inverted for Classic Sell Day.',
    conceptTested: 'Classic Buy Day Template',
    relatedTerms: ['Classic Buy Day', 'London Low', 'NY Expansion', 'Daily Profile'],
    blindSpotIndicator: 'Fundamental misunderstanding of daily structure'
  },
  {
    id: 'm2_b_004',
    module: 2,
    moduleName: 'Bias Formation',
    difficulty: 'beginner',
    type: 'multiple_choice',
    question: 'What happens during the "Manipulation" phase of the Power of Three?',
    options: ['Price trends strongly in one direction', 'Price consolidates sideways', 'Price raids liquidity opposite to the intended direction', 'Volume dries up'],
    correctAnswer: 2,
    explanation: 'During Manipulation, price raids liquidity opposite to the intended direction - creating false moves, stop hunts, and inducing retail traders into wrong positions.',
    conceptTested: 'PO3 Manipulation Phase',
    relatedTerms: ['Manipulation', 'Liquidity Raid', 'Judas Swing', 'PO3'],
    blindSpotIndicator: 'Getting trapped during manipulation'
  },
  {
    id: 'm2_b_005',
    module: 2,
    moduleName: 'Bias Formation',
    difficulty: 'beginner',
    type: 'multiple_choice',
    question: 'What is the Equilibrium (EQ) of a dealing range?',
    options: ['The highest point', 'The lowest point', 'The 50% midpoint', 'The opening price'],
    correctAnswer: 2,
    explanation: 'Equilibrium (EQ) is the 50% midpoint of a dealing range - calculated as (Swing High + Swing Low) / 2. It acts as a balance point between buyers and sellers.',
    conceptTested: 'Equilibrium',
    relatedTerms: ['EQ', '50% Level', 'Dealing Range', 'Mean Reversion'],
    blindSpotIndicator: 'Not understanding premium/discount division'
  },

  // INTERMEDIATE
  {
    id: 'm2_i_001',
    module: 2,
    moduleName: 'Bias Formation',
    difficulty: 'intermediate',
    type: 'scenario',
    question: 'It is 3 AM EST. Price is consolidating in a tight range. What session is this and what phase of PO3 does it represent?',
    options: ['London Open - Manipulation', 'Asian Session - Accumulation', 'NY Open - Distribution', 'London Close - Retracement'],
    correctAnswer: 1,
    explanation: '3 AM EST is Asian Session (6PM-12AM EST). This is the Accumulation phase where institutions quietly build positions and price consolidates.',
    conceptTested: 'Session Recognition + PO3 Alignment',
    relatedTerms: ['Asian Session', 'Accumulation', 'PO3', 'Session Times'],
    blindSpotIndicator: 'Not aligning sessions with PO3 phases'
  },
  {
    id: 'm2_i_002',
    module: 2,
    moduleName: 'Bias Formation',
    difficulty: 'intermediate',
    type: 'multiple_choice',
    question: 'In a "London Swing to Z Day" profile, what should your trading approach be?',
    options: ['Aggressive directional trades', 'Range-based scalps or wait for confirmed breakout', 'Only long positions', 'Only short positions'],
    correctAnswer: 1,
    explanation: 'Z Day is narrow range consolidation with low volatility. Avoid aggressive directional trades. Focus on range scalps or wait for confirmed breakout conditions.',
    conceptTested: 'Z Day Profile Response',
    relatedTerms: ['Z Day', 'Range Bound', 'Low Volatility', 'Profile Filter'],
    blindSpotIndicator: 'Forcing trades in low-probability conditions'
  },
  {
    id: 'm2_i_003',
    module: 2,
    moduleName: 'Bias Formation',
    difficulty: 'intermediate',
    type: 'scenario',
    question: 'Your Daily Bias is bullish. Price during London sweeps the Asian low and reverses strongly. What is the highest probability next move?',
    options: ['Continue lower - bias is wrong', 'Consolidate until NY', 'Expand higher during NY distribution', 'Reverse back to Asian low'],
    correctAnswer: 2,
    explanation: 'This is Classic Buy Day behavior - London creates the low through manipulation sweep, setting up for NY distribution (expansion higher). Aligns with bullish bias.',
    conceptTested: 'Daily Profile + Bias Alignment',
    relatedTerms: ['Classic Buy Day', 'London Sweep', 'NY Distribution', 'Bias Filter'],
    blindSpotIndicator: 'Abandoning bias on first sign of manipulation'
  },

  // ADVANCED
  {
    id: 'm2_a_001',
    module: 2,
    moduleName: 'Bias Formation',
    difficulty: 'advanced',
    type: 'multiple_choice',
    question: 'What is the key difference between Daily Bias and Top-Down Analysis?',
    options: ['They are the same thing', 'Daily Bias is direction; Top-Down provides full context including liquidity targets and location', 'Top-Down is for entries only', 'Daily Bias uses only daily timeframe'],
    correctAnswer: 1,
    explanation: 'Daily Bias provides expected direction for the day. Top-Down Analysis provides the full context - where price is positioned, which HTF liquidity/imbalances are targeted, and how sessions should deliver.',
    conceptTested: 'Daily Bias vs Top-Down Analysis',
    relatedTerms: ['Daily Bias', 'Top-Down', 'Context', 'Liquidity Targets'],
    blindSpotIndicator: 'Trading direction without context'
  },
  {
    id: 'm2_a_002',
    module: 2,
    moduleName: 'Bias Formation',
    difficulty: 'advanced',
    type: 'scenario',
    question: 'Price is in the Premium zone of the dealing range, at a bearish OB, with BSL above as DOL. Your Daily Bias is bullish. What do you do?',
    options: ['Take the long - bias is bullish', 'Wait for price to reach Discount zone or stand aside', 'Take a short at the OB', 'Increase position size'],
    correctAnswer: 1,
    explanation: 'Even with bullish bias, entering in Premium zone (expensive prices) at bearish OB is poor location. Wait for Discount zone entry or stand aside - location is a key filter.',
    conceptTested: 'Bias + Location Filter',
    relatedTerms: ['Premium Zone', 'Discount Zone', 'Location Filter', 'PD Arrays'],
    blindSpotIndicator: 'Taking every setup that matches bias without location check'
  },

  // INSTITUTIONAL
  {
    id: 'm2_inst_001',
    module: 2,
    moduleName: 'Bias Formation',
    difficulty: 'institutional',
    type: 'scenario',
    question: 'Monday-Wednesday: Strong bullish trend. Thursday: Narrow range day (Z Day characteristics). Friday: FOMC scheduled. What daily profile do you anticipate and how do you prepare?',
    options: ['Classic Buy Day - prepare longs', 'Consolidation Raid on News - wait for post-news sweep + MSS', 'Seek & Destroy - avoid trading', 'Range to NYO Rally - buy breakout'],
    correctAnswer: 1,
    explanation: 'After trend + Z Day consolidation + high-impact news = Consolidation Raid on News profile. Wait for news release, initial sweep, then trade the true direction with MSS/CISD confirmation.',
    conceptTested: 'Multi-Day Profile Sequencing',
    relatedTerms: ['Consolidation Raid', 'News Trading', 'Profile Transition', 'FOMC'],
    blindSpotIndicator: 'Not reading multi-day context'
  },
];

// ============================================================================
// MODULE 3: VISUAL DEFINITIONS (35 Questions)
// ============================================================================

const module3Questions: QuizQuestion[] = [
  // BEGINNER
  {
    id: 'm3_b_001',
    module: 3,
    moduleName: 'Visual Definitions',
    difficulty: 'beginner',
    type: 'identification',
    question: 'How do you correctly mark a Fair Value Gap?',
    options: ['Between wicks of all three candles', 'Using the body of the middle candle, aligned between wicks of first and third', 'Between closes of first and third candles', 'The entire range of all three candles'],
    correctAnswer: 1,
    explanation: 'Mark FVG using the BODY of the middle candle, aligned between the WICKS of the first and third candles. Ignore the middle candle\'s wicks.',
    conceptTested: 'FVG Marking Technique',
    relatedTerms: ['FVG', 'Marking FVG', 'Three-Candle Pattern'],
    blindSpotIndicator: 'Incorrectly marked FVGs lead to wrong entries'
  },
  {
    id: 'm3_b_002',
    module: 3,
    moduleName: 'Visual Definitions',
    difficulty: 'beginner',
    type: 'true_false',
    question: 'A Breakaway Gap is an FVG that has been partially filled.',
    correctAnswer: 1, // False
    explanation: 'FALSE - A Breakaway Gap is an UNFILLED FVG that stays open after another FVG in the same swing has been respected. It shows strong momentum and often continues.',
    conceptTested: 'Breakaway Gap Definition',
    relatedTerms: ['Breakaway Gap', 'Unfilled FVG', 'Strong Momentum'],
    blindSpotIndicator: 'Confusing breakaway gaps with regular FVGs'
  },
  {
    id: 'm3_b_003',
    module: 3,
    moduleName: 'Visual Definitions',
    difficulty: 'beginner',
    type: 'multiple_choice',
    question: 'What makes an Order Block "unmitigated"?',
    options: ['It has been tested once', 'Price has not yet returned to it', 'It is in the premium zone', 'It has a small candle body'],
    correctAnswer: 1,
    explanation: 'An unmitigated Order Block is one that price has NOT yet returned to after the initial displacement. The institutional orders at that level are still "active."',
    conceptTested: 'Unmitigated Order Block',
    relatedTerms: ['Unmitigated OB', 'Fresh Zone', 'Institutional Orders'],
    blindSpotIndicator: 'Entering at already-tested zones'
  },

  // INTERMEDIATE
  {
    id: 'm3_i_001',
    module: 3,
    moduleName: 'Visual Definitions',
    difficulty: 'intermediate',
    type: 'scenario',
    question: 'You see a bearish FVG that was respected as resistance. Price then breaks above it, returns, and now respects it as support. What is this called?',
    options: ['Failed FVG', 'Inversion FVG', 'Breakaway Gap', 'Balanced Price Range'],
    correctAnswer: 1,
    explanation: 'This is an Inversion FVG (IFVG). When price trades through an FVG and respects it from the opposite side, the FVG inverts polarity - former resistance becomes support.',
    conceptTested: 'IFVG Recognition',
    relatedTerms: ['IFVG', 'Inversion', 'Polarity Flip', 'FVG Failure'],
    blindSpotIndicator: 'Not recognizing polarity shifts'
  },
  {
    id: 'm3_i_002',
    module: 3,
    moduleName: 'Visual Definitions',
    difficulty: 'intermediate',
    type: 'multiple_choice',
    question: 'What is the difference between a Breaker Block and a Mitigation Block?',
    options: ['They are the same', 'Breaker is stronger and holds better; Mitigation is weaker and breaks more easily', 'Mitigation is for bullish only', 'Breaker is only on HTF'],
    correctAnswer: 1,
    explanation: 'Breaker Blocks are stronger reversal zones (failed OBs that hold well). Mitigation Blocks are weaker - price often trades through them more easily. Both are failed swings.',
    conceptTested: 'Breaker vs Mitigation Block',
    relatedTerms: ['Breaker Block', 'Mitigation Block', 'Failed Zones'],
    blindSpotIndicator: 'Treating all failed zones equally'
  },

  // ADVANCED
  {
    id: 'm3_a_001',
    module: 3,
    moduleName: 'Visual Definitions',
    difficulty: 'advanced',
    type: 'scenario',
    question: 'Price approaches a level where a bullish FVG and bearish FVG overlap. What is this zone called and why is it significant?',
    options: ['Random overlap - no significance', 'Balanced Price Range (BPR) - strong reaction zone', 'Equilibrium - price should pass through', 'Consequent Encroachment - 50% level only'],
    correctAnswer: 1,
    explanation: 'This is a Balanced Price Range (BPR) - the intersection of opposing FVGs. These zones often create strong reactions as both bullish and bearish inefficiencies are present.',
    conceptTested: 'Balanced Price Range Recognition',
    relatedTerms: ['BPR', 'FVG Overlap', 'High-Probability Zone'],
    blindSpotIndicator: 'Missing BPR confluence opportunities'
  },

  // INSTITUTIONAL
  {
    id: 'm3_inst_001',
    module: 3,
    moduleName: 'Visual Definitions',
    difficulty: 'institutional',
    type: 'scenario',
    question: 'You identify what appears to be a perfect bullish OB + FVG confluence. But price slices through it with no reaction. What should you check before calling it "manipulation"?',
    options: ['Nothing - it is definitely manipulation', 'Check if it is a Mitigation Block vs true OB, check HTF context, check if already mitigated previously', 'Immediately double down on the trade', 'Switch to lower timeframe'],
    correctAnswer: 1,
    explanation: 'Before assuming manipulation, verify: Is it actually a Mitigation Block (weaker)? Was it already mitigated earlier? Does HTF context support the zone? Proper zone identification prevents false "manipulation" calls.',
    conceptTested: 'Zone Validation Process',
    relatedTerms: ['Zone Validation', 'OB vs Mitigation', 'HTF Context', 'Manipulation'],
    blindSpotIndicator: 'Labeling every failed zone as "manipulation"'
  },
];

// ============================================================================
// MODULE 4: ENTRY MODELS (45 Questions)
// ============================================================================

const module4Questions: QuizQuestion[] = [
  // BEGINNER
  {
    id: 'm4_b_001',
    module: 4,
    moduleName: 'Entry Models',
    difficulty: 'beginner',
    type: 'multiple_choice',
    question: 'What are the three specific time windows for the Silver Bullet strategy?',
    options: ['Any time during the day', 'London Open (3-5 AM), NY AM (9:50-11:10 AM), NY PM (1-3 PM) EST', 'Only NY Open', 'Asian Session only'],
    correctAnswer: 1,
    explanation: 'Silver Bullet occurs in three specific 1-hour windows: London Open (3:00-5:00 AM EST), NY AM (9:50-11:10 AM EST - most popular), and NY PM (1:00-3:00 PM EST).',
    conceptTested: 'Silver Bullet Time Windows',
    relatedTerms: ['Silver Bullet', 'Killzones', 'Time Windows'],
    blindSpotIndicator: 'Taking "Silver Bullet" setups outside time windows'
  },
  {
    id: 'm4_b_002',
    module: 4,
    moduleName: 'Entry Models',
    difficulty: 'beginner',
    type: 'true_false',
    question: 'The Turtle Soup strategy is a trend continuation pattern.',
    correctAnswer: 1, // False
    explanation: 'FALSE - Turtle Soup is a REVERSAL pattern that exploits false breakouts. It "eats" breakout traders for lunch by identifying where price will fake out a key level then reverse.',
    conceptTested: 'Turtle Soup Pattern Type',
    relatedTerms: ['Turtle Soup', 'Reversal', 'False Breakout', 'Liquidity Sweep'],
    blindSpotIndicator: 'Using Turtle Soup as continuation'
  },
  {
    id: 'm4_b_003',
    module: 4,
    moduleName: 'Entry Models',
    difficulty: 'beginner',
    type: 'multiple_choice',
    question: 'What makes a "Unicorn" setup?',
    options: ['A setup that appears once in a lifetime', 'Confluence of FVG and Breaker Block overlapping', 'A setup with 100% win rate', 'Only during news events'],
    correctAnswer: 1,
    explanation: 'The Unicorn Setup is the confluence of an FVG and a Breaker Block overlapping. This creates a high-probability zone with multiple confluence factors.',
    conceptTested: 'Unicorn Setup Definition',
    relatedTerms: ['Unicorn', 'FVG', 'Breaker Block', 'Confluence'],
    blindSpotIndicator: 'Not stacking confluence factors'
  },
  {
    id: 'm4_b_004',
    module: 4,
    moduleName: 'Entry Models',
    difficulty: 'beginner',
    type: 'multiple_choice',
    question: 'What is the optimal Fibonacci retracement level for OTE (Optimal Trade Entry)?',
    options: ['38.2%', '50%', '62%-79% (70.5% optimal)', '100%'],
    correctAnswer: 2,
    explanation: 'OTE zone is 62%-79% retracement, with 70.5% being the optimal level. This is where institutional pullbacks typically find support/resistance.',
    conceptTested: 'OTE Fibonacci Levels',
    relatedTerms: ['OTE', 'Fibonacci', '70.5%', 'Pullback Entry'],
    blindSpotIndicator: 'Entering at suboptimal Fib levels'
  },
  {
    id: 'm4_b_005',
    module: 4,
    moduleName: 'Entry Models',
    difficulty: 'beginner',
    type: 'multiple_choice',
    question: 'In the AMD (Accumulation, Manipulation, Distribution) model, which session typically represents each phase?',
    options: ['All phases in NY session', 'Asian=Accumulation, London=Manipulation, NY=Distribution', 'London=Accumulation, NY=Manipulation, Asian=Distribution', 'Random distribution'],
    correctAnswer: 1,
    explanation: 'Asian Session (6PM-12AM EST) = Accumulation, London Open (~12AM EST) = Manipulation (sweep), New York (~8AM EST) = Distribution (true move).',
    conceptTested: 'AMD Session Alignment',
    relatedTerms: ['AMD', 'Asian Session', 'London', 'New York', 'PO3'],
    blindSpotIndicator: 'Not aligning sessions with AMD phases'
  },

  // INTERMEDIATE
  {
    id: 'm4_i_001',
    module: 4,
    moduleName: 'Entry Models',
    difficulty: 'intermediate',
    type: 'scenario',
    question: 'You are looking for a Silver Bullet long. Price sweeps the Asian low at 10:05 AM EST with displacement. What is your next step?',
    options: ['Enter immediately at market', 'Wait for BOS on 1M/5M, then enter on FVG retracement', 'Wait for next candle close only', 'Set a buy stop above the sweep'],
    correctAnswer: 1,
    explanation: 'After liquidity sweep, wait for BOS (Break of Structure) with displacement on lower timeframe, then enter on the FVG retracement that forms during the move.',
    conceptTested: 'Silver Bullet Execution',
    relatedTerms: ['Silver Bullet', 'BOS', 'FVG Entry', 'Displacement'],
    blindSpotIndicator: 'Entering on sweep without structure confirmation'
  },
  {
    id: 'm4_i_002',
    module: 4,
    moduleName: 'Entry Models',
    difficulty: 'intermediate',
    type: 'scenario',
    question: 'For a Turtle Soup setup, the liquidity level you are looking to sweep should be at least how old?',
    options: ['1-5 bars', '5-10 bars', '20+ bars', 'Age does not matter'],
    correctAnswer: 2,
    explanation: 'For Turtle Soup, look for significant swing highs/lows that are at least 20 bars old. This ensures enough stops have accumulated above/below the level.',
    conceptTested: 'Turtle Soup Liquidity Requirements',
    relatedTerms: ['Turtle Soup', 'Liquidity Age', 'Swing Points', '20 Bars'],
    blindSpotIndicator: 'Using fresh highs/lows without accumulated stops'
  },
  {
    id: 'm4_i_003',
    module: 4,
    moduleName: 'Entry Models',
    difficulty: 'intermediate',
    type: 'multiple_choice',
    question: 'What is the difference between aggressive and passive Turtle Soup entry?',
    options: ['No difference', 'Aggressive: Enter on FVG at MSS; Passive: Wait for BOS then FVG', 'Aggressive uses larger size', 'Passive is only for beginners'],
    correctAnswer: 1,
    explanation: 'Aggressive: Enter on FVG at the MSS (Market Structure Shift). Passive: Wait for confirmed BOS, then enter on the first FVG that forms after. Passive is safer.',
    conceptTested: 'Turtle Soup Entry Styles',
    relatedTerms: ['Turtle Soup', 'Aggressive Entry', 'Passive Entry', 'MSS', 'BOS'],
    blindSpotIndicator: 'Only using one entry style in all conditions'
  },

  // ADVANCED
  {
    id: 'm4_a_001',
    module: 4,
    moduleName: 'Entry Models',
    difficulty: 'advanced',
    type: 'scenario',
    question: 'You have a bullish Unicorn setup forming (FVG + Breaker overlap). What additional confluence would elevate this to A+ setup?',
    options: ['Any random confluence', 'Killzone timing + HTF liquidity sweep + CISD confirmation', 'Just the overlap is enough', 'Add more indicators'],
    correctAnswer: 1,
    explanation: 'Unicorn + Killzone timing + HTF liquidity sweep + CISD confirmation = A+ setup. The model itself is good, but adding time, liquidity, and momentum confirmation creates excellence.',
    conceptTested: 'A+ Setup Criteria',
    relatedTerms: ['Unicorn', 'A+ Setup', 'Confluence Stacking', 'CISD'],
    blindSpotIndicator: 'Taking setups without full confluence'
  },
  {
    id: 'm4_a_002',
    module: 4,
    moduleName: 'Entry Models',
    difficulty: 'advanced',
    type: 'scenario',
    question: 'Your OTE entry at 70.5% Fibonacci is within an FVG, at a bullish OB, during NY AM killzone. Price is stalling. What might be missing?',
    options: ['Nothing - enter immediately', 'Liquidity sweep - price may need to sweep equal lows first', 'Wait for next candle', 'Increase position size'],
    correctAnswer: 1,
    explanation: 'Even with perfect location and time, price often needs to sweep nearby liquidity (equal lows, internal SSL) before the move. Watch for the sweep + MSS before entering.',
    conceptTested: 'OTE + Liquidity Context',
    relatedTerms: ['OTE', 'Liquidity Sweep', 'Inducement', 'Equal Lows'],
    blindSpotIndicator: 'Entering OTE without liquidity sweep'
  },

  // INSTITUTIONAL
  {
    id: 'm4_inst_001',
    module: 4,
    moduleName: 'Entry Models',
    difficulty: 'institutional',
    type: 'scenario',
    question: 'You see a perfect Silver Bullet setup on EUR/USD. Simultaneously, DXY is making a strong counter-move against your direction. ES and NQ are also diverging from your thesis. What do you do?',
    options: ['Take the setup - EUR/USD is independent', 'Pass on the trade - intermarket divergence reduces conviction', 'Double the position size', 'Switch to DXY trade'],
    correctAnswer: 1,
    explanation: 'Intermarket divergence (DXY, ES, NQ moving against your thesis) significantly reduces setup conviction. Professional traders pass or reduce size when correlated markets disagree.',
    conceptTested: 'Intermarket Context in Entry Selection',
    relatedTerms: ['Intermarket Analysis', 'SMT Divergence', 'Conviction Filter', 'Correlation'],
    blindSpotIndicator: 'Trading in isolation without market context'
  },
  {
    id: 'm4_inst_002',
    module: 4,
    moduleName: 'Entry Models',
    difficulty: 'institutional',
    type: 'scenario',
    question: 'It is 10:15 AM EST. You missed the Silver Bullet window but see a setup forming. The setup has 6/11 confluence score. What is the professional response?',
    options: ['Take it anyway - close enough', 'Pass - Silver Bullet window closed, confluence below threshold', 'Reduce size and take it', 'Wait for next day'],
    correctAnswer: 1,
    explanation: 'Professional discipline: Time window closed (not a Silver Bullet), confluence below 7/11 threshold = pass. Trading subpar setups erodes edge over time.',
    conceptTested: 'Setup Discipline & Edge Preservation',
    relatedTerms: ['Discipline', 'Confluence Threshold', 'Edge', 'Setup Quality'],
    blindSpotIndicator: 'Taking marginal setups out of FOMO'
  },
];

// ============================================================================
// MODULE 5: RISK MANAGEMENT (30 Questions)
// ============================================================================

const module5Questions: QuizQuestion[] = [
  // BEGINNER
  {
    id: 'm5_b_001',
    module: 5,
    moduleName: 'Risk Management',
    difficulty: 'beginner',
    type: 'multiple_choice',
    question: 'What is the maximum risk per trade according to the 1% Rule?',
    options: ['5%', '2%', '1% of account', '10%'],
    correctAnswer: 2,
    explanation: 'The 1% Rule states never risk more than 1% of your entire account equity per trade. This allows you to survive up to 10 consecutive losses.',
    conceptTested: 'The 1% Rule',
    relatedTerms: ['1% Rule', 'Risk Per Trade', 'Capital Preservation'],
    blindSpotIndicator: 'Risking too much per trade'
  },
  {
    id: 'm5_b_002',
    module: 5,
    moduleName: 'Risk Management',
    difficulty: 'beginner',
    type: 'multiple_choice',
    question: 'What is the maximum daily risk limit?',
    options: ['5%', '3%', '2%', 'Unlimited'],
    correctAnswer: 2,
    explanation: 'Maximum daily risk should be 2% of account. Once hit, stop trading for the day to prevent emotional decision-making.',
    conceptTested: 'Daily Risk Limit',
    relatedTerms: ['Daily Limit', 'Risk Management', 'Stop Trading'],
    blindSpotIndicator: 'Continuing to trade after daily limit hit'
  },
  {
    id: 'm5_b_003',
    module: 5,
    moduleName: 'Risk Management',
    difficulty: 'beginner',
    type: 'true_false',
    question: 'You should risk more on high-confluence setups.',
    correctAnswer: 0, // True
    explanation: 'TRUE - High-confluence setups (9-11 score) can warrant 1.5-2% risk. Lower conviction setups should use 0.5% or less. Adjust risk based on setup quality.',
    conceptTested: 'Dynamic Risk Sizing',
    relatedTerms: ['Risk Sizing', 'Confluence Score', 'Setup Quality'],
    blindSpotIndicator: 'Using same risk for all setups'
  },
  {
    id: 'm5_b_004',
    module: 5,
    moduleName: 'Risk Management',
    difficulty: 'beginner',
    type: 'multiple_choice',
    question: 'According to the 50/75/90 Drawdown Rule, what do you do at 75% of daily risk?',
    options: ['Stop trading', 'Reduce size 25%', 'Reduce size 50%, only A+ setups', 'Increase size to recover'],
    correctAnswer: 2,
    explanation: 'At 75% of daily risk: Reduce position size 50% AND only take A+ setups. This protects capital while still allowing quality opportunities.',
    conceptTested: '50/75/90 Drawdown Rule',
    relatedTerms: ['Drawdown Management', '50/75/90 Rule', 'Risk Reduction'],
    blindSpotIndicator: 'Not reducing risk during drawdown'
  },
  {
    id: 'm5_b_005',
    module: 5,
    moduleName: 'Risk Management',
    difficulty: 'beginner',
    type: 'multiple_choice',
    question: 'What is the minimum recommended Risk-to-Reward ratio?',
    options: ['1:1', '1:2', '1:5', 'No minimum'],
    correctAnswer: 1,
    explanation: 'Minimum 1:2 Risk-to-Reward ratio. This means your target should be at least twice your stop loss distance.',
    conceptTested: 'Risk-to-Reward Ratio',
    relatedTerms: ['R:R', 'Risk Reward', 'Minimum 1:2'],
    blindSpotIndicator: 'Taking trades with poor R:R'
  },

  // INTERMEDIATE
  {
    id: 'm5_i_001',
    module: 5,
    moduleName: 'Risk Management',
    difficulty: 'intermediate',
    type: 'scenario',
    question: 'You have a $100,000 account. Your stop loss is 20 pips. You want to risk 1%. What is your position size?',
    options: ['5 lots', '5,000 units', '500 units', '50,000 units'],
    correctAnswer: 0,
    explanation: '1% of $100,000 = $1,000 risk. $1,000 ÷ 20 pips = $50 per pip = 5 standard lots (assuming $10/pip per lot).',
    conceptTested: 'Position Size Calculation',
    relatedTerms: ['Position Sizing', 'Risk Calculation', '1% Rule'],
    blindSpotIndicator: 'Incorrect position sizing'
  },
  {
    id: 'm5_i_002',
    module: 5,
    moduleName: 'Risk Management',
    difficulty: 'intermediate',
    type: 'multiple_choice',
    question: 'What is the recommended reinvestment ratio for prop firm payouts?',
    options: ['100% withdraw', '50/50 split', '70-80% reinvest, 20-30% withdraw', '100% reinvest'],
    correctAnswer: 2,
    explanation: 'Recommended: 70-80% reinvest into trading capital, 20-30% withdraw for living expenses. This compounds growth while providing income.',
    conceptTested: 'Prop Firm Reinvestment',
    relatedTerms: ['Reinvestment', 'Compounding', 'Payout Management'],
    blindSpotIndicator: 'Withdrawing too much too early'
  },

  // ADVANCED
  {
    id: 'm5_a_001',
    module: 5,
    moduleName: 'Risk Management',
    difficulty: 'advanced',
    type: 'scenario',
    question: 'You are down 8% on your account. What is the recovery protocol?',
    options: ['Trade normally to recover faster', 'Risk 0.25%, kill zones only, max 1 trade/day, 24h break after loss', 'Double position size', 'Switch to higher timeframe'],
    correctAnswer: 1,
    explanation: 'At 8% down: Extreme caution mode. Risk only 0.25%, kill zone entries only, maximum 1 trade per day, mandatory 24-hour break after any loss.',
    conceptTested: 'Recovery Protocol',
    relatedTerms: ['Recovery', 'Drawdown', 'Risk Reduction', 'Cooling Off'],
    blindSpotIndicator: 'Trying to "trade out" of drawdown aggressively'
  },

  // INSTITUTIONAL
  {
    id: 'm5_inst_001',
    module: 5,
    moduleName: 'Risk Management',
    difficulty: 'institutional',
    type: 'scenario',
    question: 'You have 5 prop firm accounts and 1 live account. Your live account is at 15% drawdown while props are profitable. What is the professional response?',
    options: ['Focus on live account to recover', 'Reduce live account risk to 0.5%, maintain prop performance, build live slowly', 'Withdraw from props to fund live', 'Increase live account size'],
    correctAnswer: 1,
    explanation: 'Professional approach: Reduce live account risk (psychological pressure), maintain prop performance (income), build live account slowly through disciplined compounding.',
    conceptTested: 'Multi-Account Risk Management',
    relatedTerms: ['Multi-Account', 'Risk Allocation', 'Live vs Prop', 'Psychological Capital'],
    blindSpotIndicator: 'Neglecting props to save live account'
  },
];

// ============================================================================
// MODULE 6: TRADING PSYCHOLOGY (25 Questions)
// ============================================================================

const module6Questions: QuizQuestion[] = [
  // BEGINNER
  {
    id: 'm6_b_001',
    module: 6,
    moduleName: 'Trading Psychology',
    difficulty: 'beginner',
    type: 'multiple_choice',
    question: 'What percentage of trading success is psychological vs technical?',
    options: ['50/50', '70/30', '90% psychological, 10% technical', '100% technical'],
    correctAnswer: 2,
    explanation: 'Approximately 90% of trading success is psychological, not technical. Mindset, discipline, and emotional control are far more important than strategy.',
    conceptTested: 'Psychology Importance',
    relatedTerms: ['Psychology', 'Mindset', 'Discipline'],
    blindSpotIndicator: 'Over-focusing on strategy over psychology'
  },
  {
    id: 'm6_b_002',
    module: 6,
    moduleName: 'Trading Psychology',
    difficulty: 'beginner',
    type: 'multiple_choice',
    question: 'What are "The Three Chains" in trading psychology?',
    options: ['Support, Resistance, Trend', 'Ego, Fear, Greed', 'Entry, Stop, Target', 'Time, Price, Volume'],
    correctAnswer: 1,
    explanation: 'The Three Chains are Ego (need to be right), Fear (execution anxiety), and Greed (overtrading/overleveraging) - the three psychological factors that destroy profitability.',
    conceptTested: 'The Three Chains',
    relatedTerms: ['Three Chains', 'Ego', 'Fear', 'Greed'],
    blindSpotIndicator: 'Not recognizing personal psychological patterns'
  },
  {
    id: 'm6_b_003',
    module: 6,
    moduleName: 'Trading Psychology',
    difficulty: 'beginner',
    type: 'true_false',
    question: 'Revenge trading is an effective way to recover losses.',
    correctAnswer: 1, // False
    explanation: 'FALSE - Revenge trading (trading emotionally to recover losses) typically leads to MORE losses. The cooling off protocol exists specifically to prevent this.',
    conceptTested: 'Revenge Trading',
    relatedTerms: ['Revenge Trading', 'Emotional Trading', 'Cooling Off'],
    blindSpotIndicator: 'Engaging in revenge trading patterns'
  },

  // INTERMEDIATE
  {
    id: 'm6_i_001',
    module: 6,
    moduleName: 'Trading Psychology',
    difficulty: 'intermediate',
    type: 'scenario',
    question: 'You just had 3 losses in a row. You see a setup forming that is "okay" but not A+. What should you do?',
    options: ['Take it - need to recover losses', 'Pass - cooling off protocol, no trading rest of week', 'Reduce size and take it', 'Switch to demo'],
    correctAnswer: 1,
    explanation: '3 losses = cooling off protocol activated. No more trading for the rest of the week. Emotional state is compromised; trading "okay" setups leads to more losses.',
    conceptTested: 'Cooling Off Protocol',
    relatedTerms: ['Cooling Off', '3 Losses', 'Emotional State'],
    blindSpotIndicator: 'Violating cooling off rules'
  },
  {
    id: 'm6_i_002',
    module: 6,
    moduleName: 'Trading Psychology',
    difficulty: 'intermediate',
    type: 'multiple_choice',
    question: 'What is the "Golden Scenario" in trade management?',
    options: ['A 10R trade', 'Moving stops to breakeven so you cannot lose', 'Taking partial profits', 'Adding to winners'],
    correctAnswer: 1,
    explanation: 'The Golden Scenario is moving stops to breakeven once price moves favorably. This eliminates fear/ego/greed because you literally cannot lose - only win or break even.',
    conceptTested: 'Golden Scenario',
    relatedTerms: ['Breakeven', 'Risk-Free', 'Trade Management'],
    blindSpotIndicator: 'Not moving to breakeven when available'
  },

  // ADVANCED
  {
    id: 'm6_a_001',
    module: 6,
    moduleName: 'Trading Psychology',
    difficulty: 'advanced',
    type: 'scenario',
    question: 'You have been on a 10-trade winning streak. Your confidence is high. What psychological risk is present?',
    options: ['None - confidence is good', 'Ego inflation leading to overtrading/size increase', 'Fear of next trade', 'Greed is not possible after wins'],
    correctAnswer: 1,
    explanation: 'Winning streaks inflate ego, leading to overtrading, increasing size, or taking lower-quality setups. Humility is required even during winning periods.',
    conceptTested: 'Winning Streak Psychology',
    relatedTerms: ['Ego', 'Winning Streak', 'Overconfidence', 'Humility'],
    blindSpotIndicator: 'Increasing risk after winning streak'
  },

  // INSTITUTIONAL
  {
    id: 'm6_inst_001',
    module: 6,
    moduleName: 'Trading Psychology',
    difficulty: 'institutional',
    type: 'scenario',
    question: 'You find yourself constantly checking P&L during trades, moving stops based on fear, and exiting early. What is the root cause and solution?',
    options: ['Your strategy is wrong', 'Lack of confidence in edge + no pre-defined plan. Solution: Backtest, define plan, set and forget', 'Market is too volatile', 'Your broker is bad'],
    correctAnswer: 1,
    explanation: 'These behaviors indicate lack of confidence in your edge and no pre-defined plan. Solution: Extensive backtesting to build confidence, create detailed trading plan, set stops/targets beforehand, and let trades play out.',
    conceptTested: 'Execution Anxiety Root Cause',
    relatedTerms: ['Execution Anxiety', 'Confidence', 'Backtesting', 'Trading Plan'],
    blindSpotIndicator: 'Not addressing root psychological causes'
  },
];

// ============================================================================
// MODULE 7-10: COMBINED (25 Questions)
// ============================================================================

const moduleAdvancedQuestions: QuizQuestion[] = [
  // NEWS (Module 7)
  {
    id: 'm7_b_001',
    module: 7,
    moduleName: 'News & Events',
    difficulty: 'beginner',
    type: 'multiple_choice',
    question: 'What should you do during high-impact "Red Folder" news releases?',
    options: ['Trade through them', 'No trading ±10 minutes of release', 'Increase position size', 'Only trade the news'],
    correctAnswer: 1,
    explanation: 'No trading ±10 minutes of high-impact news releases. Spreads widen, slippage occurs, and price action becomes unpredictable.',
    conceptTested: 'News Management',
    relatedTerms: ['Red Folder', 'High Impact News', 'News Trading'],
    blindSpotIndicator: 'Trading into news releases'
  },
  {
    id: 'm7_i_001',
    module: 7,
    moduleName: 'News & Events',
    difficulty: 'intermediate',
    type: 'scenario',
    question: 'FOMC is scheduled for 2:00 PM EST. The morning has been consolidating. What profile might form and how do you trade it?',
    options: ['Classic Buy Day - take longs', 'Consolidation Raid on News - wait for post-news sweep + direction', 'Z Day - avoid trading', 'Silver Bullet - trade at 2 PM'],
    correctAnswer: 1,
    explanation: 'Consolidation before major news + news release = Consolidation Raid on News profile. Wait for the news, initial sweep, then trade the true direction with MSS.',
    conceptTested: 'News Profile Recognition',
    relatedTerms: ['Consolidation Raid', 'FOMC', 'News Profile'],
    blindSpotIndicator: 'Positioning before news'
  },

  // CONFLUENCE (Module 8)
  {
    id: 'm8_b_001',
    module: 8,
    moduleName: 'Confluence & Probability',
    difficulty: 'beginner',
    type: 'multiple_choice',
    question: 'What is the minimum confluence score to take a trade?',
    options: ['2-3 points', '5-6 points (reduced size)', '9-11 points', 'Any score is fine'],
    correctAnswer: 1,
    explanation: '5-6 points = reduced size. 7-8 points = standard size. 9-11 points = maximum size. Below 5 = skip the trade.',
    conceptTested: 'Confluence Thresholds',
    relatedTerms: ['Confluence Score', 'Trade Threshold', 'Setup Quality'],
    blindSpotIndicator: 'Taking low-confluence setups'
  },
  {
    id: 'm8_inst_001',
    module: 8,
    moduleName: 'Confluence & Probability',
    difficulty: 'institutional',
    type: 'scenario',
    question: 'You have a setup with HTF Bias, Killzone, Liquidity Sweep, and FVG (7 points). What could elevate this to 9+ points?',
    options: ['Add more indicators', 'Add OB confluence + CISD confirmation', 'Increase position size', 'Trade it as-is'],
    correctAnswer: 1,
    explanation: 'Adding OB confluence and CISD confirmation would elevate this to 9+ points. Each additional high-quality confluence factor increases probability.',
    conceptTested: 'Confluence Optimization',
    relatedTerms: ['Confluence Stacking', 'A+ Setup', 'Probability'],
    blindSpotIndicator: 'Not maximizing confluence'
  },

  // CHECKLIST (Module 9)
  {
    id: 'm9_b_001',
    module: 9,
    moduleName: 'Trading Checklist',
    difficulty: 'beginner',
    type: 'true_false',
    question: 'You should move your stop loss to breakeven as soon as the trade moves in your favor.',
    correctAnswer: 1, // False
    explanation: 'FALSE - Move to breakeven at 2R (2x risk), not immediately. Moving too early often stops you out on normal retracements before the move continues.',
    conceptTested: 'Breakeven Timing',
    relatedTerms: ['Breakeven', '2R', 'Trade Management'],
    blindSpotIndicator: 'Moving to breakeven too early'
  },

  // PHILOSOPHY (Module 10)
  {
    id: 'm10_b_001',
    module: 10,
    moduleName: 'Smart Money Philosophy',
    difficulty: 'beginner',
    type: 'multiple_choice',
    question: 'What is the core belief of Smart Money Concepts?',
    options: ['Markets are random', 'Markets are engineered by institutions', 'Technical indicators predict price', 'Price moves on news only'],
    correctAnswer: 1,
    explanation: 'SMC core belief: Markets are ENGINEERED by institutions, not random. Price is delivered toward liquidity pools in a programmed manner.',
    conceptTested: 'SMC Core Philosophy',
    relatedTerms: ['SMC', 'Engineered Markets', 'Liquidity Theory'],
    blindSpotIndicator: 'Viewing markets as random'
  },
  {
    id: 'm10_inst_001',
    module: 10,
    moduleName: 'Smart Money Philosophy',
    difficulty: 'institutional',
    type: 'scenario',
    question: 'Before every trade, what three questions should you ask?',
    options: ['What is the trend? What is the target? What is the stop?', 'Where is the liquidity? Who is in control? What is the next engineered move?', 'What time is it? What day is it? What is the news?', 'What indicator says? What is the signal? What is the entry?'],
    correctAnswer: 1,
    explanation: 'The three institutional questions: Where is the liquidity? Who is in control (retail vs institutions)? What is the next engineered move? This frames every trade properly.',
    conceptTested: 'Institutional Mindset',
    relatedTerms: ['Institutional Questions', 'Liquidity', 'Engineered Moves'],
    blindSpotIndicator: 'Not asking institutional questions'
  },
];

// ============================================================================
// COMBINE ALL QUESTIONS
// ============================================================================

export const allQuizQuestions: QuizQuestion[] = [
  ...module1Questions,
  ...module2Questions,
  ...module3Questions,
  ...module4Questions,
  ...module5Questions,
  ...module6Questions,
  ...moduleAdvancedQuestions,
];

// ============================================================================
// QUIZ CONFIGURATION
// ============================================================================

export const quizConfig = {
  // Difficulty progression thresholds
  difficultyProgression: {
    beginner: { minScore: 0, maxScore: 100 },
    intermediate: { minScore: 70, maxScore: 100 },
    advanced: { minScore: 75, maxScore: 100 },
    institutional: { minScore: 80, maxScore: 100 },
  },
  
  // Questions per quiz by difficulty
  questionsPerQuiz: {
    beginner: 15,
    intermediate: 20,
    advanced: 25,
    institutional: 30,
  },
  
  // Passing scores
  passingScores: {
    beginner: 70,
    intermediate: 75,
    advanced: 80,
    institutional: 85,
  },
  
  // Module weights for comprehensive assessment
  moduleWeights: {
    1: 1.0, // Dictionary - foundation
    2: 1.2, // Bias - critical
    3: 1.1, // Visual Definitions - important
    4: 1.3, // Entry Models - critical
    5: 1.2, // Risk Management - critical
    6: 1.0, // Psychology - important
    7: 0.8, // News - supplementary
    8: 1.1, // Confluence - important
    9: 0.9, // Checklist - procedural
    10: 1.0, // Philosophy - foundation
  },
};

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

export function getQuestionsByModule(module: number): QuizQuestion[] {
  return allQuizQuestions.filter(q => q.module === module);
}

export function getQuestionsByDifficulty(difficulty: Difficulty): QuizQuestion[] {
  return allQuizQuestions.filter(q => q.difficulty === difficulty);
}

export function getQuestionsByModuleAndDifficulty(module: number, difficulty: Difficulty): QuizQuestion[] {
  return allQuizQuestions.filter(q => q.module === module && q.difficulty === difficulty);
}

export function generateAdaptiveQuiz(
  userLevel: Difficulty,
  weakModules: number[] = [],
  questionCount: number = 20
): QuizQuestion[] {
  const questions: QuizQuestion[] = [];
  
  // Determine difficulty distribution based on user level
  const difficultyDistribution: Record<Difficulty, number> = {
    beginner: { beginner: 0.7, intermediate: 0.3, advanced: 0, institutional: 0 },
    intermediate: { beginner: 0.2, intermediate: 0.5, advanced: 0.3, institutional: 0 },
    advanced: { beginner: 0, intermediate: 0.3, advanced: 0.5, institutional: 0.2 },
    institutional: { beginner: 0, intermediate: 0.1, advanced: 0.3, institutional: 0.6 },
  }[userLevel];
  
  // Prioritize weak modules
  const modulePriority = [...weakModules, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter((m, i, arr) => arr.indexOf(m) === i);
  
  // Generate quiz based on distribution
  (Object.keys(difficultyDistribution) as Difficulty[]).forEach(diff => {
    const count = Math.round(questionCount * difficultyDistribution[diff]);
    const availableQuestions = getQuestionsByDifficulty(diff);
    
    // Prioritize questions from weak modules
    const prioritizedQuestions = availableQuestions.sort((a, b) => {
      const aPriority = modulePriority.indexOf(a.module);
      const bPriority = modulePriority.indexOf(b.module);
      return aPriority - bPriority;
    });
    
    const selected = prioritizedQuestions.slice(0, count);
    questions.push(...selected);
  });
  
  // Shuffle and return
  return questions.sort(() => Math.random() - 0.5).slice(0, questionCount);
}

export function calculateQuizResult(
  answers: { questionId: string; correct: boolean }[]
): QuizResult {
  const totalQuestions = answers.length;
  const correctAnswers = answers.filter(a => a.correct).length;
  const percentage = Math.round((correctAnswers / totalQuestions) * 100);
  
  // Calculate module scores
  const moduleScores: Record<number, { correct: number; total: number; percentage: number }> = {};
  const difficultyBreakdown: Record<Difficulty, { correct: number; total: number }> = {
    beginner: { correct: 0, total: 0 },
    intermediate: { correct: 0, total: 0 },
    advanced: { correct: 0, total: 0 },
    institutional: { correct: 0, total: 0 },
  };
  
  answers.forEach(answer => {
    const question = allQuizQuestions.find(q => q.id === answer.questionId);
    if (question) {
      // Module scores
      if (!moduleScores[question.module]) {
        moduleScores[question.module] = { correct: 0, total: 0, percentage: 0 };
      }
      moduleScores[question.module].total++;
      if (answer.correct) moduleScores[question.module].correct++;
      
      // Difficulty breakdown
      difficultyBreakdown[question.difficulty].total++;
      if (answer.correct) difficultyBreakdown[question.difficulty].correct++;
    }
  });
  
  // Calculate percentages for modules
  Object.keys(moduleScores).forEach(module => {
    const m = moduleScores[parseInt(module)];
    m.percentage = Math.round((m.correct / m.total) * 100);
  });
  
  // Identify weak and strong areas
  const weakAreas: string[] = [];
  const strongAreas: string[] = [];
  
  Object.entries(moduleScores).forEach(([module, scores]) => {
    const moduleName = allQuizQuestions.find(q => q.module === parseInt(module))?.moduleName || `Module ${module}`;
    if (scores.percentage < 70) weakAreas.push(moduleName);
    if (scores.percentage >= 85) strongAreas.push(moduleName);
  });
  
  // Generate recommendations
  const recommendations: string[] = [];
  
  if (percentage < 70) {
    recommendations.push('Review foundational concepts in the Dictionary module');
    recommendations.push('Focus on understanding basic terminology before advancing');
  }
  
  if (weakAreas.length > 0) {
    recommendations.push(`Study these weak areas: ${weakAreas.join(', ')}`);
  }
  
  if (difficultyBreakdown.institutional.total > 0 && difficultyBreakdown.institutional.correct / difficultyBreakdown.institutional.total < 0.5) {
    recommendations.push('Practice institutional-level scenarios to develop advanced thinking');
  }
  
  if (percentage >= 85) {
    recommendations.push('Excellent! Consider mentoring others to solidify your knowledge');
    recommendations.push('Focus on consistency and execution in live markets');
  }
  
  // Calculate institutional readiness (0-100)
  const institutionalReadiness = Math.min(100, Math.round(
    (percentage * 0.4) +
    ((difficultyBreakdown.institutional.correct / Math.max(1, difficultyBreakdown.institutional.total)) * 100 * 0.3) +
    ((10 - weakAreas.length) / 10 * 100 * 0.3)
  ));
  
  return {
    totalQuestions,
    correctAnswers,
    percentage,
    moduleScores,
    difficultyBreakdown,
    weakAreas,
    strongAreas,
    recommendations,
    institutionalReadiness,
  };
}

export default allQuizQuestions;
