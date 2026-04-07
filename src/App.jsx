import React, { useState, useEffect, useRef } from 'react';
import { 
  Shield, Activity, BarChart3, ChevronRight, Play, Cpu, Globe, Menu, X, 
  Zap, Eye, TrendingUp, Clock, BrainCircuit, DollarSign, ArrowRight, Link, 
  Server, Coins, Scroll, Power, Wallet, BookOpen, Lightbulb, 
  FileText, Plus, Minus, HelpCircle, Twitter, Linkedin, Facebook, RefreshCw, CheckCircle2, Layers,
  Star, MessageSquare, Quote, Bell, AlertTriangle, XCircle, AlertCircle, Terminal, CheckCircle, Send
} from 'lucide-react';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';

const investmentAlerts = [
  "Rohan from India invested $150 in the Bittronexa trading bot.",
  "Liam from Canada invested $165 in the Bittronexa trading bot.",
  "Aarav from India invested $180 in the Bittronexa trading bot.",
  "Ethan from the USA invested $200 in the Bittronexa trading bot.",
  "Noah from Australia invested $220 in the Bittronexa trading bot.",
  "Arjun from India invested $250 in the Bittronexa trading bot.",
  "Lucas from Germany invested $300 in the Bittronexa trading bot.",
  "Oliver from the UK invested $175 in the Bittronexa trading bot.",
  "Elijah from New Zealand invested $275 in the Bittronexa trading bot.",
  "Mateo from Spain invested $320 in the Bittronexa trading bot.",
  "Kabir from India invested $210 in the Bittronexa trading bot.",
  "Benjamin from France invested $350 in the Bittronexa trading bot.",
  "Daniel from Brazil invested $400 in the Bittronexa trading bot.",
  "Henry from Ireland invested $190 in the Bittronexa trading bot.",
  "Alexander from Sweden invested $450 in the Bittronexa trading bot.",
  "Vivaan from India invested $230 in the Bittronexa trading bot.",
  "Sebastian from Mexico invested $280 in the Bittronexa trading bot.",
  "Jack from the USA invested $500 in the Bittronexa trading bot.",
  "William from Norway invested $340 in the Bittronexa trading bot.",
  "James from South Africa invested $360 in the Bittronexa trading bot.",
  "Ayaan from India invested $155 in the Bittronexa trading bot.",
  "Mason from Canada invested $245 in the Bittronexa trading bot.",
  "Michael from Germany invested $390 in the Bittronexa trading bot.",
  "Logan from Australia invested $410 in the Bittronexa trading bot.",
  "Jacob from the UK invested $290 in the Bittronexa trading bot.",
  "Aditya from India invested $260 in the Bittronexa trading bot.",
  "David from the USA invested $470 in the Bittronexa trading bot.",
  "Joseph from France invested $330 in the Bittronexa trading bot.",
  "Samuel from Brazil invested $375 in the Bittronexa trading bot.",
  "Carter from Canada invested $420 in the Bittronexa trading bot.",
  "Reyansh from India invested $195 in the Bittronexa trading bot.",
  "Wyatt from the USA invested $285 in the Bittronexa trading bot.",
  "Jayden from Australia invested $310 in the Bittronexa trading bot.",
  "Luke from Germany invested $440 in the Bittronexa trading bot.",
  "Gabriel from Spain invested $225 in the Bittronexa trading bot.",
  "Isaac from Ireland invested $355 in the Bittronexa trading bot.",
  "Anthony from South Africa invested $480 in the Bittronexa trading bot.",
  "Dylan from New Zealand invested $265 in the Bittronexa trading bot.",
  "Leo from Sweden invested $395 in the Bittronexa trading bot.",
  "Grayson from the USA invested $460 in the Bittronexa trading bot.",
  "Shaurya from India invested $170 in the Bittronexa trading bot.",
  "Julian from Mexico invested $240 in the Bittronexa trading bot.",
  "Levi from Canada invested $305 in the Bittronexa trading bot.",
  "Christopher from the UK invested $415 in the Bittronexa trading bot.",
  "Joshua from Germany invested $360 in the Bittronexa trading bot.",
  "Andrew from the USA invested $385 in the Bittronexa trading bot.",
  "Nathan from Australia invested $275 in the Bittronexa trading bot.",
  "Aaron from Norway invested $495 in the Bittronexa trading bot.",
  "Charles from France invested $325 in the Bittronexa trading bot.",
  "Thomas from Brazil invested $345 in the Bittronexa trading bot.",
  "Rudra from India invested $205 in the Bittronexa trading bot.",
  "Isaiah from Canada invested $315 in the Bittronexa trading bot.",
  "Adam from Ireland invested $455 in the Bittronexa trading bot.",
  "Ryan from the USA invested $285 in the Bittronexa trading bot.",
  "Adrian from Spain invested $375 in the Bittronexa trading bot.",
  "Connor from Australia invested $430 in the Bittronexa trading bot.",
  "Evan from Sweden invested $260 in the Bittronexa trading bot.",
  "Christian from Germany invested $390 in the Bittronexa trading bot.",
  "Hunter from South Africa invested $480 in the Bittronexa trading bot.",
  "Cameron from New Zealand invested $215 in the Bittronexa trading bot.",
  "Krish from India invested $225 in the Bittronexa trading bot.",
  "Jonathan from the USA invested $335 in the Bittronexa trading bot.",
  "Nolan from Canada invested $455 in the Bittronexa trading bot.",
  "Easton from Australia invested $370 in the Bittronexa trading bot.",
  "Colton from the UK invested $410 in the Bittronexa trading bot.",
  "Angel from Mexico invested $295 in the Bittronexa trading bot.",
  "Brooks from Germany invested $325 in the Bittronexa trading bot.",
  "Robert from France invested $490 in the Bittronexa trading bot.",
  "Xavier from Brazil invested $275 in the Bittronexa trading bot.",
  "Kai from New Zealand invested $345 in the Bittronexa trading bot.",
  "Dev from India invested $160 in the Bittronexa trading bot.",
  "Max from Canada invested $280 in the Bittronexa trading bot.",
  "Tyler from the USA invested $365 in the Bittronexa trading bot.",
  "Kevin from Ireland invested $445 in the Bittronexa trading bot.",
  "Blake from Australia invested $310 in the Bittronexa trading bot.",
  "George from the UK invested $395 in the Bittronexa trading bot.",
  "Carlos from Spain invested $430 in the Bittronexa trading bot.",
  "Luis from Mexico invested $355 in the Bittronexa trading bot.",
  "Juan from Brazil invested $470 in the Bittronexa trading bot.",
  "Finn from Sweden invested $290 in the Bittronexa trading bot.",
  "Yash from India invested $185 in the Bittronexa trading bot.",
  "Axel from Germany invested $405 in the Bittronexa trading bot.",
  "Ivan from France invested $330 in the Bittronexa trading bot.",
  "Marcus from Norway invested $460 in the Bittronexa trading bot.",
  "Zane from Australia invested $315 in the Bittronexa trading bot.",
  "Patrick from Canada invested $385 in the Bittronexa trading bot.",
  "Dean from the USA invested $420 in the Bittronexa trading bot.",
  "Omar from South Africa invested $250 in the Bittronexa trading bot.",
  "Victor from Spain invested $375 in the Bittronexa trading bot.",
  "Eric from Ireland invested $495 in the Bittronexa trading bot.",
  "Dhruv from India invested $240 in the Bittronexa trading bot.",
  "Alan from the UK invested $355 in the Bittronexa trading bot.",
  "Brian from the USA invested $445 in the Bittronexa trading bot.",
  "Felix from Germany invested $310 in the Bittronexa trading bot.",
  "Hugo from France invested $270 in the Bittronexa trading bot.",
  "Leon from Sweden invested $400 in the Bittronexa trading bot.",
  "Milan from Australia invested $335 in the Bittronexa trading bot.",
  "Theo from Canada invested $480 in the Bittronexa trading bot.",
  "Jason from Ireland invested $295 in the Bittronexa trading bot.",
  "Kunal from India invested $260 in the Bittronexa trading bot.",
  "Arnav from India invested $275 in the Bittronexa trading bot.",
  "Sam from the USA invested $340 in the Bittronexa trading bot.",
  "Peter from Germany invested $455 in the Bittronexa trading bot.",
  "Ralph from Australia invested $365 in the Bittronexa trading bot.",
  "Tony from Canada invested $390 in the Bittronexa trading bot.",
  "Cedric from France invested $420 in the Bittronexa trading bot.",
  "Pablo from Spain invested $310 in the Bittronexa trading bot.",
  "Bruno from Brazil invested $470 in the Bittronexa trading bot.",
  "Alfred from Sweden invested $285 in the Bittronexa trading bot.",
  "Sarthak from India invested $205 in the Bittronexa trading bot.",
  "Nikhil from India invested $315 in the Bittronexa trading bot.",
  "Harsh from India invested $350 in the Bittronexa trading bot.",
  "Tarun from India invested $180 in the Bittronexa trading bot.",
  "Rishabh from India invested $225 in the Bittronexa trading bot.",
  "Manav from India invested $245 in the Bittronexa trading bot.",
  "Aryan from India invested $295 in the Bittronexa trading bot.",
  "Pranav from India invested $330 in the Bittronexa trading bot.",
  "Sahil from India invested $375 in the Bittronexa trading bot.",
  "Karan from India invested $410 in the Bittronexa trading bot.",
  "Tanish from India invested $450 in the Bittronexa trading bot.",
  "Aiden from the USA invested $265 in the Bittronexa trading bot.",
  "Jordan from Canada invested $305 in the Bittronexa trading bot.",
  "Roman from Australia invested $355 in the Bittronexa trading bot.",
  "Sean from Ireland invested $390 in the Bittronexa trading bot.",
  "Louis from France invested $420 in the Bittronexa trading bot.",
  "Diego from Spain invested $460 in the Bittronexa trading bot.",
  "Sergio from Mexico invested $500 in the Bittronexa trading bot.",
  "Martin from Germany invested $280 in the Bittronexa trading bot.",
  "Oscar from Sweden invested $345 in the Bittronexa trading bot.",
  "Harvey from the UK invested $395 in the Bittronexa trading bot.",
  "Siddharth from India invested $230 in the Bittronexa trading bot.",
  "Neel from India invested $260 in the Bittronexa trading bot.",
  "Parth from India invested $300 in the Bittronexa trading bot.",
  "Veer from India invested $340 in the Bittronexa trading bot.",
  "Yuvraj from India invested $380 in the Bittronexa trading bot.",
  "Ritesh from India invested $420 in the Bittronexa trading bot.",
  "Ankit from India invested $460 in the Bittronexa trading bot.",
  "Mohit from India invested $490 in the Bittronexa trading bot.",
  "Laksh from India invested $275 in the Bittronexa trading bot.",
  "Zaid from India invested $310 in the Bittronexa trading bot.",
  "Ibrahim from the UAE invested $350 in the Bittronexa trading bot.",
  "Hassan from Qatar invested $400 in the Bittronexa trading bot.",
  "Tariq from Saudi Arabia invested $450 in the Bittronexa trading bot.",
  "Kenji from Japan invested $320 in the Bittronexa trading bot.",
  "Minho from South Korea invested $370 in the Bittronexa trading bot.",
  "Wei from Singapore invested $410 in the Bittronexa trading bot.",
  "Anton from Russia invested $295 in the Bittronexa trading bot.",
  "Luca from Italy invested $385 in the Bittronexa trading bot.",
  "Stefan from Switzerland invested $470 in the Bittronexa trading bot.",
  "Marco from the Netherlands invested $500 in the Bittronexa trading bot."
];

// Language configuration with flag images
const LANGUAGES = [
  { code: 'en', country: 'gb', label: 'English' },
  { code: 'zh-TW', country: 'hk', label: '中文 (HK)' },
  { code: 'ko', country: 'kr', label: '한국어' },
  { code: 'ja', country: 'jp', label: '日本語' },
  { code: 'es', country: 'es', label: 'Español' },
  { code: 'ar', country: 'ae', label: 'العربية' },
  { code: 'de', country: 'de', label: 'Deutsch' },
  { code: 'fr', country: 'fr', label: 'Français' },
  { code: 'ru', country: 'ru', label: 'Русский' },
  { code: 'it', country: 'it', label: 'Italiano' },
  { code: 'vi', country: 'vn', label: 'Tiếng Việt' },
  { code: 'id', country: 'id', label: 'Bahasa Indonesia' },
  { code: 'hi', country: 'in', label: 'हिंदी' },
];

