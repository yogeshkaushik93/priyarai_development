import React, { useState, useEffect, useRef } from 'react';
import {
  Cpu, Activity, BarChart3, Zap, TrendingUp, DollarSign,
  Shield, LogOut, Bell, Settings, ChevronRight, RefreshCw, 
  CheckCircle2, Users, Network, Wallet, Gift, Menu, X, ArrowUpRight, ArrowDownRight, CreditCard
} from 'lucide-react';

// Neural Background - same as login page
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
      particles.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, vx: (Math.random() - 0.5) * 0.8, vy: (Math.random() - 0.5) * 0.8, radius: Math.random() * 2 + 0.5 });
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

const StatCard = ({ icon: Icon, label, value, sub, color = '#b829ff' }) => (
  <div className="bg-[#0a0c10]/60 backdrop-blur-xl border border-white/10 rounded-[2rem] p-6 hover:border-[#b829ff]/40 transition-all group">
    <div className="flex items-start justify-between mb-4">
      <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: `${color}18`, border: `1px solid ${color}30` }}>
        <Icon className="w-6 h-6" style={{ color }} />
      </div>
    </div>
    <div className="font-poppins text-3xl font-black text-white mb-1">{value}</div>
    <div className="font-montserrat text-sm text-slate-400">{label}</div>
    {sub && <div className="font-montserrat text-xs text-emerald-400 mt-1">{sub}</div>}
  </div>
);