const EN_CONTENT = {
  navLogin: 'Login',
  botStatus: 'BOT STATUS: RUNNING',
  heroLine1: 'Turn Market Inefficiencies Into',
  heroWord1: 'Automated',
  heroWord2: 'Income',
  heroDesc1: 'Our platform operates an advanced arbitrage trading system that captures real-time price differences across global markets.',
  heroDesc2: 'Along with daily trading profit, members earn through Level Income, Matching Income, Club & Achievement Income, Trading Level & IB Income, and structured Reward Programs.',
  startBtn: 'Start Automating',
  watchBtn: 'See How It Works',
  recentExec: 'Recent Executions',
  globalRadar: 'Global Spread Radar',
  spreadDetected: 'SPREAD DETECTED',
  whyTitle: 'Why Most People',
  whyTitleHighlight: 'Lose in Crypto Trading',
  whySubtitle: 'Manual trading looks exciting on social media.',
  whySubtitle2: 'Reality is very different.',
  whyQuote: 'The biggest advantage in modern trading is not prediction.',
  whyQuoteHighlight: 'It is speed and automation.',
  card1Title: "Markets move 24/7",
  card1Desc: "Sleep is a luxury you can't afford when the market never closes.",
  card2Title: 'Emotions ruin decisions',
  card2Desc: 'Fear and greed are the enemies of consistent profit.',
  card3Title: 'Missed opportunities',
  card3Desc: 'Arbitrage gaps disappear in milliseconds. Humans are too slow.',
  card4Title: 'No Consistency',
  card4Desc: 'Manual trading results are volatile. Automation delivers stability.',
  mechanism: 'THE MECHANISM',
  arbTitle1: 'What Is',
  arbTitle2: 'Arbitrage Trading?',
  exchangeA: 'Exchange A',
  exchangeB: 'Exchange B',
  step1: 'Step 1: Buy',
  step2: 'Step 2: Sell',
  gapExecuted: 'GAP EXECUTED',
  step3: 'Step 3: Profit',
  netGain: 'Net Gain',
  arbDesc1: 'Crypto prices are not identical across exchanges.',
  arbDesc1b: 'At any moment, the same asset can have small price differences worldwide due to varying trading volumes and liquidity.',
  arbExample: 'For example:',
  exA: 'Bitcoin on Exchange A →',
  exB: 'Bitcoin on Exchange B →',
  arbDesc2: 'Our automation detects this gap instantly. It buys low on one exchange and sells high on another in the same second.',
  arbDesc2b: 'That price gap becomes measurable profit.',
  arbNote: 'This strategy has existed in traditional finance for decades. We simply automated it for the crypto market.',
  testimonialTitle: 'Global Network of',
  testimonialTitleHighlight: 'Automated Traders',
  testimonialDesc: "Join thousands of users worldwide who have transformed their trading strategy using Bittronexa's arbitrage bots.",
  faqTitle: 'Frequently Asked',
  faqTitleHighlight: 'Questions',
  ctaTitle: 'Stop Trading Manually.',
  ctaTitleHighlight: 'Start Earning Automatically.',
  ctaDesc: 'Connect your exchange API today and let the arbitrage engine capture profit gaps 24/7.',
  ctaBtn: 'Create Free Account',
  footerDesc: 'Advanced crypto arbitrage bot executing high-frequency trades across global exchanges. Automated, secure, and profitable.',
  footerPlatform: 'Platform',
  footerHowItWorks: 'How it Works',
  footerTradingEngine: 'Trading Engine',
  footerYield: 'Yield Programs',
  footerPricing: 'Pricing',
  footerCompany: 'Company',
  footerAbout: 'About Us',
  footerContact: 'Contact Support',
  footerTerms: 'Terms of Service',
  footerPrivacy: 'Privacy Policy',
  footerCommunity: 'Community',
  faq1q: 'Is this beginner friendly?',
  faq1a: 'Yes. No trading experience is required. Our platform is designed to be intuitive and fully automated, handling the complexities of the market for you.',
  faq2q: 'Do I need to trade manually?',
  faq2a: 'No. The system executes trades automatically based on pre-defined algorithmic strategies, ensuring 24/7 operation without manual intervention.',
  faq3q: 'Do you hold my funds?',
  faq3a: 'No. We operate on a non-custodial model. Your funds remain securely in your own exchange accounts, and we only connect via API with trade-only permissions.',
  faq4q: 'Can I track performance?',
  faq4a: 'Yes. We provide a comprehensive real-time dashboard where you can monitor all trade activities, profit history, and system performance at any time.',
  faq5q: 'Is crypto trading risky?',
  faq5a: 'All investing involves risk. However, our arbitrage strategy focuses on minimizing exposure by capitalizing on price differences rather than market direction, which is generally considered lower risk than speculative trading.',
};

const translateAll = async (targetLang) => {
  if (targetLang === 'en') return EN_CONTENT;
  const SEP = '\n|||\n';
  const keys = Object.keys(EN_CONTENT);
  const vals = Object.values(EN_CONTENT);
  // Split into batches of 20 to stay within URL limits
  const batchSize = 20;
  const results = [];
  for (let i = 0; i < vals.length; i += batchSize) {
    const batch = vals.slice(i, i + batchSize);
    const joined = batch.join(SEP);
    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${targetLang}&dt=t&q=${encodeURIComponent(joined)}`;
      const res = await fetch(url);
      const data = await res.json();
      const translated = data[0].map(c => c[0]).join('');
      const parts = translated.split('|||').map(s => s.replace(/^\n|\n$/g, ''));
      results.push(...parts);
    } catch {
      results.push(...batch);
    }
  }
  const out = {};
  keys.forEach((k, i) => { out[k] = results[i] ?? vals[i]; });
  return out;
};

// Rich Visual Notification Popup Component
const InvestmentNotification = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Swipe-to-dismiss state
  const [touchStartX, setTouchStartX] = useState(null);
  const [touchEndX, setTouchEndX] = useState(null);

  useEffect(() => {
    const showNotification = () => {
      setCurrentIndex(Math.floor(Math.random() * investmentAlerts.length));
      setIsVisible(true);
      
      // Stay visible for 18 seconds before sliding out
      setTimeout(() => {
        setIsVisible(false);
      }, 18000);
    };

    // Initial popup shortly after load
    const initialTimeout = setTimeout(() => {
      showNotification();
    }, 2000);

    // Continuous 35 seconds interval for the loop
    const interval = setInterval(() => {
      showNotification();
    }, 35000);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, []);

  const parseAlert = (text) => {
    if (!text) return null;
    const match = text.match(/^(.*?) from (.*?) invested (\$\d+) in the Bittronexa trading bot\.$/);
    if (match) {
      return (
        <span>
          <span className="text-white font-bold">{match[1]}</span> from <span className="text-white font-bold">{match[2]}</span> invested <span className="text-emerald-400 font-black text-base drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]">{match[3]}</span> in the Bittronexa trading bot.
        </span>
      );
    }
    return text;
  };

  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    setTouchEndX(null);
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStartX || !touchEndX) return;
    const distance = touchStartX - touchEndX;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    
    if (window.innerWidth < 1024 && (isLeftSwipe || isRightSwipe)) {
      setIsVisible(false);
    }
  };

  return (
    <div 
      className={`fixed bottom-6 left-6 z-[100] transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] transform ${
        isVisible ? 'translate-x-0 opacity-100 scale-100' : '-translate-x-[150%] opacity-0 scale-95'
      }`}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      <div className="bg-gradient-to-br from-[#12151c]/95 to-[#0a0c10]/95 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-4 pr-6 shadow-[0_10px_40px_rgba(16,185,129,0.15)] flex items-center gap-4 max-w-[320px] sm:max-w-sm relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-emerald-400 to-emerald-600 shadow-[0_0_15px_#34d399]"></div>
        <div className="absolute -top-10 -right-10 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl"></div>
        
        <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 relative shadow-[inset_0_0_15px_rgba(16,185,129,0.2)]">
          <Coins className="w-6 h-6 text-emerald-400" />
          <div className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-emerald-500 rounded-full animate-ping"></div>
          <div className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-[#12151c]"></div>
        </div>

        <p className="text-slate-300 font-montserrat text-xs sm:text-sm leading-relaxed relative z-10">
          {parseAlert(investmentAlerts[currentIndex])}
        </p>
      </div>
    </div>
  );
};

// Language Dropdown Component — uses real flag images + triggers translation
const LanguageDropdown = ({ onSelect, selectedCountry }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const FlagImg = ({ country, size = 28 }) => (
    <img
      src={`https://flagcdn.com/${size}x${Math.round(size * 0.75)}/${country}.png`}
      srcSet={`https://flagcdn.com/${size * 2}x${Math.round(size * 0.75 * 2)}/${country}.png 2x`}
      alt={country}
      className="rounded-sm object-cover"
      style={{ width: size, height: Math.round(size * 0.75) }}
    />
  );

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#12151c] border border-white/10 flex items-center justify-center hover:border-white/30 transition-all shadow-[inset_0_2px_10px_rgba(255,255,255,0.02),0_4px_15px_rgba(0,0,0,0.3)] z-50 relative overflow-hidden group"
      >
        <FlagImg country={selectedCountry} size={32} />
      </button>

      <div className={`absolute top-[120%] right-0 bg-[#12151c]/95 backdrop-blur-xl border border-white/10 rounded-[1.5rem] py-3 px-2 flex flex-col gap-2 transition-all duration-300 transform origin-top-right z-50 shadow-[0_20px_40px_rgba(0,0,0,0.8)] ${isOpen ? 'scale-100 opacity-100' : 'scale-90 opacity-0 pointer-events-none'}`}>
        {LANGUAGES.map((lang) => (
          <button
            key={lang.code}
            onClick={() => {
              onSelect(lang);
              setIsOpen(false);
            }}
            className={`flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/10 transition-colors ${
              selectedCountry === lang.country ? 'bg-[#b829ff]/20 border border-[#b829ff]/30' : ''
            }`}
          >
            <FlagImg country={lang.country} size={24} />
            <span className="text-xs text-slate-300 font-montserrat whitespace-nowrap">{lang.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

// Custom Liquid Button - Sharp, Clean, Premium
const LiquidButton = ({ children, primary = true, className = "", onClick }) => {
  return (
    <button onClick={onClick} className={`relative group px-8 md:px-10 py-4 md:py-5 rounded-full font-bold transition-all duration-500 overflow-hidden font-montserrat tracking-tight bg-[#0a0c10] border border-white/10 hover:border-white/30 hover:bg-[#12151c] ${className}`}>
      <div className="absolute top-0 left-[15%] right-[15%] h-[1px] bg-gradient-to-r from-transparent via-white/80 to-transparent transition-colors duration-500"></div>
      <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-white/5 to-transparent"></div>
      <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white/5 to-transparent"></div>
      <div className="absolute inset-0 opacity-60 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute top-[25%] left-[30%] w-[2px] h-[2px] bg-white rounded-full shadow-[0_0_2px_#fff]"></div>
        <div className="absolute top-[65%] left-[20%] w-[1.5px] h-[1.5px] bg-white/80 rounded-full"></div>
        <div className="absolute top-[40%] right-[25%] w-[2px] h-[2px] bg-white rounded-full shadow-[0_0_3px_#fff]"></div>
        <div className="absolute bottom-[30%] right-[35%] w-[1.5px] h-[1.5px] bg-white rounded-full"></div>
      </div>
      <span className={`relative z-30 flex items-center justify-center gap-2 text-white transition-colors text-base md:text-lg drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]`}>
        {children}
      </span>
    </button>
  );
};

// FAQ Accordion Item Component
const FAQItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border-b border-white/5 last:border-0">
      <button 
        className="w-full flex items-center justify-between py-6 text-left group"
        onClick={onClick}
      >
        <span className={`text-base md:text-lg font-bold font-poppins transition-colors duration-300 ${isOpen ? 'text-[#b829ff]' : 'text-white group-hover:text-slate-200'}`}>
          {question}
        </span>
        <div className={`w-8 h-8 rounded-full border border-white/10 flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-[#b829ff] border-[#b829ff] rotate-180' : 'bg-transparent group-hover:bg-white/5'}`}>
          {isOpen ? <Minus className="w-4 h-4 text-white" /> : <Plus className="w-4 h-4 text-white" />}
        </div>
      </button>
      <div 
        className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100 pb-6' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="overflow-hidden">
          <p className="text-slate-400 text-sm md:text-base leading-relaxed font-montserrat pr-8">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
};

// Testimonial Card Component
const ReviewCard = ({ review }) => {
  return (
    <div className="w-[320px] sm:w-[400px] shrink-0 bg-[#12151c]/60 border border-white/10 hover:border-[#b829ff]/50 p-6 md:p-8 rounded-[2rem] transition-all duration-300 relative overflow-hidden flex flex-col justify-between backdrop-blur-md group">
        <Quote className="absolute -bottom-4 -right-4 w-28 h-28 text-white/[0.02] rotate-12 pointer-events-none group-hover:text-[#b829ff]/10 transition-colors duration-500" />
        
        <div>
            <div className="flex justify-between items-start mb-6 gap-4 relative z-10">
                <div className="flex items-center gap-4">
                    <div className="bg-gradient-to-br from-[#1a0b2e] to-[#0a0c10] border border-white/10 text-white font-black font-poppins text-lg w-14 h-14 rounded-2xl flex items-center justify-center shadow-[inset_0_0_15px_rgba(184,41,255,0.2)] shrink-0 group-hover:scale-105 transition-transform duration-300">
                        {review.stat}
                    </div>
                    <div className="text-white font-bold font-poppins text-sm leading-tight group-hover:text-[#b829ff] transition-colors">
                        {review.title}
                    </div>
                </div>
                <div className="flex flex-col items-end shrink-0">
                    <div className="text-emerald-400 font-bold font-poppins text-lg mb-1">{review.rating.toFixed(1)}</div>
                    <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(review.rating) ? 'text-emerald-400 fill-emerald-400' : 'text-slate-700'}`} />
                        ))}
                    </div>
                </div>
            </div>

            <p className="text-slate-400 font-montserrat text-sm leading-relaxed mb-8 relative z-10">
                "{review.text}"
            </p>
        </div>

        <div className="flex items-center gap-4 relative z-10 mt-auto pt-6 border-t border-white/5">
            <div className="w-10 h-10 rounded-full bg-[#0a0c10] border border-white/10 flex items-center justify-center text-xl shadow-[0_0_10px_rgba(255,255,255,0.05)] overflow-hidden shrink-0">
                {review.flag}
            </div>
            <div>
                <div className="text-white font-bold font-poppins text-sm">{review.name}</div>
                <div className="text-slate-500 font-montserrat text-xs">{review.role}</div>
            </div>
        </div>
    </div>
  );
};

// Neural System Background (same as login/signup page)
const NeuralBackground = () => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();

    const particles = [];
    const numParticles = Math.min(120, (canvas.width * canvas.height) / 12000);
    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        radius: Math.random() * 2 + 0.5,
      });
    }

    const animate = () => {
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, '#020305');
      gradient.addColorStop(0.5, '#05070a');
      gradient.addColorStop(1, '#0f051c');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const time = Date.now();

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p2.x - p.x; const dy = p2.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(184,41,255,${0.6 - dist / 150})`;
            ctx.lineWidth = 0.5 + (1 - dist / 150);
            ctx.moveTo(p.x, p.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();

            // Neon light packet animation (COMET)
            if ((i + j) % 4 === 0) {
              const speed = ((i * j) % 3 + 1) * 3500;
              const flowHead = (time / speed + (i * j) * 0.1) % 1;
              const flowTail = Math.max(0, flowHead - 0.15);

              const pxHead = p.x + dx * flowHead;
              const pyHead = p.y + dy * flowHead;
              const pxTail = p.x + dx * flowTail;
              const pyTail = p.y + dy * flowTail;

              if (flowHead > 0) {
                const cometGradient = ctx.createLinearGradient(pxTail, pyTail, pxHead, pyHead);
                const color = (i + j) % 2 === 0 ? '0, 240, 255' : '255, 0, 234';
                cometGradient.addColorStop(0, `rgba(${color}, 0)`);
                cometGradient.addColorStop(1, `rgba(${color}, 1)`);

                ctx.beginPath();
                ctx.strokeStyle = cometGradient;
                ctx.lineWidth = 1.5;
                ctx.lineCap = 'round';
                ctx.moveTo(pxTail, pyTail);
                ctx.lineTo(pxHead, pyHead);
                ctx.stroke();

                ctx.beginPath();
                ctx.arc(pxHead, pyHead, 1.5, 0, Math.PI * 2);
                ctx.fillStyle = `rgb(${color})`;
                ctx.shadowBlur = 10;
                ctx.shadowColor = `rgb(${color})`;
                ctx.fill();
                ctx.shadowBlur = 0;
              }
            }
          }
        }

        const dxM = p.x - mouseRef.current.x; const dyM = p.y - mouseRef.current.y;
        const distM = Math.sqrt(dxM * dxM + dyM * dyM);
        if (distM < 200) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(184,41,255,${0.7 - distM / 280})`;
          ctx.lineWidth = 1.5;
          ctx.moveTo(p.x, p.y); ctx.lineTo(mouseRef.current.x, mouseRef.current.y); ctx.stroke();
        }

        ctx.beginPath(); ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.fill();
        ctx.shadowBlur = 8; ctx.shadowColor = '#b829ff';
      }
      ctx.shadowBlur = 0;
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();
    const handleResize = () => resizeCanvas();
    const handleMouseMove = (e) => { mouseRef.current = { x: e.clientX, y: e.clientY }; };
    const handleMouseLeave = () => { mouseRef.current = { x: -1000, y: -1000 }; };
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none -z-20 w-full h-full" />;
};

// Testimonial Data
const testimonials = [
  {
    id: 1,
    stat: "40%",
    title: "Trading Performance Improved.",
    rating: 4.9,
    text: "I've found Bittronexa to be incredibly reliable and user-friendly. The educational resources and market analysis have been instrumental in helping me.",
    name: "Oakley Hamilton",
    role: "Day Trader",
    flag: "🇬🇧"
  },
  {
    id: 2,
    stat: "20%",
    title: "Return on my investments Last Quarter.",
    rating: 5.0,
    text: "Trading with Bittronexa has been a great experience. The platform is easy to use, and the insights provided have helped me consistently improve my trading.",
    name: "Edric Stanley",
    role: "Stock Trader",
    flag: "🇬🇧"
  },
  {
    id: 3,
    stat: "35%",
    title: "Profit within Three Months.",
    rating: 5.0,
    text: "The platform's tools and resources significantly improved my trading strategy. Bittronexa has been instrumental in my trading success.",
    name: "Newton Lester",
    role: "Forex Trader",
    flag: "🇪🇸"
  },
  {
    id: 4,
    stat: "35%",
    title: "Profit within Three Months.",
    rating: 5.0,
    text: "The platform's tools and resources significantly improved my trading strategy. Bittronexa has been instrumental in my trading success.",
    name: "Newton Lester",
    role: "Forex Trader",
    flag: "🇪🇸"
  },
  {
    id: 5,
    stat: "40%",
    title: "Trading Performance Improved.",
    rating: 4.9,
    text: "I've found Bittronexa to be incredibly reliable and user-friendly. The educational resources and market analysis have been instrumental in helping me.",
    name: "Oakley Hamilton",
    role: "Day Trader",
    flag: "🇬🇧"
  },
  {
    id: 6,
    stat: "20%",
    title: "Return on my investments Last Quarter.",
    rating: 5.0,
    text: "Trading with Bittronexa has been a great experience. The platform is easy to use, and the insights provided have helped me consistently improve my trading.",
    name: "Edric Stanley",
    role: "Stock Trader",
    flag: "🇬🇧"
  }
];

// Content Pages Data & Component
const CONTENT_PAGES = {
  about: {
    headerImage: "about_us_header_1774987075901.png",
    title: "ABOUT US",
    headline: "Smarter, Simpler Ways to Grow Your Money",
    content: (
      <div className="space-y-12 text-slate-300 font-montserrat leading-relaxed text-lg pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
                 <p className="text-xl leading-relaxed">Bittronexa is a technology-driven platform focused on simplifying cryptocurrency trading through automation. Our goal is to make advanced trading strategies like arbitrage accessible to everyone—without requiring technical expertise or constant market monitoring.</p>
                 <p>We built Bittronexa to solve a common problem: traditional investments are slow, inconsistent, and often require deep knowledge or time commitment. By leveraging automated systems and real-time market analysis, our platform identifies price differences across exchanges and executes trades efficiently.</p>
            </div>
            <div className="relative w-full aspect-square max-w-[320px] mx-auto perspective-1000 mt-8 lg:mt-0">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#b829ff] to-cyan-500 rounded-full blur-[70px] opacity-20 group-hover:opacity-50 transition-opacity duration-700 animate-pulse-slow"></div>
                <div className="relative w-full h-full bg-[#05070a]/80 backdrop-blur-xl border border-white/10 rounded-full flex items-center justify-center transform-style-3d hover:rotate-y-[15deg] hover:rotate-x-[10deg] hover:scale-105 transition-all duration-[800ms] shadow-[inset_0_0_40px_rgba(184,41,255,0.2),0_20px_50px_rgba(0,0,0,0.8)] cursor-crosshair">
                   <div className="absolute inset-2 border-[1px] border-dashed border-[#b829ff]/40 rounded-full animate-spin-slow"></div>
                   <div className="absolute inset-8 border border-cyan-500/40 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
                   <div className="w-24 h-24 bg-gradient-to-r from-[#3e0074] to-[#b829ff] rounded-2xl flex items-center justify-center transform rotate-45 animate-float shadow-[0_0_40px_rgba(184,41,255,0.8)]">
                       <Cpu className="text-white w-10 h-10 -rotate-45" />
                   </div>
                </div>
            </div>
        </div>
        
        <div className="bg-[#0a0c10]/40 border border-white/5 rounded-[2rem] p-8 hover:bg-white/[0.02] hover:border-white/20 transition-all duration-500 shadow-[0_0_0_transparent] hover:shadow-[0_10px_50px_rgba(184,41,255,0.15)] group">
            <h3 className="text-white font-black font-poppins text-3xl mb-8 flex items-center gap-4"><span className="w-12 h-12 rounded-2xl bg-[#b829ff]/20 flex items-center justify-center shadow-[inset_0_0_20px_rgba(184,41,255,0.5)]"><Activity className="w-6 h-6 text-[#b829ff]" /></span> Core Principles</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#05070a] p-8 rounded-3xl border border-white/5 hover:-translate-y-2 hover:border-[#b829ff]/50 transition-all duration-300">
                  <div className="w-12 h-12 rounded-full bg-pink-500/20 flex items-center justify-center mb-6"><Zap className="w-5 h-5 text-pink-400" /></div>
                  <strong className="text-white block mb-3 text-xl font-poppins">Automation</strong>
                  <span className="text-sm text-slate-400">Eliminating manual effort and emotional decision-making entirely.</span>
              </div>
              <div className="bg-[#05070a] p-8 rounded-3xl border border-white/5 hover:-translate-y-2 hover:border-cyan-500/50 transition-all duration-300">
                  <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center mb-6"><Eye className="w-5 h-5 text-cyan-400" /></div>
                  <strong className="text-white block mb-3 text-xl font-poppins">Transparency</strong>
                  <span className="text-sm text-slate-400">Providing clear, verifiable insights into performance and operations.</span>
              </div>
              <div className="bg-[#05070a] p-8 rounded-3xl border border-white/5 hover:-translate-y-2 hover:border-[#b829ff]/50 transition-all duration-300">
                  <div className="w-12 h-12 rounded-full bg-[#3e0074]/50 flex items-center justify-center mb-6"><Shield className="w-5 h-5 text-[#b829ff]" /></div>
                  <strong className="text-white block mb-3 text-xl font-poppins">Control</strong>
                  <span className="text-sm text-slate-400">Users retain full ownership and security of their funds at all times.</span>
              </div>
            </div>
        </div>
        
        <p className="text-center font-medium italic mt-12 bg-gradient-to-r from-transparent via-[#b829ff]/10 to-transparent p-6 rounded-2xl border-y border-white/5">We are committed to delivering a secure, user-friendly experience that helps individuals explore smarter income opportunities in the evolving digital economy.</p>
      </div>
    )
  },
  terms: {
    headerImage: "legal_header_1774987131006.png",
    title: "TERMS OF SERVICE",
    headline: "Terms of Use",
    content: (
      <div className="space-y-8 text-slate-300 font-montserrat leading-relaxed">
        <p>Welcome to Bittronexa. By accessing or using our platform, you agree to the following terms. Please read them carefully.</p>
        {[
          { num: "1", title: "Eligibility", items: ["You must be at least 18 years old", "You agree to use the platform in compliance with applicable laws and regulations"] },
          { num: "2", title: "Nature of Service", items: ["Bittronexa is a technology platform that provides automated tools to identify arbitrage opportunities in cryptocurrency markets.", "We do not provide financial, investment, or legal advice."] },
          { num: "3", title: "No Guaranteed Returns", items: ["Cryptocurrency markets are highly volatile", "We do not guarantee profits or fixed returns", "Performance depends on market conditions and system efficiency"] },
          { num: "4", title: "User Responsibility", items: ["You are responsible for maintaining the confidentiality of your account", "You must ensure your connected exchange accounts are secure", "All actions taken using your account are your responsibility"] },
          { num: "5", title: "Fund Control", items: ["Bittronexa does not hold, store, or manage user funds", "All funds remain in your personal exchange accounts at all times"] },
          { num: "6", title: "Platform Availability", items: ["We strive for continuous uptime but do not guarantee uninterrupted service", "Downtime may occur due to maintenance, updates, or external factors"] },
          { num: "7", title: "Limitation of Liability", items: ["Bittronexa shall not be liable for:", "- Financial losses due to market fluctuations", "- Missed trading opportunities", "- Exchange-related issues or delays", "- Technical failures beyond our control"] },
          { num: "8", title: "Compliance & Jurisdiction", items: ["Users are responsible for ensuring compliance with their local laws regarding cryptocurrency usage."] },
          { num: "9", title: "Modifications", items: ["We reserve the right to update these terms at any time. Continued use of the platform indicates acceptance of updated terms."] }
        ].map(section => (
          <div key={section.num}>
            <h4 className="text-white font-bold font-poppins text-lg mb-3">{section.num}. {section.title}</h4>
            <ul className="list-disc pl-6 space-y-2 marker:text-[#b829ff]">
              {section.items.map((item, idx) => (
                <li key={idx} className={item.startsWith('-') ? "list-none -ml-4" : ""}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    )
  },
  risk: {
    headerImage: "risk_header_1774987111102.png",
    title: "RISK DISCLAIMER",
    headline: "Important Risk Disclosure",
    content: (
      <div className="space-y-8 text-slate-300 font-montserrat leading-relaxed text-lg">
        <div className="bg-red-500/10 border border-red-500/30 p-8 rounded-3xl relative overflow-hidden group hover:bg-red-500/20 transition-all duration-500 shadow-[0_10px_40px_rgba(239,68,68,0.15)]">
           <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/20 blur-[60px] rounded-full group-hover:bg-red-500/40 transition-all duration-700 pointer-events-none"></div>
           <p className="font-poppins font-black text-white text-2xl flex items-center gap-4 relative z-10"><AlertTriangle className="w-8 h-8 text-red-500 animate-pulse" /> Transparency First.</p>
           <p className="mt-4 relative z-10 text-slate-200 text-xl font-medium max-w-3xl">Cryptocurrency trading involves substantial risk and may not be suitable for all individuals. Please read this carefully.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            <div className="bg-[#0a0c10]/60 border border-white/5 p-8 rounded-3xl hover:border-red-500/40 transition-all duration-300 shadow-[0_0_0_transparent] hover:shadow-[0_10px_40px_rgba(239,68,68,0.1)] hover:-translate-y-2 group">
              <h4 className="text-white font-black font-poppins text-xl mb-6 flex items-center gap-3"><div className="w-4 h-4 rounded-full bg-red-500 animate-pulse shadow-[0_0_15px_rgba(239,68,68,0.8)]"></div>Key Risks</h4>
              <ul className="space-y-5">
                <li className="flex gap-4 items-start"><span className="text-red-500/80 mt-1 shrink-0"><XCircle className="w-5 h-5"/></span> <span className="text-slate-300 group-hover:text-slate-200 transition-colors">High market volatility can lead to rapid gains or losses instantly.</span></li>
                <li className="flex gap-4 items-start"><span className="text-red-500/80 mt-1 shrink-0"><XCircle className="w-5 h-5"/></span> <span className="text-slate-300 group-hover:text-slate-200 transition-colors">Arbitrage opportunities are not constant or guaranteed.</span></li>
                <li className="flex gap-4 items-start"><span className="text-red-500/80 mt-1 shrink-0"><XCircle className="w-5 h-5"/></span> <span className="text-slate-300 group-hover:text-slate-200 transition-colors">Execution delays, slippage, or technical connectivity issues may impact results.</span></li>
                <li className="flex gap-4 items-start"><span className="text-red-500/80 mt-1 shrink-0"><XCircle className="w-5 h-5"/></span> <span className="text-slate-300 group-hover:text-slate-200 transition-colors">Regulatory changes may affect market accessibility globally.</span></li>
              </ul>
            </div>
            
            <div className="bg-[#0a0c10]/60 border border-white/5 p-8 rounded-3xl hover:border-yellow-500/40 transition-all duration-300 shadow-[0_0_0_transparent] hover:shadow-[0_10px_40px_rgba(234,179,8,0.1)] hover:-translate-y-2 group">
              <h4 className="text-white font-black font-poppins text-xl mb-6 flex items-center gap-3"><div className="w-4 h-4 rounded-full bg-yellow-500 animate-[pulse_2s_ease-in-out_infinite] shadow-[0_0_15px_rgba(234,179,8,0.8)]"></div>Important Notes</h4>
              <ul className="space-y-5">
                <li className="flex gap-4 items-start"><span className="text-yellow-500/80 mt-1 shrink-0"><AlertCircle className="w-5 h-5"/></span> <span className="text-slate-400 group-hover:text-slate-300 transition-colors">Past performance is not indicative of future results under any circumstance.</span></li>
                <li className="flex gap-4 items-start"><span className="text-yellow-500/80 mt-1 shrink-0"><AlertCircle className="w-5 h-5"/></span> <span className="text-slate-400 group-hover:text-slate-300 transition-colors">You may lose part or all of your initially invested capital.</span></li>
                <li className="flex gap-4 items-start"><span className="text-yellow-500/80 mt-1 shrink-0"><AlertCircle className="w-5 h-5"/></span> <span className="text-slate-400 group-hover:text-slate-300 transition-colors">Bittronexa does not promise fixed, guaranteed, or zero-risk returns.</span></li>
                <li className="flex gap-4 items-start"><span className="text-yellow-500/80 mt-1 shrink-0"><AlertCircle className="w-5 h-5"/></span> <span className="text-slate-400 group-hover:text-slate-300 transition-colors">The platform is an automated technology tool, not a profit assurance system.</span></li>
              </ul>
            </div>
        </div>
        
        <div className="bg-gradient-to-br from-[#1a0b2e]/60 to-[#0a0c10] border border-[#b829ff]/40 p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] mt-12 relative overflow-hidden group transform-style-3d hover:scale-[1.01] transition-transform duration-700 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-[#b829ff] to-transparent opacity-60"></div>
          <div className="absolute -top-32 -left-32 w-64 h-64 bg-[#b829ff]/20 blur-[80px] pointer-events-none group-hover:bg-[#b829ff]/40 transition-colors duration-1000"></div>
          
          <h4 className="text-white font-black font-poppins text-3xl mb-8 flex items-center gap-4 relative z-10"><div className="w-12 h-12 bg-[#b829ff]/20 rounded-2xl flex items-center justify-center border border-[#b829ff]/30 shadow-[0_0_20px_rgba(184,41,255,0.4)]"><Shield className="w-6 h-6 text-[#b829ff]" /></div> Our Recommendation</h4>
          
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
            <li className="bg-[#05070a]/80 backdrop-blur-md border border-white/10 p-8 rounded-3xl flex flex-col gap-4 hover:bg-white/[0.04] hover:-translate-y-2 transition-all duration-300"><CheckCircle className="text-emerald-400 w-8 h-8 drop-shadow-[0_0_10px_rgba(52,211,153,0.5)]" /> <span className="font-bold text-white text-lg">Start sensibly</span> <span className="text-sm text-slate-400">Deploy an amount you are completely comfortable with mathematically.</span></li>
            <li className="bg-[#05070a]/80 backdrop-blur-md border border-white/10 p-8 rounded-3xl flex flex-col gap-4 hover:bg-white/[0.04] hover:-translate-y-2 transition-all duration-300"><CheckCircle className="text-emerald-400 w-8 h-8 drop-shadow-[0_0_10px_rgba(52,211,153,0.5)]" /> <span className="font-bold text-white text-lg">Understand first</span> <span className="text-sm text-slate-400">Master how the system executes trades before scaling aggressively.</span></li>
            <li className="bg-[#05070a]/80 backdrop-blur-md border border-white/10 p-8 rounded-3xl flex flex-col gap-4 hover:bg-white/[0.04] hover:-translate-y-2 transition-all duration-300"><CheckCircle className="text-emerald-400 w-8 h-8 drop-shadow-[0_0_10px_rgba(52,211,153,0.5)]" /> <span className="font-bold text-white text-lg">Decide coolly</span> <span className="text-sm text-slate-400">Make financial decisions responsibly and objectively at all times.</span></li>
          </ul>
          <p className="mt-10 text-center font-bold italic text-slate-300 bg-black/40 py-6 px-4 rounded-2xl border border-white/5 relative z-10">We’re here to provide extremely advanced smart tools—not unrealistic financial promises.</p>
        </div>
      </div>
    )
  },
  privacy: {
    headerImage: "legal_header_1774987131006.png",
    title: "PRIVACY POLICY",
    headline: "Your Privacy Matters to Us",
    content: (
      <div className="space-y-8 text-slate-300 font-montserrat leading-relaxed">
        <p>At Bittronexa, you’re not just a user—you’re part of our growing community. We respect your trust and are committed to protecting your personal information.</p>
        {[
          { icon: <Eye className="w-6 h-6 text-cyan-400 group-hover:scale-110 transition-transform" />, title: "What We Collect", items: ["Name and email address", "Platform usage and interaction data", "Device and technical details (IP address, browser, etc.)"], glow: "from-cyan-500/0 via-cyan-500/10 to-transparent", border: "hover:border-cyan-500/40" },
          { icon: <Cpu className="w-6 h-6 text-pink-400 group-hover:scale-110 transition-transform" />, title: "How We Use Your Data", items: ["To provide and improve our services", "To communicate updates and support responses", "To enhance security and prevent fraudulent activity"], glow: "from-pink-500/0 via-pink-500/10 to-transparent", border: "hover:border-pink-500/40" },
          { icon: <Shield className="w-6 h-6 text-emerald-400 group-hover:scale-110 transition-transform" />, title: "Data Protection", items: ["We implement industry-standard security practices", "Access to data is restricted and monitored"], glow: "from-emerald-400/0 via-emerald-400/10 to-transparent", border: "hover:border-emerald-400/40" },
          { icon: <Server className="w-6 h-6 text-yellow-400 group-hover:scale-110 transition-transform" />, title: "Data Sharing", items: ["We do not sell or rent your personal information", "Data is only shared if required by law or for essential service operations"], glow: "from-yellow-400/0 via-yellow-400/10 to-transparent", border: "hover:border-yellow-400/40" },
          { icon: <BookOpen className="w-6 h-6 text-[#b829ff] group-hover:scale-110 transition-transform" />, title: "Your Rights", items: ["You may request access, correction, or deletion of your data", "Contact us anytime at support@bittronexa.com"], glow: "from-[#b829ff]/0 via-[#b829ff]/10 to-transparent", border: "hover:border-[#b829ff]/40" }
        ].map((section, idx) => (
          <div key={idx} className={`bg-[#05070a]/60 backdrop-blur-md border border-white/5 p-8 rounded-[2rem] md:pl-24 relative overflow-hidden group transition-all duration-500 hover:-translate-y-1 shadow-[0_0_0_transparent] hover:shadow-[0_15px_40px_rgba(0,0,0,0.4)] ${section.border}`}>
            <div className={`absolute inset-0 bg-gradient-to-r ${section.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`}></div>
            <div className="absolute top-8 left-6 hidden md:flex w-14 h-14 bg-black/40 rounded-2xl items-center justify-center border border-white/5 group-hover:bg-white/[0.05] transition-colors">{section.icon}</div>
            <h4 className="text-white font-black font-poppins text-2xl mb-6 flex items-center gap-4 md:hidden">{section.icon}{section.title}</h4>
            <h4 className="hidden md:block text-white font-black font-poppins text-2xl mb-6">{section.title}</h4>
            <ul className="space-y-4">
              {section.items.map((item, i) => <li key={i} className="flex gap-4 items-start"><span className="text-[#b829ff] mt-1 shrink-0">❖</span> <span className="text-slate-400 group-hover:text-slate-300 transition-colors">{item}</span></li>)}
            </ul>
          </div>
        ))}
        <p className="font-poppins font-bold text-white text-center italic mt-8">We treat your data with the same seriousness as your trust—we don’t compromise either.</p>
      </div>
    )
  },
  contact: {
    headerImage: "contact_header_1774987091510.png",
    title: "CONTACT SUPPORT",
    headline: "We’re Here for You 🤝",
    content: (
      <div className="space-y-8 text-slate-300 font-montserrat leading-relaxed">
        <div className="text-center md:text-left space-y-2">
            <p>At Bittronexa, you’re not just a customer—you’re part of our journey.</p>
            <p>We see you as a partner in growth, and we’re always here to support you.</p>
            <p className="font-bold text-white">Whether you have a question, need help, or just want clarity—we’ve got your back.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
                <div className="bg-[#05070a]/60 backdrop-blur-md border border-white/5 p-8 rounded-3xl flex flex-col sm:flex-row items-start gap-6 hover:border-pink-500/30 hover:-translate-y-2 hover:bg-[#0a0c10] transition-all duration-300 group shadow-[0_0_0_transparent] hover:shadow-[0_15px_40px_rgba(236,72,153,0.1)] cursor-pointer">
                    <div className="w-16 h-16 bg-pink-500/10 rounded-2xl flex items-center justify-center shrink-0 border border-pink-500/30 group-hover:scale-110 transition-transform duration-500">
                        <MessageSquare className="w-7 h-7 text-pink-400" />
                    </div>
                    <div>
                        <h4 className="text-white font-black font-poppins text-2xl mb-2">Email Support</h4>
                        <a href="mailto:support@bittronexa.com" className="text-pink-400 hover:text-pink-300 transition-colors font-mono text-lg font-bold">support@bittronexa.com</a>
                        <p className="text-sm mt-3 text-slate-500 leading-relaxed">We aim to respond within 24 hours. Critical cases are escalated automatically.</p>
                    </div>
                </div>
                <div className="bg-[#05070a]/60 backdrop-blur-md border border-white/5 p-8 rounded-3xl flex flex-col sm:flex-row items-start gap-6 hover:border-[#b829ff]/40 hover:-translate-y-2 hover:bg-[#0a0c10] transition-all duration-300 group shadow-[0_0_0_transparent] hover:shadow-[0_15px_40px_rgba(184,41,255,0.15)] cursor-pointer">
                    <div className="w-16 h-16 bg-[#b829ff]/10 rounded-2xl flex items-center justify-center shrink-0 border border-[#b829ff]/30 group-hover:scale-110 transition-transform duration-500">
                        <Globe className="w-7 h-7 text-[#b829ff]" />
                    </div>
                    <div>
                        <h4 className="text-white font-black font-poppins text-2xl mb-2">Global HQ</h4>
                        <p className="text-sm text-slate-400 leading-relaxed font-mono">Suite 205, Financial Centre<br/>Stoney Ground, Kingstown<br/>St. Vincent and the Grenadines</p>
                    </div>
                </div>
                <div className="bg-gradient-to-r from-[#0a0c10] to-[#1a0b2e]/40 border border-[#b829ff]/20 p-8 rounded-3xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#b829ff]/20 blur-[50px]"></div>
                    <p className="italic text-sm text-slate-300 relative z-10 leading-relaxed"><strong className="text-white not-italic block mb-2 text-lg">💬 Partnership & API</strong> We genuinely view our users as partners. If you require specialized API limits, drop us a line above.</p>
                </div>
            </div>

            <div className="bg-[#05070a]/80 backdrop-blur-2xl border border-[#b829ff]/20 p-8 md:p-10 rounded-[2.5rem] shadow-[0_20px_60px_rgba(0,0,0,0.8),inset_0_0_50px_rgba(184,41,255,0.05)] transform-style-3d hover:scale-[1.02] transition-transform duration-700">
                <h4 className="text-white font-black font-poppins text-2xl mb-8 flex items-center gap-3"><Terminal className="w-6 h-6 text-[#b829ff]" /> Initialize Ticket</h4>
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div className="space-y-2 group">
                        <label className="text-xs font-bold text-[#b829ff] ml-2 uppercase tracking-widest font-mono">sys.user.name</label>
                        <input type="text" className="w-full bg-[#0a0c10]/80 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#b829ff] focus:ring-1 focus:ring-[#b829ff] transition-all shadow-inner font-mono text-sm" placeholder="John_Doe" />
                    </div>
                    <div className="space-y-2 group">
                        <label className="text-xs font-bold text-[#b829ff] ml-2 uppercase tracking-widest font-mono">sys.user.email</label>
                        <input type="email" className="w-full bg-[#0a0c10]/80 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#b829ff] focus:ring-1 focus:ring-[#b829ff] transition-all shadow-inner font-mono text-sm" placeholder="john@domain.com" />
                    </div>
                    <div className="space-y-2 group">
                        <label className="text-xs font-bold text-[#b829ff] ml-2 uppercase tracking-widest font-mono">req.subject</label>
                        <input type="text" className="w-full bg-[#0a0c10]/80 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#b829ff] focus:ring-1 focus:ring-[#b829ff] transition-all shadow-inner font-mono text-sm" placeholder="Subject..." />
                    </div>
                    <div className="space-y-2 group">
                        <label className="text-xs font-bold text-[#b829ff] ml-2 uppercase tracking-widest font-mono">req.payload</label>
                        <textarea rows="4" className="w-full bg-[#0a0c10]/80 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-[#b829ff] focus:ring-1 focus:ring-[#b829ff] transition-all shadow-inner resize-none font-mono text-sm" placeholder="Enter packet details here..."></textarea>
                    </div>
                    <button className="w-full bg-gradient-to-r from-[#3e0074] via-[#b829ff] to-cyan-500 hover:from-[#b829ff] hover:to-cyan-400 rounded-2xl px-4 py-5 text-white font-black font-poppins text-lg flex items-center justify-center gap-3 transition-all hover:shadow-[0_0_30px_rgba(184,41,255,0.6)] mt-4">
                        <Send className="w-5 h-5" /> Transmit Request
                    </button>
                </form>
            </div>
        </div>
      </div>
    )
  }
};