export default function Dashboard({ user = 'admin', onLogout }) {
  const [loaded, setLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // Dashboard Stats
  const [profit, setProfit] = useState(12847.35);
  const [trades, setTrades] = useState(1284);
  const [winRate] = useState(94.2);
  const [liveActivity, setLiveActivity] = useState([
    { pair: 'BTC/USDT', exchange: 'BINANCE → KRAKEN', gap: '+0.42%', profit: '+$18.40' },
    { pair: 'ETH/USDT', exchange: 'COINBASE → OKX', gap: '+0.65%', profit: '+$24.10' },
    { pair: 'SOL/USDT', exchange: 'HUOBI → KUCOIN', gap: '+0.81%', profit: '+$31.50' },
  ]);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
    const profitInterval = setInterval(() => setProfit(p => p + Math.random() * 3.5), 2800);
    const tradeInterval = setInterval(() => {
      setTrades(t => t + 1);
      const pairs = ['BTC', 'ETH', 'SOL', 'AVAX', 'LINK', 'XRP'];
      const exchanges = ['BINANCE → KRAKEN', 'COINBASE → OKX', 'HUOBI → KUCOIN', 'BITSTAMP → BINANCE'];
      const newActivity = {
        pair: `${pairs[Math.floor(Math.random() * pairs.length)]}/USDT`,
        exchange: exchanges[Math.floor(Math.random() * exchanges.length)],
        gap: `+${(Math.random() * 1.5 + 0.1).toFixed(2)}%`,
        profit: `+$${(Math.random() * 45 + 5).toFixed(2)}`,
      };
      setLiveActivity(prev => [newActivity, ...prev].slice(0, 6));
    }, 2200);
    return () => { clearInterval(profitInterval); clearInterval(tradeInterval); };
  }, []);

  const navItems = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'trading', label: 'Live Trading', icon: Activity },
    { id: 'network', label: 'My Network', icon: Network },
    { id: 'income', label: 'Income & Rewards', icon: DollarSign },
    { id: 'wallet', label: 'Wallet', icon: Wallet },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen text-slate-100 relative overflow-hidden bg-[#05070a] flex">
      <style>{`
        .font-poppins { font-family: 'Poppins', sans-serif; }
        .font-montserrat { font-family: 'Montserrat', sans-serif; }
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&family=Poppins:wght@400;500;600;700;800;900&display=swap');
        .bg-grid-pattern {
          background-image: linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px);
          background-size: 32px 32px;
        }
        @keyframes slide-in { from { opacity:0; transform:translateY(-8px); } to { opacity:1; transform:translateY(0); } }
        .animate-slide-in { animation: slide-in 0.4s ease-out forwards; }
        .custom-scroll::-webkit-scrollbar { width:6px; }
        .custom-scroll::-webkit-scrollbar-track { background:transparent; }
        .custom-scroll::-webkit-scrollbar-thumb { background:rgba(255,255,255,0.1); border-radius:10px; }
        .custom-scroll::-webkit-scrollbar-thumb:hover { background:rgba(184,41,255,0.5); }
      `}</style>

      <NeuralBackground />
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none -z-10 mix-blend-screen" />

      {/* Sidebar Navigation */}
      <aside className={`fixed lg:relative z-50 w-72 h-screen transition-transform duration-500 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="h-full bg-[#0a0c10]/80 backdrop-blur-2xl border-r border-white/10 flex flex-col pt-8 pb-6 px-6">
          <div className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-2 group cursor-pointer">
              <div className="w-10 h-10 bg-[#3e0074] border border-[#b829ff]/50 rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(184,41,255,0.4)]">
                <Cpu className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-extrabold tracking-tighter font-poppins">BITTRONEXA</span>
            </div>
            <button className="lg:hidden text-slate-400 hover:text-white" onClick={() => setIsSidebarOpen(false)}>
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex items-center gap-3 bg-white/5 border border-white/10 p-4 rounded-2xl mb-8">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#3e0074] to-[#b829ff] flex items-center justify-center text-lg font-bold text-white font-poppins shadow-[0_0_15px_rgba(184,41,255,0.3)]">
              {user?.[0]?.toUpperCase() ?? 'A'}
            </div>
            <div>
              <div className="text-xs text-slate-400 font-montserrat uppercase tracking-widest">Welcome back</div>
              <div className="text-white font-bold font-poppins capitalize">{user}</div>
            </div>
          </div>

          <nav className="flex-1 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => { setActiveTab(item.id); setIsSidebarOpen(false); }}
                className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl text-sm font-bold font-montserrat transition-all ${activeTab === item.id ? 'bg-gradient-to-r from-[#b829ff]/20 to-transparent border border-[#b829ff]/30 text-white shadow-[inset_4px_0_0_0_#b829ff]' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
              >
                <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-[#b829ff]' : ''}`} />
                {item.label}
              </button>
            ))}
          </nav>

          <div className="mt-auto">
            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-4 mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                <span className="text-xs font-bold text-emerald-400 font-montserrat uppercase tracking-widest">Bot Active</span>
              </div>
              <Zap className="w-4 h-4 text-emerald-400" />
            </div>
            <button onClick={onLogout} className="w-full flex items-center justify-center gap-2 px-4 py-4 rounded-2xl border border-red-500/20 text-red-400 hover:bg-red-500/10 transition-all font-bold font-montserrat">
              <LogOut className="w-5 h-5" /> Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 h-screen overflow-y-auto custom-scroll relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[#b829ff]/5 to-transparent pointer-events-none" />
        
        {/* Mobile Header */}
        <div className="lg:hidden flex items-center justify-between p-4 bg-[#0a0c10]/80 backdrop-blur-xl border-b border-white/10 sticky top-0 z-40">
           <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#3e0074] border border-[#b829ff]/50 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(184,41,255,0.4)]">
                <Cpu className="text-white w-5 h-5" />
              </div>
              <span className="text-lg font-extrabold tracking-tighter font-poppins">BITTRONEXA</span>
            </div>
            <button onClick={() => setIsSidebarOpen(true)} className="p-2 border border-white/10 rounded-lg bg-white/5 text-white">
              <Menu className="w-6 h-6" />
            </button>
        </div>

        <div className="p-6 md:p-10 max-w-7xl mx-auto">
          
          {/* Header Area */}
          <div className={`mb-10 transition-all duration-1000 transform ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <div className="bg-[#0a0c10]/60 backdrop-blur-xl border border-white/10 rounded-[2rem] p-6 md:p-10 relative overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
              <div className="absolute top-0 right-0 w-96 h-96 bg-[radial-gradient(circle_at_top_right,#b829ff_0%,transparent_60%)] opacity-10 pointer-events-none" />
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                <div>
                  <h1 className="font-poppins text-3xl md:text-5xl font-black text-white mb-2 tracking-tight">
                    {navItems.find(item => item.id === activeTab)?.label}
                  </h1>
                  <p className="font-montserrat text-slate-400 text-sm md:text-base">
                    Real-time data and management for your Bittronexa account.
                  </p>
                </div>
                <div className="flex gap-4">
                  <div className="flex flex-col items-end">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-slate-500 font-montserrat">Available Balance</span>
                    <span className="font-poppins text-3xl font-black text-[#b829ff]">$4,850.00</span>
                  </div>
                  <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center flex-shrink-0 cursor-pointer hover:bg-white/10 transition-colors relative">
                    <Bell className="w-5 h-5 text-slate-300" />
                    <div className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full shadow-[0_0_5px_red]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* TAB CONTENT: Overview */}
          {activeTab === 'overview' && (
            <div className={`transition-all duration-1000 transform delay-100 animate-slide-in`}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard icon={DollarSign} label="Total Arbitrage Profit" value={`$${profit.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`} sub="↑ Growing via bot" color="#b829ff" />
                <StatCard icon={Activity} label="Total Trades Executed" value={trades.toLocaleString()} sub="Since bot start" color="#34d399" />
                <StatCard icon={Users} label="Total Team Income" value="$12,450.00" sub="From network" color="#60a5fa" />
                <StatCard icon={TrendingUp} label="Total Rewards" value="$850.00" sub="Club & Achievements" color="#f59e0b" />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="col-span-1 lg:col-span-2 bg-[#0a0c10]/60 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 shadow-[0_10px_40px_rgba(0,0,0,0.3)]">
                  <div className="flex items-center justify-between mb-8">
                     <h3 className="font-poppins text-xl font-bold text-white">Arbitrage Yield Chart</h3>
                     <select className="bg-white/5 border border-white/10 text-white text-xs px-3 py-2 rounded-lg outline-none font-montserrat">
                       <option>Last 7 Days</option>
                       <option>Last 30 Days</option>
                     </select>
                  </div>
                  <div className="h-64 flex items-end gap-2 pb-4 border-b border-white/10" style={{ background: 'linear-gradient(to top, rgba(184,41,255,0.05), transparent)' }}>
                      {[30,45,25,60,80,55,90,70,65,85,40,75,95,50].map((h, i) => (
                        <div key={i} className="flex-1 bg-gradient-to-t from-[#3e0074] to-[#b829ff] rounded-t-sm relative group cursor-pointer" style={{ height: `${h}%` }}>
                           <div className="opacity-0 group-hover:opacity-100 absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-bold px-2 py-1 rounded transition-opacity pointer-events-none">${(h*12.5).toFixed(0)}</div>
                        </div>
                      ))}
                  </div>
                  <div className="flex justify-between mt-4 text-[10px] text-slate-500 font-montserrat font-bold">
                    <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                  </div>
                </div>

                <div className="col-span-1 bg-[#0a0c10]/60 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 shadow-[0_10px_40px_rgba(0,0,0,0.3)]">
                  <h3 className="font-poppins text-xl font-bold text-white mb-6">Recent Activity</h3>
                  <div className="space-y-6">
                    {[
                      { title: 'Arbitrage Profit', desc: 'BTC/USDT', val: '+$45.20', type: 'earn', time: '10 mins ago' },
                      { title: 'Level Income', desc: 'From John Doe (L1)', val: '+$12.50', type: 'earn', time: '1 hr ago' },
                      { title: 'Withdrawal', desc: 'USDT (TRC20)', val: '-$500.00', type: 'spend', time: '5 hrs ago' },
                      { title: 'Matching Income', desc: 'Left/Right Matched', val: '+$85.00', type: 'earn', time: 'Yesterday' }
                    ].map((act, i) => (
                      <div key={i} className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${act.type === 'earn' ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400' : 'bg-red-500/10 border border-red-500/30 text-red-500'}`}>
                          {act.type === 'earn' ? <TrendingUp className="w-4 h-4" /> : <TrendingUp className="w-4 h-4 rotate-180" />}
                        </div>
                        <div className="flex-1">
                          <div className="text-white font-bold text-sm">{act.title}</div>
                          <div className="text-slate-500 text-xs font-montserrat">{act.desc}</div>
                        </div>
                        <div className="text-right">
                           <div className={`font-mono font-bold text-sm ${act.type === 'earn' ? 'text-emerald-400' : 'text-red-500'}`}>{act.val}</div>
                           <div className="text-[10px] text-slate-600 font-montserrat">{act.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB CONTENT: Live Trading */}
          {activeTab === 'trading' && (
            <div className={`transition-all duration-1000 transform animate-slide-in`}>
              <div className="bg-[#0a0c10]/60 backdrop-blur-xl border border-white/10 rounded-[2rem] overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
                <div className="flex items-center justify-between px-6 md:px-8 py-6 border-b border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                    <h2 className="font-poppins font-bold text-white text-lg">Live Arbitrage Execution Engine</h2>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 font-montserrat">
                    <RefreshCw className="w-3 h-3 animate-spin" style={{ animationDuration: '3s' }} />
                    Auto-refreshing High-Frequency
                  </div>
                </div>

                <div className="divide-y divide-white/5">
                  {liveActivity.map((item, i) => (
                    <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between px-6 md:px-8 py-5 hover:bg-white/[0.02] transition-colors group">
                      <div className="flex items-center gap-4 mb-3 sm:mb-0">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1a0b2e] to-[#0a0c10] border border-[#b829ff]/30 flex items-center justify-center flex-shrink-0 shadow-[0_0_15px_rgba(184,41,255,0.2)]">
                          <Zap className="w-6 h-6 text-[#b829ff]" />
                        </div>
                        <div>
                          <div className="font-poppins font-black text-white text-lg">{item.pair}</div>
                          <div className="font-montserrat text-xs text-slate-400 bg-white/5 px-2 py-0.5 rounded border border-white/10 mt-1 inline-block">{item.exchange}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-8 pl-16 sm:pl-0">
                        <div>
                          <div className="text-[10px] text-slate-500 font-montserrat uppercase tracking-widest font-bold mb-1">Spread Captured</div>
                          <div className="font-mono font-bold text-[#b829ff] text-base">{item.gap}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-[10px] text-slate-500 font-montserrat uppercase tracking-widest font-bold mb-1">Net Profit</div>
                          <div className="font-mono font-bold text-emerald-400 text-lg">{item.profit}</div>
                        </div>
                        <div className="hidden md:flex items-center gap-1 text-xs font-bold text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-lg font-montserrat">
                          <CheckCircle2 className="w-4 h-4" /> SUCCESS
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB CONTENT: Network */}
          {activeTab === 'network' && (
            <div className={`transition-all duration-1000 transform animate-slide-in space-y-6`}>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                 <div className="bg-[#0a0c10]/60 backdrop-blur-xl border border-[#b829ff]/30 rounded-[2rem] p-8 text-center relative overflow-hidden shadow-[0_0_30px_rgba(184,41,255,0.1)]">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#b829ff] to-transparent" />
                    <div className="text-sm font-bold text-slate-400 uppercase tracking-widest font-montserrat mb-2">Total Team Members</div>
                    <div className="text-5xl font-black text-white font-poppins">1,248</div>
                 </div>
                 <div className="bg-[#0a0c10]/60 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 text-center relative overflow-hidden">
                    <div className="text-sm font-bold text-[#b829ff] uppercase tracking-widest font-montserrat mb-2">Left Leg (Business)</div>
                    <div className="text-4xl font-black text-white font-poppins mb-1">540</div>
                    <div className="text-sm text-slate-400 font-bold">$125,000 Vol</div>
                 </div>
                 <div className="bg-[#0a0c10]/60 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 text-center relative overflow-hidden">
                    <div className="text-sm font-bold text-[#b829ff] uppercase tracking-widest font-montserrat mb-2">Right Leg (Business)</div>
                    <div className="text-4xl font-black text-white font-poppins mb-1">708</div>
                    <div className="text-sm text-slate-400 font-bold">$180,500 Vol</div>
                 </div>
              </div>

              <div className="bg-[#0a0c10]/60 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 shadow-[0_10px_40px_rgba(0,0,0,0.3)]">
                 <div className="flex items-center justify-between mb-6">
                    <h3 className="font-poppins text-xl font-bold text-white">Your Referral Link</h3>
                 </div>
                 <div className="flex gap-4">
                    <div className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-4 font-mono text-sm text-slate-300 overflow-x-auto whitespace-nowrap">
                       https://bittronexa.com/signup?ref=ADMIN2026
                    </div>
                    <button className="bg-[#b829ff] hover:bg-[#9a1ecf] text-white font-bold px-6 py-4 rounded-xl transition-colors font-montserrat text-sm shrink-0 shadow-[0_0_15px_rgba(184,41,255,0.4)]">
                       Copy Link
                    </button>
                 </div>
              </div>
            </div>
          )}

          {/* TAB CONTENT: Income & Rewards */}
          {activeTab === 'income' && (
            <div className={`transition-all duration-1000 transform animate-slide-in`}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { title: "Level Income", desc: "Earned from direact & deep downline levels.", val: "$4,520.00", icon: Users },
                    { title: "Matching Income", desc: "Binary leg matching bonus.", val: "$8,200.00", icon: Network },
                    { title: "Club & Achievement", desc: "Monthly club rewards pool.", val: "$1,200.00", icon: Gift },
                    { title: "Trading Level & IB", desc: "Percentage of downline trading profit.", val: "$3,450.00", icon: Activity }
                  ].map((inc, i) => (
                     <div key={i} className="bg-[#0a0c10]/60 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 flex items-start gap-6 hover:border-[#b829ff]/40 transition-all group">
                        <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#b829ff]/10 group-hover:border-[#b829ff]/30 transition-all">
                           <inc.icon className="w-7 h-7 text-[#b829ff]" />
                        </div>
                        <div>
                           <h3 className="text-xl font-bold text-white font-poppins mb-1">{inc.title}</h3>
                           <div className="text-sm text-slate-400 font-montserrat mb-4">{inc.desc}</div>
                           <div className="text-3xl font-black text-emerald-400 font-mono">{inc.val}</div>
                        </div>
                     </div>
                  ))}
              </div>
            </div>
          )}

          {/* TAB CONTENT: Wallet */}
          {activeTab === 'wallet' && (
            <div className={`transition-all duration-1000 transform animate-slide-in`}>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                 <div className="col-span-1 lg:col-span-1 bg-gradient-to-br from-[#3e0074] to-[#b829ff] rounded-[2rem] p-8 relative overflow-hidden shadow-[0_15px_40px_rgba(184,41,255,0.3)]">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                    <div className="text-white/80 font-bold uppercase tracking-widest text-sm font-montserrat mb-2">Total Balance</div>
                    <div className="text-5xl font-black text-white font-poppins mb-8">$4,850.00</div>
                    
                    <div className="flex gap-3">
                       <button className="flex-1 bg-white text-[#3e0074] font-bold py-3 rounded-xl font-montserrat hover:bg-white/90 transition-all">Deposit</button>
                       <button className="flex-1 bg-white/20 hover:bg-white/30 text-white font-bold py-3 rounded-xl font-montserrat border border-white/30 transition-all">Withdraw</button>
                    </div>
                 </div>

                 <div className="col-span-1 lg:col-span-2 bg-[#0a0c10]/60 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 shadow-[0_10px_40px_rgba(0,0,0,0.3)]">
                    <h3 className="font-poppins text-xl font-bold text-white mb-6">Withdrawal Action</h3>
                    <div className="space-y-4">
                       <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-400 uppercase tracking-widest font-montserrat">Select Currency (TRC20 / BEP20)</label>
                          <select className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white font-montserrat outline-none focus:border-[#b829ff]/50">
                             <option className="bg-[#0a0c10]">USDT (Tether)</option>
                             <option className="bg-[#0a0c10]">BUSD</option>
                          </select>
                       </div>
                       <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-400 uppercase tracking-widest font-montserrat">Amount</label>
                          <input type="number" placeholder="0.00" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white font-mono text-xl outline-none focus:border-[#b829ff]/50 placeholder-slate-600" />
                       </div>
                       <div className="space-y-2">
                          <label className="text-xs font-bold text-slate-400 uppercase tracking-widest font-montserrat">Withdrawal Address</label>
                          <input type="text" placeholder="Paste wallet address" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white font-mono text-sm outline-none focus:border-[#b829ff]/50 placeholder-slate-600" />
                       </div>
                       <div className="pt-2">
                           <button className="w-full bg-[#b829ff] text-white font-bold py-4 rounded-xl font-montserrat text-sm hover:shadow-[0_0_20px_rgba(184,41,255,0.4)] transition-all uppercase tracking-widest">
                              Confirm Withdrawal
                           </button>
                       </div>
                    </div>
                 </div>
              </div>
            </div>
          )}

          {/* TAB CONTENT: Settings */}
          {activeTab === 'settings' && (
            <div className={`transition-all duration-1000 transform animate-slide-in`}>
              <div className="bg-[#0a0c10]/60 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 shadow-[0_10px_40px_rgba(0,0,0,0.3)] max-w-2xl">
                 <h3 className="font-poppins text-xl font-bold text-white mb-6">Profile Settings</h3>
                 
                 <div className="space-y-6">
                    <div className="flex items-center gap-4 pb-6 border-b border-white/10">
                       <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#3e0074] to-[#b829ff] flex items-center justify-center text-3xl font-bold text-white font-poppins">
                          {user?.[0]?.toUpperCase() ?? 'A'}
                       </div>
                       <div>
                          <button className="border border-white/20 text-white text-xs font-bold font-montserrat px-4 py-2 rounded-lg hover:border-[#b829ff] transition-all">Change Avatar</button>
                       </div>
                    </div>

                    <div className="space-y-4">
                       <div>
                          <label className="text-xs text-slate-400 block mb-1 font-montserrat">Full Name</label>
                          <input type="text" defaultValue={user} className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white capitalize outline-none" />
                       </div>
                       <div>
                          <label className="text-xs text-slate-400 block mb-1 font-montserrat">Email</label>
                          <input type="email" defaultValue={`${user}@example.com`} className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white outline-none" disabled />
                       </div>
                       <div>
                          <label className="text-xs text-slate-400 block mb-1 font-montserrat">Password</label>
                          <button className="bg-white/10 text-white border border-white/20 rounded-lg px-4 py-3 text-sm font-bold font-montserrat w-full text-left hover:bg-white/20 transition-all">
                             Change Password...
                          </button>
                       </div>
                       <div className="pt-4">
                          <button className="bg-[#b829ff] text-white font-bold py-3 px-6 rounded-lg font-montserrat text-sm hover:shadow-[0_0_15px_rgba(184,41,255,0.4)] transition-all">
                             Save Changes
                          </button>
                       </div>
                    </div>
                 </div>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