const ContentPage = ({ pageId }) => {
  const page = CONTENT_PAGES[pageId];
  
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pageId]);

  if (!page) return null;
  
  return (
    <div className="relative w-full min-h-screen pb-32 overflow-hidden fade-in">
        {/* Pure CSS padding-based header, impossible to overlap text */}
        <div className="relative w-full overflow-hidden mt-16 md:mt-20 border-b border-white/5">
            <div className="absolute inset-0 z-0">
                <img src={page.headerImage || "/landing_page_header_and_animation_1774918692954.png"} className="w-full h-full object-cover opacity-50 scale-105 animate-pulse-slow object-center" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05070a] via-[#05070a]/70 to-[#0a0c10]/40"></div>
                <div className="absolute inset-0 bg-[#3e0074]/30 mix-blend-color"></div>
            </div>
            
            <div className="relative z-10 text-center flex flex-col items-center animate-float-entry max-w-5xl mx-auto px-4 pt-20 md:pt-32 pb-24 md:pb-36 lg:pb-48" style={{ animationDuration: '0.8s' }}>
                <div className="inline-flex items-center justify-center px-6 py-2 rounded-full bg-white/[0.03] border border-white/20 backdrop-blur-xl text-xs sm:text-sm font-bold tracking-[0.2em] text-white mb-6 md:mb-8 font-montserrat uppercase shadow-[0_0_30px_rgba(184,41,255,0.5)] transform hover:scale-105 transition-transform duration-500">
                    <span className="relative flex h-2.5 w-2.5 mr-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#b829ff] opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#b829ff]"></span>
                    </span>
                    {page.title}
                </div>
                <h1 className="font-poppins text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-black text-white leading-tight tracking-tight drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)] px-4">
                    {page.headline}
                </h1>
            </div>
        </div>

        {/* Content Box explicitly pushed down from the header */}
        <div className="relative z-20 w-full max-w-5xl lg:max-w-6xl mx-auto px-4 md:px-6 mt-12 md:mt-16 animate-float-entry" style={{ animationDelay: '200ms', animationFillMode: 'both', animationDuration: '1s' }}>
            <div className="w-full bg-[#0a0c10]/80 backdrop-blur-3xl border border-white/10 rounded-[2rem] md:rounded-[3rem] p-6 sm:p-8 md:p-12 lg:p-16 shadow-[0_20px_80px_rgba(0,0,0,0.6)] relative overflow-hidden group">
                <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#b829ff]/10 rounded-full blur-[120px] pointer-events-none group-hover:bg-[#b829ff]/20 transition-all duration-1000"></div>
                <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none group-hover:bg-cyan-500/20 transition-all duration-1000"></div>
                <div className="relative z-10 transition-all duration-700">
                    {page.content}
                </div>
            </div>
        </div>
    </div>
  );
};

function LandingPage({ onNavigateToLogin, onNavigateToSignup, subPage, onNavigateToPage }) {
  const [loaded, setLoaded] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [blueprintActive, setBlueprintActive] = useState(false);
  const [openFAQ, setOpenFAQ] = useState(0);
  // Translation state
  const [content, setContent] = useState(EN_CONTENT);
  const [selectedLang, setSelectedLang] = useState({ code: 'en', country: 'gb', label: 'English' });
  const [isTranslating, setIsTranslating] = useState(false);

  const handleLanguageSelect = async (lang) => {
    if (lang.code === selectedLang.code) return;
    setSelectedLang(lang);
    setIsTranslating(true);
    const translated = await translateAll(lang.code);
    setContent(translated);
    setIsTranslating(false);
  }; 
  
  // Live Trading Simulation States
  const [profit, setProfit] = useState(1242.08);
  const [pairIndex, setPairIndex] = useState(0);
  const exchangePairs = ['BITSTAMP : BINANCE', 'KRAKEN : COINBASE', 'HUOBI : KUCOIN', 'BINANCE : OKX'];
  const [trades, setTrades] = useState([
    { id: 1, pair: 'BTC/USDT', gap: '+0.42%', time: '1s ago' },
    { id: 2, pair: 'ETH/USDT', gap: '+0.65%', time: '3s ago' },
    { id: 3, pair: 'SOL/USDT', gap: '+0.81%', time: '5s ago' },
    { id: 4, pair: 'XRP/USDT', gap: '+0.22%', time: '8s ago' }
  ]);

  const [bars] = useState(() => Array.from({ length: 40 }, () => Math.floor(Math.random() * 60) + 20));

  useEffect(() => {
    setLoaded(true);

    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });

    const profitInterval = setInterval(() => {
      setProfit(p => p + (Math.random() * 3.5));
    }, 2800);

    const pairInterval = setInterval(() => {
      setPairIndex(prev => (prev + 1) % exchangePairs.length);
    }, 3500);

    const tradeInterval = setInterval(() => {
      const cryptos = ['BTC', 'ETH', 'SOL', 'AVAX', 'MATIC', 'DOGE', 'LINK', 'BNB'];
      const newTrade = {
         id: Date.now(),
         pair: `${cryptos[Math.floor(Math.random() * cryptos.length)]}/USDT`,
         gap: `+${(Math.random() * 1.5 + 0.1).toFixed(2)}%`,
         time: 'Just now'
      };
      setTrades(prev => [newTrade, ...prev].slice(0, 5)); 
    }, 2000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(profitInterval);
      clearInterval(pairInterval);
      clearInterval(tradeInterval);
    };
  }, []);

  const faqs = [
    { question: content.faq1q, answer: content.faq1a },
    { question: content.faq2q, answer: content.faq2a },
    { question: content.faq3q, answer: content.faq3a },
    { question: content.faq4q, answer: content.faq4a },
    { question: content.faq5q, answer: content.faq5a },
  ];

  return (
    <div className={`min-h-screen text-slate-100 selection:bg-[#3e0074]/50 overflow-x-hidden relative transition-opacity duration-300 ${isTranslating ? 'opacity-60 pointer-events-none' : 'opacity-100'}`}>
      {isTranslating && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-full border-2 border-[#b829ff] border-t-transparent animate-spin"></div>
            <p className="text-[#b829ff] font-montserrat text-sm font-bold tracking-widest">TRANSLATING...</p>
          </div>
        </div>
      )}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&family=Poppins:wght@400;500;600;700;800;900&display=swap');
        
        .font-poppins { font-family: 'Poppins', sans-serif; }
        .font-montserrat { font-family: 'Montserrat', sans-serif; }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        
        @keyframes trade-bar-1 { 0%, 100% { height: 30%; } 50% { height: 100%; } }
        @keyframes trade-bar-2 { 0%, 100% { height: 100%; } 50% { height: 40%; } }
        @keyframes trade-bar-3 { 0%, 100% { height: 50%; } 50% { height: 90%; } }
        .bar-1 { animation: trade-bar-1 1s ease-in-out infinite; }
        .bar-2 { animation: trade-bar-2 1.2s ease-in-out infinite; }
        .bar-3 { animation: trade-bar-3 0.8s ease-in-out infinite; }

        @keyframes scan-laser {
          0% { left: -5%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { left: 105%; opacity: 0; }
        }
        .animate-scan-laser { animation: scan-laser 3s linear infinite; }
        
        @keyframes bar-pulse {
          0% { transform: scaleY(0.6); opacity: 0.4; }
          100% { transform: scaleY(1.1); opacity: 1; }
        }
        
        @keyframes dash {
          to { stroke-dashoffset: -100; }
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: .5; }
        }
        
        @keyframes signal-travel {
            0% { left: 0%; opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { left: 100%; opacity: 0; }
        }
        
        @keyframes radar-spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }

        @keyframes orbit {
            0% { transform: rotate(0deg) translateX(22px) rotate(0deg); }
            100% { transform: rotate(360deg) translateX(22px) rotate(-360deg); }
        }

        @keyframes pulse-ring {
            0% { transform: scale(0.7); opacity: 0.5; border-width: 2px; }
            100% { transform: scale(1.4); opacity: 0; border-width: 0px; }
        }

        @keyframes draw-path {
            0% { stroke-dashoffset: 100; }
            100% { stroke-dashoffset: 0; }
        }
        
        @keyframes scan-vertical {
            0% { top: -10%; opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { top: 110%; opacity: 0; }
        }
        
        }
        
        @keyframes spin-slow {
            to { transform: rotate(360deg); }
        }
        
        @keyframes slot-machine-letter {
          0% { transform: translateY(0); filter: blur(0px); }
          50% { filter: blur(2px); }
          100% { transform: translateY(-6em); filter: blur(0px); }
        }
        .animate-slot-machine-letter {
          animation: slot-machine-letter 3.5s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }

        /* Testimonial Marquee Animations */
        @keyframes marquee-scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
        }
        @keyframes marquee-scroll-reverse {
            0% { transform: translateX(-50%); }
            100% { transform: translateX(0); }
        }
        .animate-marquee-scroll {
            animation: marquee-scroll 45s linear infinite;
        }
        .animate-marquee-scroll-reverse {
            animation: marquee-scroll-reverse 45s linear infinite;
        }

        /* Desktop Coin Travel (Horizontal) */
        @keyframes coin-travel-x {
            0% { left: 16.66%; opacity: 0; transform: translate(-50%, -50%) scale(0.5); }
            10% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
            40% { transform: translate(-50%, -50%) scale(1.1); }
            50% { left: 50%; opacity: 1; }
            90% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
            100% { left: 83.33%; opacity: 0; transform: translate(-50%, -50%) scale(0.5); }
        }

        /* Mobile Coin Travel (Vertical) */
        @keyframes coin-travel-y {
            0% { top: 10%; opacity: 0; transform: translate(-50%, -50%) scale(0.5); }
            10% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
            40% { transform: translate(-50%, -50%) scale(1.1); }
            50% { top: 50%; opacity: 1; }
            90% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
            100% { top: 90%; opacity: 0; transform: translate(-50%, -50%) scale(0.5); }
        }

        .animate-dash { animation: dash 20s linear infinite; }
        .animate-pulse-slow { animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite; animation-delay: 1s; }
        .animate-float-entry { animation: float 0.3s ease-out; }
        .animate-signal { animation: signal-travel 2.5s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
        .animate-radar { animation: radar-spin 3s linear infinite; }
        .animate-orbit { animation: orbit 4s linear infinite; }
        .animate-pulse-ring { animation: pulse-ring 2s ease-out infinite; }
        .animate-draw { stroke-dasharray: 100; animation: draw-path 2s ease-out forwards; }
        .animate-scan-vertical { animation: scan-vertical 2s linear infinite; }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
        
        /* Responsive Coin Animation Class */
        .animate-coin-travel {
           animation: coin-travel-y 2.5s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
        @media (min-width: 1024px) {
           .animate-coin-travel {
              animation: coin-travel-x 2.5s cubic-bezier(0.4, 0, 0.2, 1) forwards;
           }
        }
        
        .animate-blob-1 { animation: pulse 8s ease-in-out infinite; }
        .animate-blob-2 { animation: pulse 10s ease-in-out infinite 2s; }
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }

        .animate-float { animation: float 6s ease-in-out infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }

        .stagger-1 { transition-delay: 100ms; }
        .stagger-2 { transition-delay: 300ms; }
        .stagger-3 { transition-delay: 500ms; }
        .stagger-4 { transition-delay: 700ms; }
      `}</style>

      {/* Background & Notifications */}
      <NeuralBackground />
      <InvestmentNotification />

      <div className="pt-8 md:pt-10 px-4 md:px-6 relative z-50">
        <nav className={`max-w-[100rem] mx-auto flex items-center justify-between px-4 md:px-8 py-4 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.3)] transition-all duration-1000 transform font-montserrat ${loaded ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'}`}>
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-8 h-8 bg-[#3e0074] border border-[#b829ff]/50 rounded-lg flex items-center justify-center group-hover:rotate-[360deg] transition-all duration-700 shadow-[0_0_15px_rgba(184,41,255,0.4)] flex-shrink-0">
              <Cpu className="text-white w-5 h-5" />
            </div>
            <span className="text-lg md:text-xl font-extrabold tracking-tighter font-poppins">BITTRONEXA</span>
          </div>
          
          <div className="flex items-center gap-3">
            <LanguageDropdown onSelect={handleLanguageSelect} selectedCountry={selectedLang.country} />
            <button
              onClick={onNavigateToLogin}
              className="hidden sm:block relative px-8 py-3 rounded-full border border-white/10 transition-all overflow-hidden group bg-[#0a0c10] hover:bg-[#12151c] hover:border-white/30 text-white shadow-[0_4px_15px_rgba(0,0,0,0.5)] hover:shadow-[0_0_20px_rgba(184,41,255,0.3)] font-montserrat text-sm font-bold tracking-widest">
              <div className="absolute top-0 left-[15%] right-[15%] h-[1px] bg-gradient-to-r from-transparent via-white/80 to-transparent transition-colors duration-500"></div>
              {content.navLogin}
            </button>
            <button 
              className="md:hidden p-2 text-slate-300 hover:text-[#b829ff] transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </div>

      <div className={`md:hidden absolute top-24 left-4 right-4 bg-[#0a0c10]/95 backdrop-blur-3xl border border-white/10 rounded-2xl p-6 transition-all duration-500 z-40 ${isMobileMenuOpen ? 'opacity-100 translate-y-0 pointer-events-auto shadow-[0_20px_60px_rgba(0,0,0,0.6)]' : 'opacity-0 -translate-y-4 pointer-events-none'}`}>
        <div className="flex flex-col gap-6 text-center">
          <button
            onClick={onNavigateToLogin}
            className="w-full relative px-6 py-4 rounded-full border border-white/10 text-xs font-bold uppercase tracking-widest bg-[#0a0c10] overflow-hidden group hover:bg-[#12151c] hover:border-white/30 text-white shadow-[0_4px_15px_rgba(0,0,0,0.5)] transition-all font-montserrat">
            <div className="absolute top-0 left-[15%] right-[15%] h-[1px] bg-gradient-to-r from-transparent via-white/80 to-transparent transition-colors duration-500"></div>
            {content.navLogin}
          </button>
        </div>
      </div>

      {(!subPage || subPage === 'home') ? (
        <>
          <main className="relative pt-20 md:pt-24 pb-0 md:pb-6 z-10 overflow-hidden">
            {/* NEW BACKGROUND VIDEO SPECIFICALLY FOR HERO SECTION */}
        <div className="absolute inset-0 -z-10 pointer-events-none">
            {/* The mask makes it fade out seamlessly into the dark background below */}
            <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,white_20%,transparent_100%)]">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    crossOrigin="anonymous"
                    className="w-full h-full object-cover opacity-[0.25] mix-blend-screen scale-105"
                    src="https://cdn.pixabay.com/video/2020/08/19/47629-451559868_large.mp4" 
                />
                {/* Purple color overlay to precisely blend the video into the Bittronexa brand colors */}
                <div className="absolute inset-0 bg-[#3e0074]/30 mix-blend-color"></div>
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#05070a_100%)] opacity-80"></div>
            </div>
        </div>

        <div className="w-full max-w-[100rem] mx-auto flex flex-col items-center text-center px-4 md:px-6 relative z-10">
          <div className={`inline-flex items-center gap-3 px-4 py-2.5 rounded-full bg-[#12151c]/90 border border-[#b829ff]/20 text-[9px] md:text-[10px] font-extrabold tracking-[0.2em] text-[#b829ff] mb-8 md:mb-12 font-montserrat transition-all duration-700 transform shadow-[0_4px_15px_rgba(0,0,0,0.4)] ${loaded ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
            <div className="flex items-end justify-center gap-[2px] w-3 h-3">
              <div className="w-[3px] bg-[#b829ff] rounded-[1px] bar-1"></div>
              <div className="w-[3px] bg-[#b829ff] rounded-[1px] bar-2"></div>
              <div className="w-[3px] bg-[#b829ff] rounded-[1px] bar-3"></div>
            </div>
            {content.botStatus}
          </div>

          <h1 className={`font-poppins text-6xl sm:text-6xl md:text-7xl lg:text-8xl 2xl:text-[8.5rem] font-black tracking-tighter mb-0 bg-gradient-to-b from-white via-white to-white/60 bg-clip-text text-transparent leading-[1.1] md:leading-[0.95] w-full max-w-7xl mx-auto transition-all duration-1000 transform stagger-1 ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <span className="block sm:inline">Scalable</span>
            <span className="hidden sm:inline"> </span>
            <span className="block sm:inline">Income</span>
          </h1>

          <div className={`w-full max-w-7xl mx-auto transition-all duration-1000 transform stagger-1 ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} mb-10 md:mb-12`}>
            <div className="font-poppins text-7xl sm:text-7xl md:text-8xl lg:text-9xl 2xl:text-[10rem] font-black tracking-tighter leading-none h-[1em] mt-2">
                <div className="text-[#b829ff] drop-shadow-[0_0_25px_rgba(184,41,255,0.3)] flex justify-center h-[1em]">
                    {['M', 'a', 'c', 'h', 'i', 'n', 'e'].map((letter, i) => (
                        <span key={i} className="relative overflow-hidden h-[1em] leading-none inline-block">
                            <span 
                                className="absolute top-0 left-0 right-0 flex flex-col items-center justify-start animate-slot-machine-letter" 
                                style={{ animationDelay: `${500 + i * 200}ms` }}
                            >
                                <span className="h-[1em] leading-none flex items-center justify-center">{letter}</span>
                                <span className="h-[1em] leading-none flex items-center justify-center font-sans opacity-80 text-slate-300">₿</span>
                                <span className="h-[1em] leading-none flex items-center justify-center font-sans opacity-60 text-emerald-400">Ξ</span>
                                <span className="h-[1em] leading-none flex items-center justify-center font-sans opacity-90 text-sky-400">◈</span>
                                <span className="h-[1em] leading-none flex items-center justify-center font-sans opacity-70 text-yellow-400">◎</span>
                                <span className="h-[1em] leading-none flex items-center justify-center font-sans opacity-50 text-blue-400">⟠</span>
                                <span className="h-[1em] leading-none flex items-center justify-center">{letter}</span>
                            </span>
                            <span className="opacity-0 invisible h-[1em] leading-none flex items-center justify-center pointer-events-none">{letter}</span>
                        </span>
                    ))}
                </div>
            </div>
          </div>

          <div className={`w-full max-w-4xl 2xl:max-w-6xl mx-auto mb-10 md:mb-14 px-4 md:px-0 transition-all duration-1000 transform stagger-2 ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <p className="font-montserrat text-lg sm:text-xl md:text-2xl 2xl:text-3xl text-slate-300 leading-relaxed text-balance mb-6 font-medium">
              {content.heroDesc1}
            </p>
            <p className="font-montserrat text-base sm:text-lg md:text-xl 2xl:text-2xl text-slate-400 leading-relaxed text-balance">
              {content.heroDesc2}
            </p>
          </div>

          <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mb-0 transition-all duration-1000 transform stagger-3 ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <LiquidButton className="w-full sm:w-auto" onClick={onNavigateToLogin}>
              {content.startBtn}
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform drop-shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
            </LiquidButton>
            
            <LiquidButton primary={false} className="w-full sm:w-auto" onClick={onNavigateToSignup}>
              Create free account
            </LiquidButton>
          </div>

        </div>

        <div className={`mt-6 md:mt-8 relative w-full max-w-[90rem] mx-auto transition-all duration-[2000ms] transform px-4 md:px-6 ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-32 opacity-0'}`}>
          <div className="relative bg-gradient-to-b from-white/[0.03] to-transparent backdrop-blur-2xl rounded-[1.5rem] md:rounded-[3rem] border-t border-x border-white/10 p-2 md:p-4 shadow-[0_20px_60px_rgba(0,0,0,0.5)] animate-float [mask-image:radial-gradient(ellipse_100%_100%_at_50%_20%,white_60%,transparent_100%)]">
             <div className="bg-[#05070a]/80 rounded-[1.2rem] md:rounded-[2.5rem] border border-white/5 p-5 sm:p-8 md:p-12 overflow-hidden relative font-montserrat shadow-[inset_0_0_40px_rgba(0,0,0,0.8)]">
                <div className="absolute inset-0 [background-image:linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] [background-size:16px_16px] md:[background-size:32px_32px]"></div>
                <div className="relative z-10">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-8 md:mb-12 border-b border-white/10 pb-6">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                        <div className="text-[8px] md:text-xs font-extrabold text-slate-400 tracking-[0.3em] font-montserrat">LIVE_DATA_STREAM</div>
                      </div>
                      <div className="text-xl sm:text-3xl md:text-5xl font-bold tracking-tighter font-poppins text-white transition-opacity duration-300" key={pairIndex}>
                        {exchangePairs[pairIndex]}
                      </div>
                    </div>
                    <div className="text-left sm:text-right">
                      <div className="text-[8px] md:text-xs font-extrabold text-[#b829ff] tracking-[0.3em] mb-2 font-montserrat">SESSION_PROFIT</div>
                      <div className="text-2xl sm:text-4xl md:text-6xl font-black text-[#b829ff] font-poppins drop-shadow-[0_0_15px_rgba(184,41,255,0.4)] tracking-tighter">
                        +${profit.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="col-span-1 bg-[#0a0c10]/50 rounded-2xl border border-white/5 p-4 md:p-6 h-48 md:h-64 flex flex-col">
                      <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold font-montserrat mb-4 flex justify-between items-center">
                        {content.recentExec} <Activity className="w-3 h-3 text-[#b829ff]" />
                      </div>
                      <div className="flex-1 overflow-hidden relative">
                        <div className="absolute inset-0 flex flex-col gap-3">
                          {trades.map((trade, idx) => (
                            <div key={trade.id} className="flex justify-between items-center text-xs md:text-sm font-mono border-b border-white/5 pb-2 animate-float-entry">
                              <span className="text-white">{trade.pair}</span>
                              <span className="text-emerald-400 font-bold">{trade.gap}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="col-span-1 lg:col-span-2 bg-[#0a0c10]/50 rounded-2xl border border-white/5 p-4 md:p-6 h-48 md:h-64 relative overflow-hidden flex flex-col justify-end">
                      <div className="absolute top-4 left-4 text-[10px] uppercase tracking-widest text-slate-500 font-bold font-montserrat z-20">
                        {content.globalRadar}
                      </div>
                      <div className="relative w-full h-[80%] flex items-end gap-[2px] z-10">
                        {bars.map((height, i) => {
                          const animDuration = 0.8 + (Math.random() * 1.5);
                          return (
                            <div 
                              key={i} 
                              className="flex-1 bg-gradient-to-t from-[#3e0074] to-[#b829ff] rounded-t-sm opacity-80"
                              style={{ 
                                height: `${height}%`,
                                animation: `bar-pulse ${animDuration}s infinite alternate ease-in-out`
                              }}
                            ></div>
                          );
                        })}
                      </div>
                      <div className="absolute top-0 bottom-0 w-[2px] bg-white shadow-[0_0_20px_4px_rgba(255,255,255,0.8)] z-20 animate-scan-laser">
                        <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-white/20 to-transparent"></div>
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30 mix-blend-screen">
                        <div className="px-6 py-2 rounded-full border border-emerald-500/50 bg-emerald-500/10 text-emerald-400 text-sm font-bold font-mono tracking-widest opacity-0 animate-pulse-slow">
                          SPREAD DETECTED
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </main>

      <section className="relative py-16 md:py-24 px-4 md:px-6 z-10 overflow-hidden">
        <div className="max-w-[100rem] mx-auto">
          {/* Section Header: Title and Text on Top */}
          <div className="w-full text-center mx-auto mb-16 lg:mb-24 px-4">
              <h2 className="font-poppins text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 md:mb-8 leading-[1.1] tracking-tight">
                {content.whyTitle} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-pink-500 to-[#b829ff]">{content.whyTitleHighlight}</span>
              </h2>
              
              <div className="flex justify-center">
                  <div className="text-center inline-block max-w-4xl">
                      <p className="font-montserrat text-slate-400 text-lg md:text-xl lg:text-2xl leading-relaxed">
                        {content.whySubtitle} <br/>
                        <span className="text-white font-bold">{content.whySubtitle2}</span>
                      </p>
                  </div>
              </div>
          </div>

          {/* 2-Column Grid Layout for Desktop, 1-Column Stack for Mobile */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] xl:grid-cols-[1fr_1.2fr] gap-10 lg:gap-16 xl:gap-24 items-stretch lg:py-4">
            
            {/* Column 1: Center Image in "Tablet Frame" */}
            <div className="relative w-full max-w-[320px] sm:max-w-lg lg:max-w-none mx-auto h-[450px] lg:h-full min-h-[450px] xl:min-h-[650px] flex-shrink-0 my-6 lg:my-0 order-2 lg:order-1">
                {/* Subtle Ambient Glow */}
                <div className="absolute inset-0 bg-[#b829ff]/10 blur-[60px] rounded-[3rem] -z-10"></div>
                
                {/* Premium Device Frame */}
                <div className="absolute inset-0 rounded-[2rem] md:rounded-[2.5rem] bg-[#000] border-[3px] md:border-[6px] border-[#1a1c25] shadow-[0_40px_80px_rgba(0,0,0,0.8),inset_0_0_0_1px_rgba(255,255,255,0.05),0_0_0_1px_rgba(255,255,255,0.1)] overflow-hidden group flex flex-col p-1 md:p-1.5 z-10">
                    
                    {/* Simulated Camera Notch array */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 h-3 md:h-4 w-16 md:w-20 bg-[#1a1c25] rounded-b-xl flex items-center justify-center gap-2 z-30 shadow-md">
                        <div className="w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-slate-800 shadow-inner"></div>
                        <div className="w-0.5 md:w-1 h-0.5 md:h-1 rounded-full bg-[#111]"></div>
                    </div>
                    
                    {/* The Screen / Image Area */}
                    <div className="relative w-full h-full rounded-[1.5rem] md:rounded-[2rem] overflow-hidden bg-[#05070a]">
                        <video 
                            src="/14599279_1080_1920_25fps.mp4" 
                            autoPlay 
                            loop 
                            muted 
                            playsInline
                            className="absolute inset-0 w-full h-full object-cover scale-[1.03] group-hover:scale-100 transition-transform duration-[5s] ease-out select-none" 
                        />
                        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#05070a] to-transparent pointer-events-none"></div>
                        {/* Screen Glare Highlight */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent pointer-events-none rounded-[1.5rem] md:rounded-[2rem]"></div>
                        <div className="absolute inset-0 ring-1 ring-white/10 ring-inset rounded-[1.5rem] md:rounded-[2rem] pointer-events-none"></div>
                    </div>
                </div>
            </div>

            {/* Column 2: Stacked Feature Cards + Quote Block */}
            <div className="w-full h-full flex flex-col gap-6 lg:gap-8 z-20 py-2 order-1 lg:order-2">
                <div className="flex flex-col gap-4">
                    {[
                        { 
                            icon: <Clock className="w-6 h-6 text-pink-500 group-hover:text-pink-400 transition-colors"/>, 
                            title: content.card3Title, 
                            desc: content.card3Desc, 
                            customClass: "border-pink-500/60 shadow-[0_0_30px_rgba(236,72,153,0.2)] bg-gradient-to-r from-pink-500/10 to-[#0a0c10]/80",
                            active: true
                        },
                        { 
                            icon: <BrainCircuit className="w-6 h-6 text-[#b829ff] group-hover:text-purple-400 transition-colors"/>, 
                            title: content.card2Title, 
                            desc: content.card2Desc, 
                            customClass: "border-[#b829ff]/40 hover:border-[#b829ff]/60 shadow-[0_0_20px_rgba(184,41,255,0.15)] hover:shadow-[0_0_30px_rgba(184,41,255,0.25)] bg-[#0a0c10]/80",
                            active: false
                        },
                        { 
                            icon: <Activity className="w-6 h-6 text-cyan-500 group-hover:text-cyan-400 transition-colors"/>, 
                            title: content.card1Title, 
                            desc: content.card1Desc, 
                            customClass: "border-cyan-500/40 hover:border-cyan-500/60 shadow-[0_0_20px_rgba(6,182,212,0.15)] hover:shadow-[0_0_30px_rgba(6,182,212,0.25)] bg-[#0a0c10]/80",
                            active: false
                        },
                        { 
                            icon: <Zap className="w-6 h-6 text-indigo-500 group-hover:text-indigo-400 transition-colors"/>, 
                            title: content.card4Title, 
                            desc: content.card4Desc, 
                            customClass: "border-indigo-500/40 hover:border-indigo-500/60 shadow-[0_0_20px_rgba(99,102,241,0.15)] hover:shadow-[0_0_30px_rgba(99,102,241,0.25)] bg-[#0a0c10]/80",
                            active: false
                        }
                    ].map((feature, idx) => (
                        <div key={idx} className={`group backdrop-blur-xl border rounded-[1.5rem] md:rounded-[1.75rem] p-5 lg:p-6 flex items-center gap-5 transition-all duration-300 w-full hover:-translate-y-1 ${feature.customClass}`}>
                            <div className="flex-shrink-0 flex items-center justify-center">
                                {feature.icon}
                            </div>
                            <div className="pr-2">
                                <h4 className={`font-poppins font-bold text-lg md:text-xl mb-1 tracking-tight ${feature.active ? 'text-pink-400' : 'text-white group-hover:text-gray-200'}`}>{feature.title}</h4>
                                <p className="font-montserrat text-slate-400 text-sm md:text-base leading-relaxed">{feature.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
                
                {/* Quote Box dynamically anchored to the bottom */}
                <div className="p-6 md:p-8 rounded-2xl md:rounded-[2rem] bg-[#0a0c10] border border-white/5 shadow-[0_20px_40px_rgba(0,0,0,0.5)] relative overflow-hidden group hover:border-[#b829ff]/20 transition-colors duration-500 hidden sm:block mt-auto border-t-[3px] border-t-[#b829ff]/30">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#b829ff]/5 to-transparent pointer-events-none"></div>
                    <p className="font-montserrat text-base md:text-lg lg:text-xl text-slate-400 leading-relaxed relative z-10">
                       {content.whyQuote}
                       <span className="block mt-4 text-[#b829ff] font-black font-poppins text-xl md:text-2xl lg:text-2xl tracking-tight">{content.whyQuoteHighlight}</span>
                    </p>
                </div>
            </div>

          </div>
        </div>
      </section>

      <section className="relative py-16 md:py-24 px-4 md:px-6 z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#3e0074]/20 rounded-full blur-[120px] pointer-events-none -z-10"></div>
        
        <div className="max-w-[100rem] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
                
                {/* Visual Diagram - Responsive Fix */}
                <div className="order-2 lg:order-2 relative flex items-center justify-center lg:justify-center">
                    <div className="relative w-full max-w-2xl">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-gradient-to-b from-[#3e0074]/30 to-transparent rounded-full blur-[80px] -z-10"></div>

                        <div className="bg-[#0a0c10]/90 border border-white/10 rounded-[2.5rem] p-8 md:p-12 backdrop-blur-xl shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#b829ff] to-transparent opacity-50 animate-scan-laser"></div>

                            <div className="flex flex-col gap-8">
                                <div className="flex flex-col md:flex-row items-stretch justify-between gap-6">
                                    <div className="flex-1 bg-[#1a0b2e]/50 border border-red-500/30 rounded-2xl p-6 relative group hover:bg-[#1a0b2e] transition-colors">
                                        <div className="absolute -top-3 left-6 bg-[#0a0c10] border border-red-500/30 text-red-400 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                            {content.step1}
                                        </div>
                                        <div className="text-slate-400 text-xs font-bold mb-1 mt-2">{content.exchangeA}</div>
                                        <div className="text-white font-bold text-2xl mb-1">BTC</div>
                                        <div className="text-red-400 font-mono text-3xl font-bold">$40,120</div>
                                    </div>

                                    <div className="flex items-center justify-center z-10 py-4 md:py-0">
                                        <div className="w-12 h-12 rounded-full bg-[#b829ff] flex items-center justify-center shadow-[0_0_20px_rgba(184,41,255,0.6)] animate-pulse">
                                            <Zap className="w-6 h-6 text-white fill-white" />
                                        </div>
                                    </div>

                                    <div className="flex-1 bg-[#1a0b2e]/50 border border-emerald-500/30 rounded-2xl p-6 relative group hover:bg-[#1a0b2e] transition-colors md:text-right">
                                        <div className="absolute -top-3 right-6 bg-[#0a0c10] border border-emerald-500/30 text-emerald-400 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                            {content.step2}
                                        </div>
                                        <div className="text-slate-400 text-xs font-bold mb-1 mt-2">{content.exchangeB}</div>
                                        <div className="text-white font-bold text-2xl mb-1">BTC</div>
                                        <div className="text-emerald-400 font-mono text-3xl font-bold">$40,260</div>
                                    </div>
                                </div>

                                <div className="relative h-20 w-full hidden md:block">
                                     <div className="absolute inset-0 flex items-center justify-center"></div>
                                     <svg className="absolute inset-0 w-full h-full" overflow="visible">
                                        <path d="M 120 0 V 25 Q 120 50 170 50 H 450" fill="none" stroke="url(#gradient-line-big)" strokeWidth="2" strokeDasharray="6 6" className="opacity-40" />
                                        <defs>
                                            <linearGradient id="gradient-line-big" x1="0%" y1="0%" x2="100%" y2="0%">
                                                <stop offset="0%" stopColor="rgba(255,255,255,0.1)" />
                                                <stop offset="50%" stopColor="rgba(184,41,255,0.6)" />
                                                <stop offset="100%" stopColor="rgba(255,255,255,0.1)" />
                                            </linearGradient>
                                        </defs>
                                     </svg>
                                     <div className="absolute top-[50px] left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#0a0c10] border border-[#b829ff] text-[#b829ff] text-xs font-bold px-4 py-1.5 rounded-full shadow-[0_0_15px_rgba(184,41,255,0.5)] z-20 whitespace-nowrap uppercase tracking-widest">
                                        {content.gapExecuted}
                                     </div>
                                </div>
                                
                                {/* Mobile Vertical Connector */}
                                <div className="relative h-16 w-full flex items-center justify-center md:hidden">
                                    <div className="h-full w-[2px] bg-gradient-to-b from-white/10 via-[#b829ff] to-white/10"></div>
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#0a0c10] border border-[#b829ff] text-[#b829ff] text-[10px] font-bold px-3 py-1 rounded-full shadow-[0_0_15px_rgba(184,41,255,0.5)] z-20 whitespace-nowrap uppercase tracking-widest">
                                        {content.gapExecuted}
                                     </div>
                                </div>

                                <div className="bg-gradient-to-r from-[#0a0c10] via-[#1a0b2e] to-[#0a0c10] border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between relative overflow-hidden group gap-4 md:gap-0">
                                    <div className="absolute inset-0 bg-emerald-500/5 group-hover:bg-emerald-500/10 transition-colors"></div>
                                    <div className="relative z-10 flex items-center gap-5 w-full md:w-auto">
                                        <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
                                            <DollarSign className="w-8 h-8 text-emerald-400" />
                                        </div>
                                        <div>
                                            <div className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-1">{content.step3}</div>
                                            <div className="text-white font-bold text-2xl">{content.netGain}</div>
                                        </div>
                                    </div>
                                    <div className="relative z-10 text-right w-full md:w-auto">
                                        <div className="text-4xl md:text-5xl font-black text-emerald-400 font-poppins drop-shadow-[0_0_15px_rgba(52,211,153,0.4)]">
                                            +$140
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>

                <div className="order-1 lg:order-1 lg:pr-12">
                     <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold tracking-widest text-[#b829ff] mb-6 font-montserrat">
                        <Zap className="w-3 h-3" />
                        {content.mechanism}
                     </div>
                     <h2 className="font-poppins text-4xl md:text-5xl lg:text-6xl font-black text-white mb-8 leading-[1.1] tracking-tight">
                        {content.arbTitle1} <br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#b829ff] to-white">{content.arbTitle2}</span>
                     </h2>

                     <div className="space-y-6 font-montserrat text-slate-400 text-sm md:text-base leading-relaxed">
                        <p>
                            <strong className="text-white">{content.arbDesc1}</strong> {content.arbDesc1b}
                        </p>
                        
                        <div className="pl-6 border-l-2 border-[#b829ff]/30">
                            <p className="italic text-slate-400 mb-2">{content.arbExample}</p>
                            <ul className="space-y-2 font-mono text-sm md:text-base">
                                <li className="flex items-center gap-3">
                                    <span className="w-2 h-2 rounded-full bg-red-500"></span>
                                    <span>{content.exA} <span className="text-white font-bold">$40,120</span></span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                                    <span>{content.exB} <span className="text-white font-bold">$40,260</span></span>
                                </li>
                            </ul>
                        </div>

                        <p>
                             {content.arbDesc2} <span className="text-[#b829ff] font-bold">{content.arbDesc2b}</span>
                        </p>

                        <p className="text-sm text-slate-500 mt-8 pt-8 border-t border-white/10">
                            {content.arbNote}
                        </p>
                     </div>
                </div>

            </div>
        </div>
      </section>
      {/* Global Activity Stream */}
      <section className="py-16 md:py-24 relative z-10 px-4 md:px-6">
        <div className="max-w-[100rem] mx-auto">
          
          <div className="text-center max-w-4xl mx-auto mb-16">
             <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold tracking-widest text-[#b829ff] mb-6 font-montserrat uppercase shadow-sm shadow-[#b829ff]/10">
                 Live Network Data
             </div>
             <h2 className="font-poppins text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4 leading-tight tracking-tight">
                Platform Scale & <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-pink-500 to-[#b829ff]">Performance</span>
             </h2>
             <p className="font-montserrat text-slate-400 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
                Real-time performance metrics powered by our decentralized algorithmic architecture framework.
             </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            <div className="bg-[#0a0c10]/60 backdrop-blur-xl border border-[#b829ff]/20 rounded-[2rem] p-8 hover:-translate-y-1 transition-all duration-300">
              <div className="text-[#b829ff] text-sm font-bold uppercase tracking-widest mb-2 font-montserrat">Active Global Users</div>
              <div className="text-4xl lg:text-5xl font-black text-white font-poppins mb-1">14,284</div>
              <div className="text-emerald-400 text-xs font-bold">+245 joined today</div>
            </div>
            <div className="bg-[#0a0c10]/60 backdrop-blur-xl border border-white/10 hover:border-[#b829ff]/40 rounded-[2rem] p-8 hover:-translate-y-1 transition-all duration-300">
              <div className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-2 font-montserrat">Total Yield Distributed</div>
              <div className="text-4xl lg:text-5xl font-black text-white font-poppins mb-1">$2.4M</div>
              <div className="text-emerald-400 text-xs font-bold">Successfully withdrawn</div>
            </div>
            <div className="bg-[#0a0c10]/60 backdrop-blur-xl border border-white/10 hover:border-[#b829ff]/40 rounded-[2rem] p-8 hover:-translate-y-1 transition-all duration-300">
              <div className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-2 font-montserrat">Active Arbitrage Nodes</div>
              <div className="text-4xl lg:text-5xl font-black text-white font-poppins mb-1">8,401</div>
              <div className="text-emerald-400 text-xs font-bold">Currently scanning exchanges</div>
            </div>
            <div className="bg-[#0a0c10]/60 backdrop-blur-xl border border-white/10 hover:border-[#b829ff]/40 rounded-[2rem] p-8 hover:-translate-y-1 transition-all duration-300">
              <div className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-2 font-montserrat">Total Trades Executed</div>
              <div className="text-4xl lg:text-5xl font-black text-white font-poppins mb-1">1.2M+</div>
              <div className="text-emerald-400 text-xs font-bold">Across 18+ global exchanges</div>
            </div>
          </div>
        </div>
      </section>

      {/* Moving Testimonials - Replaced with infinite marquee */}
      <section className="py-16 md:py-24 relative overflow-hidden bg-[#05070a]/50">
          <div className="absolute inset-0 bg-gradient-to-b from-[#b829ff]/5 to-transparent pointer-events-none"></div>
          <div className="max-w-[100rem] mx-auto px-4 md:px-6 mb-16 relative z-10 text-center">
            <h2 className="font-poppins text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 md:mb-8 leading-[1.1] tracking-tight">
                {content.testimonialTitle} <span className="text-[#b829ff]">{content.testimonialTitleHighlight}</span>
            </h2>
            <p className="font-montserrat text-slate-400 text-lg md:text-xl lg:text-2xl leading-relaxed max-w-3xl mx-auto">
                {content.testimonialDesc}
            </p>
          </div>

          <div className="relative flex flex-col gap-6 overflow-hidden max-w-[120rem] mx-auto w-full group">
            <div className="absolute left-0 top-0 bottom-0 w-32 md:w-64 bg-gradient-to-r from-[#05070a] to-transparent z-10 pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-32 md:w-64 bg-gradient-to-l from-[#05070a] to-transparent z-10 pointer-events-none"></div>
            
            <div className="flex w-max relative">
              <div className="flex gap-6 px-3 animate-marquee-scroll group-hover:[animation-play-state:paused] w-max">
                  {testimonials.map((review, idx) => (
                      <ReviewCard key={`row1-${idx}`} review={review} />
                  ))}
                  {testimonials.map((review, idx) => (
                      <ReviewCard key={`row1-clone-${idx}`} review={review} />
                  ))}
                   {testimonials.map((review, idx) => (
                      <ReviewCard key={`row1-clone2-${idx}`} review={review} />
                  ))}
              </div>
            </div>

            <div className="flex w-max relative mt-4">
              <div className="flex gap-6 px-3 animate-marquee-scroll-reverse group-hover:[animation-play-state:paused] w-max">
                  {[...testimonials].reverse().map((review, idx) => (
                      <ReviewCard key={`row2-${idx}`} review={review} />
                  ))}
                   {[...testimonials].reverse().map((review, idx) => (
                      <ReviewCard key={`row2-clone-${idx}`} review={review} />
                  ))}
                  {[...testimonials].reverse().map((review, idx) => (
                      <ReviewCard key={`row2-clone2-${idx}`} review={review} />
                  ))}
              </div>
            </div>
          </div>
      </section>

      {/* FAQ Section */}
      <section className="relative py-16 md:py-24 px-4 md:px-6">
        <div className="w-full max-w-4xl lg:max-w-5xl mx-auto">
          <div className="text-center mb-16 lg:mb-24">
            <h2 className="font-poppins text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 md:mb-8 leading-[1.1] tracking-tight">
              {content.faqTitle} <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#b829ff] to-white">{content.faqTitleHighlight}</span>
            </h2>
          </div>

          <div className="bg-[#0a0c10]/80 rounded-[2rem] border border-white/10 p-4 md:p-8 shadow-[0_20px_40px_rgba(0,0,0,0.5)] backdrop-blur-md">
            {faqs.map((faq, idx) => (
              <FAQItem 
                key={idx}
                question={faq.question}
                answer={faq.answer}
                isOpen={openFAQ === idx}
                onClick={() => setOpenFAQ(openFAQ === idx ? -1 : idx)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="relative py-16 md:py-24 px-4 md:px-6 z-10 overflow-hidden bg-[#05070a]/30">
        <div className="w-full max-w-[100rem] mx-auto">
          <div className="text-center mb-16 lg:mb-24">
            <h2 className="font-poppins text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 md:mb-8 leading-[1.1] tracking-tight">
              Latest <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-[#b829ff]">Intelligence</span>
            </h2>
            <p className="font-montserrat text-slate-400 text-lg md:text-xl lg:text-2xl leading-relaxed max-w-3xl mx-auto">
              Insights, updates, and deep dives into algorithmic trading strategies from our research team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                id: 1,
                title: "How HFT Arbitrage Outperforms Traditional Holding",
                snippet: "Dive into the mathematical models that allow our systems to capture micro-profits regardless of market direction.",
                tag: "Research",
                date: "Oct 24, 2026",
                image: "/blog_hft_arbitrage.png",
                color: "from-pink-500",
                glow: "shadow-[0_0_20px_rgba(236,72,153,0.15)]"
              },
              {
                id: 2,
                title: "Bittronexa V2.4 Engine Update: Institutional Speed",
                snippet: "We've reduced execution latency by an additional 12ms across major Asian exchanges.",
                tag: "Update",
                date: "Oct 20, 2026",
                image: "/blog_engine_update.png",
                color: "from-[#b829ff]",
                glow: "shadow-[0_0_20px_rgba(184,41,255,0.15)]"
              },
              {
                id: 3,
                title: "Managing Risk in Flash Crashes",
                snippet: "Why our bots pause execution during extreme order-book depletion to protect your capital.",
                tag: "Education",
                date: "Oct 15, 2026",
                image: "/blog_risk_management.png",
                color: "from-cyan-500",
                glow: "shadow-[0_0_20px_rgba(6,182,212,0.15)]"
              }
            ].map((post) => (
              <div key={post.id} className={`bg-[#0a0c10]/80 rounded-3xl border border-white/5 flex flex-col group hover:-translate-y-2 transition-all duration-300 ${post.glow} hover:border-white/20 backdrop-blur-xl overflow-hidden`}>
                <div className="w-full h-48 sm:h-56 relative overflow-hidden">
                   <div className="absolute inset-0 bg-[#b829ff]/10 group-hover:bg-transparent transition-colors z-10 pointer-events-none"></div>
                   <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-6 md:p-8 flex flex-col flex-1">
                  <div className="flex justify-between items-center mb-6">
                    <div className={`text-xs font-bold uppercase tracking-widest font-montserrat text-transparent bg-clip-text bg-gradient-to-r ${post.color} to-white`}>
                    {post.tag}
                  </div>
                  <div className="text-xs text-slate-500 font-mono">
                    {post.date}
                  </div>
                </div>
                
                <h3 className="font-poppins font-bold text-xl md:text-2xl text-white mb-4 leading-tight group-hover:text-blue-200 transition-colors">
                  {post.title}
                </h3>
                
                <p className="font-montserrat text-slate-400 text-sm md:text-base leading-relaxed mb-8 flex-1">
                  {post.snippet}
                </p>
                
                  <div className="mt-auto">
                     <button className="flex items-center gap-2 text-sm font-bold text-white group-hover:text-[#b829ff] transition-colors uppercase tracking-widest font-montserrat">
                       Read Article <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                     </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      </>
      ) : (
        <ContentPage pageId={subPage} />
      )}

      {/* Call to Action Footer */}
      {(!subPage || subPage === 'home') && (
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,#3e0074_0%,transparent_70%)] opacity-30 pointer-events-none"></div>
          <div className="max-w-[100rem] mx-auto px-4 md:px-6 py-24 relative z-10 text-center">
              <h2 className="font-poppins text-4xl sm:text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter">
                  {content.ctaTitle} <br className="hidden md:block"/>
                  <span className="text-[#b829ff]">{content.ctaTitleHighlight}</span>
              </h2>
              <p className="font-montserrat text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
                  {content.ctaDesc}
              </p>
              <LiquidButton className="mx-auto text-lg px-12 py-5 shadow-[0_0_30px_rgba(184,41,255,0.4)]" onClick={onNavigateToSignup}>
                  {content.ctaBtn}
              </LiquidButton>
          </div>
        </section>
      )}
      
      {/* Footer Real */}
      <section className="relative overflow-hidden">
        <div className="max-w-[100rem] mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 font-montserrat text-slate-400 text-sm md:text-base mb-0 bg-[#0a0c10]/60 backdrop-blur-xl border border-white/10 pt-16 px-8 rounded-[2rem] md:rounded-t-[3rem] md:rounded-b-none pb-12">
                <div className="col-span-1 md:col-span-1">
                    <div className="flex items-center gap-2 mb-6">
                        <div className="w-8 h-8 md:w-10 md:h-10 bg-[#3e0074] border border-[#b829ff]/50 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(184,41,255,0.4)]">
                            <Cpu className="text-white w-4 h-4 md:w-5 md:h-5" />
                        </div>
                        <span className="text-lg md:text-xl font-extrabold tracking-tighter font-poppins text-white">BITTRONEXA</span>
                    </div>
                    <p className="mb-6 leading-relaxed">
                       {content.footerDesc}
                    </p>
                </div>
                <div>
                   <h4 className="text-white font-bold font-poppins text-lg mb-6">Company</h4>
                   <ul className="space-y-4 flex flex-col items-start">
                       <li><button type="button" onClick={() => onNavigateToPage('about')} className="hover:text-[#b829ff] transition-colors text-left">About Us</button></li>
                       <li><button type="button" onClick={() => onNavigateToPage('contact')} className="hover:text-[#b829ff] transition-colors text-left">Contact Support</button></li>
                   </ul>
                </div>
                <div>
                   <h4 className="text-white font-bold font-poppins text-lg mb-6">Legal</h4>
                   <ul className="space-y-4 flex flex-col items-start">
                       <li><button type="button" onClick={() => onNavigateToPage('terms')} className="hover:text-[#b829ff] transition-colors text-left">Terms of Service</button></li>
                       <li><button type="button" onClick={() => onNavigateToPage('privacy')} className="hover:text-[#b829ff] transition-colors text-left">Privacy Policy</button></li>
                       <li><button type="button" onClick={() => onNavigateToPage('risk')} className="text-yellow-500 font-bold hover:text-yellow-400 transition-colors text-left flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-pulse"></div>Risk Disclaimer</button></li>
                   </ul>
                </div>
                <div>
                    <h4 className="text-white font-bold font-poppins text-lg mb-6">{content.footerCommunity}</h4>
                    <div className="flex gap-4">
                        <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#b829ff] hover:text-white transition-all text-slate-400">
                             <Twitter className="w-4 h-4" />
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#b829ff] hover:text-white transition-all text-slate-400">
                             <MessageSquare className="w-4 h-4" />
                        </a>
                        <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#b829ff] hover:text-white transition-all text-slate-400">
                             <Server className="w-4 h-4" />
                        </a>
                    </div>
                </div>
            </div>
            <div className="text-center font-montserrat text-xs text-slate-600 pt-8 border-t border-white/5 space-y-4">
                <p className="max-w-3xl mx-auto italic font-medium">
                    "Bittronexa is a technology platform. We do not hold user funds. 
                    All trading activities are executed through user-controlled exchange accounts."
                </p>
                <p className="opacity-60 max-w-3xl mx-auto lowercase leading-relaxed text-[10px]">
                    by using this platform, you acknowledge the risks associated with cryptocurrency markets and agree to make informed decisions.
                </p>
                <div className="pt-4">© {new Date().getFullYear()} Bittronexa. All rights reserved.</div>
            </div>
        </div>
      </section>
    </div>
  );
}

// ─── App Router ───────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState('landing');
  const [authView, setAuthView] = useState('login');
  const [loggedInUser, setLoggedInUser] = useState(null);

  if (page === 'auth') {
    return (
      <LoginPage
        initialView={authView}
        onNavigateToLanding={() => setPage('landing')}
        onLoginSuccess={(username) => {
          setLoggedInUser(username);
          setPage('dashboard');
        }}
      />
    );
  }

  if (page === 'dashboard') {
    return (
      <Dashboard
        user={loggedInUser}
        onLogout={() => {
          setLoggedInUser(null);
          setPage('landing');
        }}
      />
    );
  }

  return (
    <LandingPage 
      onNavigateToLogin={() => { setAuthView('login'); setPage('auth'); }} 
      onNavigateToSignup={() => { setAuthView('signup'); setPage('auth'); }} 
      subPage={page === 'landing' ? null : page}
      onNavigateToPage={setPage}
    />
  );
}
