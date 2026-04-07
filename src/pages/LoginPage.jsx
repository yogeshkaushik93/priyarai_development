import React, { useState, useEffect, useRef } from 'react';
import {
  Cpu, Lock, Mail, Eye, EyeOff, ShieldCheck,
  Activity, Zap, ChevronRight, User, Share2, Network, ChevronDown, Menu, X, AlertCircle
} from 'lucide-react';

// Neural System Background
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
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p2.x - p.x;
          const dy = p2.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(184, 41, 255, ${0.6 - dist / 150})`;
            ctx.lineWidth = 0.5 + (1 - dist / 150);
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();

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

        const dxM = p.x - mouseRef.current.x;
        const dyM = p.y - mouseRef.current.y;
        const distM = Math.sqrt(dxM * dxM + dyM * dyM);
        if (distM < 200) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(184, 41, 255, ${0.7 - distM / 280})`;
          ctx.lineWidth = 1.5;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouseRef.current.x, mouseRef.current.y);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.fill();
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#b829ff';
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

const LiquidButton = ({ children, className = '', onClick, type = 'button' }) => (
  <button
    type={type}
    onClick={onClick}
    className={`relative w-full group px-8 md:px-10 py-4 md:py-5 rounded-full font-bold transition-all duration-500 overflow-hidden font-montserrat tracking-tight bg-white/5 backdrop-blur-md border border-white/20 hover:border-[#b829ff]/50 hover:bg-[#b829ff]/20 hover:shadow-[0_0_20px_rgba(184,41,255,0.3)] ${className}`}
  >
    <div className="absolute top-0 left-[15%] right-[15%] h-[1px] bg-gradient-to-r from-transparent via-[#b829ff]/80 to-transparent" />
    <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#b829ff]/10 to-transparent" />
    <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#b829ff]/10 to-transparent" />
    <span className="relative z-30 flex items-center justify-center gap-2 text-white text-base drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">
      {children}
    </span>
  </button>
);

export default function LoginPage({ onNavigateToLanding, onLoginSuccess, initialView = 'login' }) {
  const [loaded, setLoaded] = useState(false);
  const [isLoginView, setIsLoginView] = useState(initialView === 'login');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Login States
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Register States
  const [regFullName, setRegFullName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regMobile, setRegMobile] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [regReferral, setRegReferral] = useState('');
  const [regLeg, setRegLeg] = useState('');
  const [isLegDropdownOpen, setIsLegDropdownOpen] = useState(false);
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [showRegConfirmPassword, setShowRegConfirmPassword] = useState(false);
  const [registerError, setRegisterError] = useState('');
  const [registerSuccess, setRegisterSuccess] = useState(false);

  // Verification
  const [isVerifying, setIsVerifying] = useState(false);
  const [verified, setVerified] = useState(false);

  // Live Sim
  const [bars, setBars] = useState([40, 70, 45, 90, 60, 85, 30, 50]);
  const [liveTrades, setLiveTrades] = useState([
    { pair: 'BTC/USDT', action: 'ARB', gap: '+0.42%' },
    { pair: 'ETH/USDT', action: 'ARB', gap: '+0.65%' },
  ]);

  useEffect(() => {
    setIsLoginView(initialView === 'login');
  }, [initialView]);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);

    const barsInterval = setInterval(() => {
      setBars(prev => prev.map(h => {
        const change = (Math.random() - 0.5) * 40;
        return Math.max(15, Math.min(100, h + change));
      }));
    }, 600);

    const pairs = ['BTC', 'ETH', 'SOL', 'AVAX', 'LINK', 'XRP', 'DOGE'];
    const tradesInterval = setInterval(() => {
      const pair = `${pairs[Math.floor(Math.random() * pairs.length)]}/USDT`;
      const gap = `+${(Math.random() * 1.5 + 0.1).toFixed(2)}%`;
      setLiveTrades(prev => [{ pair, action: 'ARB', gap }, ...prev].slice(0, 3));
    }, 1800);

    return () => { clearInterval(barsInterval); clearInterval(tradesInterval); };
  }, []);

  const handleVerify = () => {
    setIsVerifying(true);
    setTimeout(() => { setIsVerifying(false); setVerified(true); }, 1500);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError('');
    if (username === 'admin' && password === 'admin') {
      onLoginSuccess?.('admin');
    } else {
      setLoginError('Invalid username or password. Please try again.');
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setRegisterError('');
    if (regPassword !== regConfirmPassword) {
      setRegisterError('Passwords do not match.');
      return;
    }
    if (!regLeg) {
      setRegisterError('Please select a leg position.');
      return;
    }
    setRegisterSuccess(true);
    setTimeout(() => {
      setRegisterSuccess(false);
      setIsLoginView(true);
    }, 2000);
  };

  return (
    <div className="min-h-screen text-slate-100 selection:bg-[#3e0074]/50 flex flex-col relative overflow-hidden">
      <style>{`
        .font-poppins { font-family: 'Poppins', sans-serif; }
        .font-montserrat { font-family: 'Montserrat', sans-serif; }
        .duration-1200 { transition-duration: 1200ms; }
        .ease-smooth { transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1); }
        .scale-96 { transform: scale(0.96); }
        .bg-white-3 { background-color: rgba(255,255,255,0.03); }
        .focus-bg-white-5:focus { background-color: rgba(255,255,255,0.05); }
        .bg-grid-pattern {
          background-image: linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px);
          background-size: 32px 32px;
        }
        .bg-radial-glow { background-image: radial-gradient(circle at center, rgba(184,41,255,0.08) 0, transparent 60%); }
        .bg-scanline {
          background-image: linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.3) 50%);
          background-size: 100% 4px;
        }
        @keyframes subtle-breathe {
          0%,100% { box-shadow: inset 0 2px 4px rgba(0,0,0,0.2); border-color: rgba(255,255,255,0.1); }
          50% { box-shadow: inset 0 2px 10px rgba(184,41,255,0.1), 0 0 15px rgba(184,41,255,0.3); border-color: rgba(184,41,255,0.5); }
        }
        .animate-empty-breathe { animation: subtle-breathe 3s ease-in-out infinite; }
        .animate-empty-breathe-delayed { animation: subtle-breathe 3s ease-in-out infinite 1.5s; }
        .shadow-input-filled { box-shadow: inset 0 2px 4px rgba(0,0,0,0.2); border-color: rgba(255,255,255,0.2); }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: fade-in-up 0.6s ease-out forwards; }
        @keyframes fade-in { from { opacity:0; } to { opacity:1; } }
        .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
        @keyframes scan-laser {
          0% { left:-5%; opacity:0; } 10% { opacity:1; } 90% { opacity:1; } 100% { left:105%; opacity:0; }
        }
        .animate-scan-laser { animation: scan-laser 3s linear infinite; }
        .custom-checkbox input:checked ~ div { background-color:#b829ff; border-color:#b829ff; }
        .custom-checkbox input:checked ~ div svg { opacity:1; transform:scale(1); }
        .custom-scroll::-webkit-scrollbar { width:6px; }
        .custom-scroll::-webkit-scrollbar-track { background:transparent; }
        .custom-scroll::-webkit-scrollbar-thumb { background:rgba(255,255,255,0.1); border-radius:10px; }
        .custom-scroll::-webkit-scrollbar-thumb:hover { background:rgba(184,41,255,0.5); }
      `}</style>

      <NeuralBackground />
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none -z-10 mix-blend-screen" />

      {/* Nav */}
      <div className="pt-8 md:pt-10 px-4 md:px-6 relative z-50">
        <nav className={`max-w-[100rem] mx-auto flex items-center justify-between px-4 md:px-8 py-4 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.3)] transition-all duration-[1200ms] transform font-montserrat ${loaded ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'}`}>
          <div className="flex items-center gap-2 group cursor-pointer" onClick={onNavigateToLanding}>
            <div className="w-8 h-8 bg-[#3e0074] border border-[#b829ff]/50 rounded-lg flex items-center justify-center group-hover:rotate-[360deg] transition-all duration-700 shadow-[0_0_15px_rgba(184,41,255,0.4)] flex-shrink-0">
              <Cpu className="text-white w-5 h-5" />
            </div>
            <span className="text-lg md:text-xl font-extrabold tracking-tighter font-poppins">BITTRONEXA</span>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={() => { setIsLoginView(!isLoginView); setLoginError(''); setRegisterError(''); }}
              className="hidden sm:block relative px-8 py-3 rounded-full border border-white/10 transition-all overflow-hidden group bg-[#0a0c10] hover:bg-[#12151c] hover:border-white/30 text-white shadow-[0_4px_15px_rgba(0,0,0,0.5)] hover:shadow-[0_0_20px_rgba(184,41,255,0.3)] font-montserrat text-sm font-bold tracking-widest"
            >
              <div className="absolute top-0 left-[15%] right-[15%] h-[1px] bg-gradient-to-r from-transparent via-white/80 to-transparent transition-colors duration-500"></div>
              {isLoginView ? 'Sign Up' : 'Login'}
            </button>
            <button className="md:hidden p-2 text-slate-300 hover:text-[#b829ff] transition-colors" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-24 left-4 right-4 bg-[#0a0c10]/95 backdrop-blur-3xl border border-white/10 rounded-2xl p-6 transition-all duration-500 z-50 ${isMobileMenuOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-4 pointer-events-none'}`}>
        <div className="flex flex-col gap-6 text-center">
          <button
            onClick={() => { setIsLoginView(!isLoginView); setIsMobileMenuOpen(false); }}
            className="w-full relative px-6 py-4 rounded-full border border-white/10 text-xs font-bold uppercase tracking-widest bg-[#0a0c10] overflow-hidden group hover:bg-[#12151c] hover:border-white/30 text-white shadow-[0_4px_15px_rgba(0,0,0,0.5)] transition-all font-montserrat"
          >
            <div className="absolute top-0 left-[15%] right-[15%] h-[1px] bg-gradient-to-r from-transparent via-white/80 to-transparent transition-colors duration-500"></div>
            {isLoginView ? 'Sign Up' : 'Login'}
          </button>
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 flex items-center justify-center p-4 md:p-6 z-10 w-full">
        <div className={`w-full max-w-[75rem] mx-auto grid grid-cols-1 lg:grid-cols-5 gap-0 bg-[#0a0c10]/30 backdrop-blur-3xl border border-white/10 rounded-[2rem] md:rounded-[4rem] shadow-[0_20px_60px_rgba(0,0,0,0.6)] overflow-hidden transition-all duration-[1200ms] transform ${loaded ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-16 opacity-0 scale-95'}`}>

          {/* Left Pane */}
          <div className="hidden lg:flex lg:col-span-2 relative p-10 xl:p-12 flex-col justify-between overflow-hidden bg-white/[0.02] border-r border-white/10 md:rounded-l-[4rem]">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#b829ff]/50 to-transparent opacity-50 animate-scan-laser" />
            <div className="absolute -top-[20%] -left-[20%] w-[140%] h-[140%] bg-radial-glow pointer-events-none" />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-10 group cursor-pointer" onClick={onNavigateToLanding}>
                <div className="w-10 h-10 bg-[#3e0074] border border-[#b829ff]/50 rounded-xl flex items-center justify-center group-hover:rotate-[360deg] transition-all duration-700 shadow-[0_0_15px_rgba(184,41,255,0.4)] flex-shrink-0">
                  <Cpu className="text-white w-6 h-6" />
                </div>
                <span className="text-2xl font-extrabold tracking-tighter font-poppins">BITTRONEXA</span>
              </div>

              <div className={`transition-all duration-[1200ms] ${isLoginView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 absolute pointer-events-none'}`}>
                <h1 className="font-poppins text-4xl xl:text-5xl font-black text-white leading-[1.1] mb-6 tracking-tight">
                  Welcome <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#b829ff] to-white drop-shadow-[0_0_15px_rgba(184,41,255,0.2)]">Back</span>
                </h1>
                <p className="font-montserrat text-slate-300 text-sm leading-relaxed max-w-sm">
                  Access your automated arbitrage dashboard and monitor your global market strategies in real-time.
                </p>
              </div>

              <div className={`transition-all duration-[1200ms] ${!isLoginView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 absolute pointer-events-none'}`}>
                <h1 className="font-poppins text-4xl xl:text-5xl font-black text-white leading-[1.1] mb-6 tracking-tight">
                  Join the <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#b829ff] to-white drop-shadow-[0_0_15px_rgba(184,41,255,0.2)]">Future</span>
                </h1>
                <p className="font-montserrat text-slate-300 text-sm leading-relaxed max-w-sm">
                  Create an account to deploy advanced algorithmic arbitrage strategies and grow your portfolio automatically.
                </p>
              </div>
            </div>

            {/* Live Dashboard */}
            <div className="relative z-10 mt-12 bg-[#05070a]/40 backdrop-blur-2xl rounded-[2.5rem] border border-[#b829ff]/30 p-6 shadow-[0_0_30px_rgba(184,41,255,0.1)] overflow-hidden">
              <div className="absolute inset-0 bg-scanline pointer-events-none mix-blend-overlay" />
              <div className="flex items-center justify-between mb-6 relative z-10">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-[#b829ff] animate-pulse" />
                  <span className="text-xs uppercase tracking-widest text-white font-bold font-montserrat">System Status</span>
                </div>
                <div className="flex items-center gap-1.5 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/30">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-bold text-emerald-500 tracking-widest">ONLINE</span>
                </div>
              </div>
              <div className="flex gap-3 h-20 items-end mb-5 relative z-10">
                {bars.map((h, i) => (
                  <div key={i} className="flex-1 bg-gradient-to-t from-[#3e0074] to-[#b829ff] rounded-full opacity-80 transition-all duration-500 ease-in-out" style={{ height: `${h}%` }} />
                ))}
              </div>
              <div className="space-y-3 relative z-10 border-t border-white/10 pt-4">
                {liveTrades.map((trade, i) => (
                  <div key={i} className="flex justify-between items-center text-xs font-mono animate-fade-in-up">
                    <span className="text-slate-200 font-semibold">{trade.pair}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] font-bold text-[#b829ff] bg-[#b829ff]/10 px-2 py-0.5 rounded uppercase border border-[#b829ff]/30">{trade.action}</span>
                      <span className="text-emerald-400 font-bold">{trade.gap}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Pane */}
          <div className="col-span-1 lg:col-span-3 p-4 sm:p-8 xl:p-12 relative md:rounded-r-[4rem] max-h-[92vh] lg:max-h-[88vh] overflow-y-auto overflow-x-hidden custom-scroll">
            {/* Mobile Logo */}
            <div className="flex lg:hidden items-center justify-center gap-2 mb-8 cursor-pointer" onClick={onNavigateToLanding}>
              <div className="w-8 h-8 bg-[#3e0074] border border-[#b829ff]/50 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(184,41,255,0.4)]">
                <Cpu className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold tracking-tighter font-poppins text-white">BITTRONEXA</span>
            </div>

            <div className="relative w-full grid grid-cols-1 grid-rows-1 items-start">

              {/* LOGIN VIEW */}
              <div className={`col-start-1 row-start-1 w-full max-w-md mx-auto transition-all duration-[1200ms] ${isLoginView ? 'opacity-100 translate-x-0 scale-100 z-10 pointer-events-auto' : 'opacity-0 -translate-x-8 scale-[0.96] z-0 pointer-events-none'}`}>
                <div className="mb-10 text-center lg:text-left">
                  <h2 className="font-poppins text-3xl font-bold text-white mb-2">Sign In</h2>
                  <p className="font-montserrat text-slate-400 text-sm">Enter your credentials to access your account.</p>
                </div>

                {loginError && (
                  <div className="mb-6 flex items-center gap-3 bg-red-500/10 border border-red-500/30 rounded-2xl px-4 py-3 text-red-400 text-sm font-montserrat animate-fade-in-up">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    {loginError}
                  </div>
                )}

                <form onSubmit={handleLogin} className="space-y-6">
                  <div className="space-y-2 group">
                    <label className="text-[11px] uppercase tracking-widest font-bold text-slate-400 font-montserrat ml-4">Username or Email</label>
                    <div className={`relative rounded-full transition-all duration-300 ${!username ? 'animate-empty-breathe' : 'shadow-input-filled'}`}>
                      <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                        <User className="h-5 w-5 text-slate-400 group-focus-within:text-[#b829ff] transition-colors" />
                      </div>
                      <input
                        type="text" value={username} onChange={e => setUsername(e.target.value)}
                        placeholder="Enter your username"
                        className="w-full bg-white-3 backdrop-blur-xl rounded-full py-4 pl-14 pr-6 text-white placeholder-slate-500 font-montserrat text-sm focus:outline-none focus-bg-white-5 transition-all border border-transparent"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2 group">
                    <label className="text-[11px] uppercase tracking-widest font-bold text-slate-400 font-montserrat ml-4">Password</label>
                    <div className={`relative rounded-full transition-all duration-300 ${!password ? 'animate-empty-breathe-delayed' : 'shadow-input-filled'}`}>
                      <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                        <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-[#b829ff] transition-colors" />
                      </div>
                      <input
                        type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                        placeholder="••••••••••••"
                        className="w-full bg-white-3 backdrop-blur-xl rounded-full py-4 pl-14 pr-14 text-white placeholder-slate-500 font-montserrat text-sm focus:outline-none focus-bg-white-5 transition-all tracking-widest border border-transparent"
                        required
                      />
                      <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-5 flex items-center text-slate-400 hover:text-white transition-colors">
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 px-2">
                    <label className="flex items-center gap-2 cursor-pointer custom-checkbox group">
                      <div className="relative w-4 h-4">
                        <input type="checkbox" className="opacity-0 absolute inset-0 cursor-pointer z-10" />
                        <div className="w-4 h-4 border border-white/20 rounded flex items-center justify-center transition-colors group-hover:border-white/50 bg-white/5">
                          <svg className="w-3 h-3 text-white opacity-0 transform scale-50 transition-all duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      </div>
                      <span className="text-xs text-slate-400 font-montserrat group-hover:text-slate-200 transition-colors">Remember me</span>
                    </label>
                    <a href="#" className="text-xs text-[#b829ff] font-montserrat font-semibold hover:text-white transition-colors">Forgot password?</a>
                  </div>

                  {/* Captcha */}
                  <div className={`mt-6 p-4 rounded-full border flex items-center justify-between transition-all duration-300 backdrop-blur-md ${verified ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-white/[0.03] border-white/10'}`}>
                    <div className="flex items-center gap-4">
                      <button type="button" onClick={handleVerify} disabled={verified || isVerifying}
                        className={`w-6 h-6 rounded-full border flex items-center justify-center transition-colors ${verified ? 'bg-emerald-500 border-emerald-500' : 'border-slate-400 hover:border-[#b829ff] bg-transparent'}`}>
                        {isVerifying ? <div className="w-3 h-3 border-2 border-[#b829ff] border-t-transparent rounded-full animate-spin" /> : verified ? <ShieldCheck className="w-4 h-4 text-white" /> : null}
                      </button>
                      <span className="text-sm font-montserrat text-slate-300">{verified ? 'Verification successful' : 'Verify you are human'}</span>
                    </div>
                    <div className="flex items-center gap-1 opacity-70">
                      <span className="text-[10px] font-bold text-slate-400">Protected by</span>
                      <Zap className="w-3 h-3 text-[#b829ff] fill-[#b829ff]" />
                    </div>
                  </div>

                  <div className="pt-2">
                    <LiquidButton type="submit">Login securely <ChevronRight className="w-4 h-4 opacity-70" /></LiquidButton>
                  </div>
                </form>

                <div className="mt-8 text-center border-t border-white/10 pt-6 pb-24">
                  <p className="text-sm text-slate-400 font-montserrat">
                    Don't have an account?{' '}
                    <button type="button" onClick={() => { setIsLoginView(false); setLoginError(''); }} className="text-white font-bold hover:text-[#b829ff] transition-colors">Sign up now</button>
                  </p>
                </div>

                <div className="mt-4 text-center">
                  <p className="text-xs text-slate-600 font-montserrat">Demo: username <span className="text-[#b829ff]">admin</span> / password <span className="text-[#b829ff]">admin</span></p>
                </div>
              </div>

              {/* REGISTER VIEW */}
              <div className={`col-start-1 row-start-1 w-full max-w-2xl mx-auto transition-all duration-[1200ms] ${!isLoginView ? 'opacity-100 translate-x-0 scale-100 z-10 pointer-events-auto' : 'opacity-0 translate-x-8 scale-[0.96] z-0 pointer-events-none'}`}>
                <div className="mb-10 text-center lg:text-left">
                  <h2 className="font-poppins text-3xl font-bold text-white mb-2">Create Account</h2>
                  <p className="font-montserrat text-slate-400 text-sm">Fill in the details to start your automated journey.</p>
                </div>

                {registerError && (
                  <div className="mb-6 flex items-center gap-3 bg-red-500/10 border border-red-500/30 rounded-2xl px-4 py-3 text-red-400 text-sm font-montserrat animate-fade-in-up">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    {registerError}
                  </div>
                )}
                {registerSuccess && (
                  <div className="mb-6 flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl px-4 py-3 text-emerald-400 text-sm font-montserrat animate-fade-in-up">
                    <ShieldCheck className="w-4 h-4 flex-shrink-0" />
                    Account created! Redirecting to login...
                  </div>
                )}

                <form onSubmit={handleRegister} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2 group">
                      <label className="text-[11px] uppercase tracking-widest font-bold text-slate-400 font-montserrat ml-4">Full Name <span className="text-red-500">*</span></label>
                      <div className={`relative rounded-full transition-all duration-300 border border-transparent ${!regFullName ? 'animate-empty-breathe' : 'shadow-input-filled'}`}>
                        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none"><User className="h-5 w-5 text-slate-400 group-focus-within:text-[#b829ff] transition-colors" /></div>
                        <input type="text" value={regFullName} onChange={e => setRegFullName(e.target.value)} placeholder="Enter Your Full Name"
                          className="w-full bg-white-3 backdrop-blur-xl rounded-full py-4 pl-14 pr-6 text-white placeholder-slate-500 font-montserrat text-sm focus:outline-none focus-bg-white-5 transition-all" required />
                      </div>
                    </div>
                    <div className="space-y-2 group">
                      <label className="text-[11px] uppercase tracking-widest font-bold text-slate-400 font-montserrat ml-4">Email Address <span className="text-red-500">*</span></label>
                      <div className={`relative rounded-full transition-all duration-300 border border-transparent ${!regEmail ? 'animate-empty-breathe-delayed' : 'shadow-input-filled'}`}>
                        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none"><Mail className="h-5 w-5 text-slate-400 group-focus-within:text-[#b829ff] transition-colors" /></div>
                        <input type="email" value={regEmail} onChange={e => setRegEmail(e.target.value)} placeholder="Enter Your Email"
                          className="w-full bg-white-3 backdrop-blur-xl rounded-full py-4 pl-14 pr-6 text-white placeholder-slate-500 font-montserrat text-sm focus:outline-none focus-bg-white-5 transition-all" required />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2 group">
                      <label className="text-[11px] uppercase tracking-widest font-bold text-slate-400 font-montserrat ml-4">Mobile No. <span className="text-red-500">*</span></label>
                      <div className={`flex rounded-full transition-all duration-300 border border-transparent ${!regMobile ? 'animate-empty-breathe' : 'shadow-input-filled'} overflow-hidden bg-white-3 backdrop-blur-xl`}>
                        <div className="flex items-center pl-4 pr-2 bg-white/5 border-r border-white/10 cursor-pointer hover:bg-white/10 transition-colors">
                          <span className="text-white text-xs whitespace-nowrap font-medium flex items-center gap-1.5">🇮🇳 +91 <ChevronDown className="w-3 h-3 text-slate-400" /></span>
                        </div>
                        <input type="tel" value={regMobile} onChange={e => setRegMobile(e.target.value)} placeholder="Mobile number"
                          className="w-full bg-transparent py-4 pl-3 pr-6 text-white text-sm focus:outline-none placeholder-slate-500 font-montserrat" required />
                      </div>
                    </div>

                    <div className="space-y-2 group">
                      <label className="text-[11px] uppercase tracking-widest font-bold text-slate-400 font-montserrat ml-4">Leg Position <span className="text-red-500">*</span></label>
                      <div className={`relative rounded-full transition-all duration-300 border border-transparent ${!regLeg ? 'animate-empty-breathe-delayed' : 'shadow-input-filled'}`}>
                        <div className="absolute inset-0 cursor-pointer z-20" onClick={() => setIsLegDropdownOpen(!isLegDropdownOpen)} />
                        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none z-10">
                          <Network className={`h-5 w-5 transition-colors ${isLegDropdownOpen ? 'text-[#b829ff]' : 'text-slate-400'}`} />
                        </div>
                        <div className="w-full bg-white-3 backdrop-blur-xl py-4 pl-14 pr-10 font-montserrat text-sm transition-all min-h-[56px] flex items-center rounded-full">
                          <span className={regLeg ? 'text-white' : 'text-slate-500'}>{regLeg === 'left' ? 'Left Leg' : regLeg === 'right' ? 'Right Leg' : 'Select Leg'}</span>
                        </div>
                        <div className="absolute inset-y-0 right-0 pr-5 flex items-center pointer-events-none z-10">
                          <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform duration-300 ${isLegDropdownOpen ? 'rotate-180' : ''}`} />
                        </div>
                        {isLegDropdownOpen && (
                          <>
                            <div className="fixed inset-0 z-30" onClick={() => setIsLegDropdownOpen(false)} />
                            <div className="absolute top-[calc(100%+8px)] left-0 w-full bg-[#0a0c10] border border-white/20 rounded z-40 overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.8)] font-montserrat text-base animate-fade-in-up" style={{ animationDuration: '0.2s' }}>
                              <div className="py-3.5 px-4 text-[#64748b] text-center cursor-pointer hover:bg-[#b829ff]/20 hover:text-white transition-colors border-b border-white/10" onClick={() => { setRegLeg(''); setIsLegDropdownOpen(false); }}>Select Leg</div>
                              <div className="py-3.5 px-4 text-white text-center cursor-pointer hover:bg-[#b829ff]/20 transition-colors border-b border-white/5" onClick={() => { setRegLeg('left'); setIsLegDropdownOpen(false); }}>Left Leg</div>
                              <div className="py-3.5 px-4 text-white text-center cursor-pointer hover:bg-[#b829ff]/20 transition-colors" onClick={() => { setRegLeg('right'); setIsLegDropdownOpen(false); }}>Right Leg</div>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2 group">
                      <label className="text-[11px] uppercase tracking-widest font-bold text-slate-400 font-montserrat ml-4">Password <span className="text-red-500">*</span></label>
                      <div className={`relative rounded-full transition-all duration-300 border border-transparent ${!regPassword ? 'animate-empty-breathe' : 'shadow-input-filled'}`}>
                        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none"><Lock className="h-5 w-5 text-slate-400 group-focus-within:text-[#b829ff] transition-colors" /></div>
                        <input type={showRegPassword ? 'text' : 'password'} value={regPassword} onChange={e => setRegPassword(e.target.value)} placeholder="Enter Password"
                          className="w-full bg-white-3 backdrop-blur-xl rounded-full py-4 pl-14 pr-12 text-white placeholder-slate-500 font-montserrat text-sm focus:outline-none focus-bg-white-5 transition-all" required />
                        <button type="button" onClick={() => setShowRegPassword(!showRegPassword)} className="absolute inset-y-0 right-0 pr-5 flex items-center text-slate-400 hover:text-white transition-colors">
                          {showRegPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>
                    <div className="space-y-2 group">
                      <label className="text-[11px] uppercase tracking-widest font-bold text-slate-400 font-montserrat ml-4">Confirm Password <span className="text-red-500">*</span></label>
                      <div className={`relative rounded-full transition-all duration-300 border border-transparent ${!regConfirmPassword ? 'animate-empty-breathe-delayed' : 'shadow-input-filled'}`}>
                        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none"><Lock className="h-5 w-5 text-slate-400 group-focus-within:text-[#b829ff] transition-colors" /></div>
                        <input type={showRegConfirmPassword ? 'text' : 'password'} value={regConfirmPassword} onChange={e => setRegConfirmPassword(e.target.value)} placeholder="Confirm Password"
                          className="w-full bg-white-3 backdrop-blur-xl rounded-full py-4 pl-14 pr-12 text-white placeholder-slate-500 font-montserrat text-sm focus:outline-none focus-bg-white-5 transition-all" required />
                        <button type="button" onClick={() => setShowRegConfirmPassword(!showRegConfirmPassword)} className="absolute inset-y-0 right-0 pr-5 flex items-center text-slate-400 hover:text-white transition-colors">
                          {showRegConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 group">
                    <label className="text-[11px] uppercase tracking-widest font-bold text-slate-400 font-montserrat ml-4">Referral Code</label>
                    <div className="relative rounded-full transition-all duration-300 shadow-input-filled border border-transparent">
                      <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none"><Share2 className="h-5 w-5 text-slate-400 group-focus-within:text-[#b829ff] transition-colors" /></div>
                      <input type="text" value={regReferral} onChange={e => setRegReferral(e.target.value)} placeholder="Enter Referral Code (Optional)"
                        className="w-full bg-white-3 backdrop-blur-xl rounded-full py-4 pl-14 pr-6 text-white placeholder-slate-500 font-montserrat text-sm focus:outline-none focus-bg-white-5 transition-all uppercase" />
                    </div>
                  </div>

                  <div className={`mt-6 p-4 rounded-full border flex items-center justify-between transition-all duration-300 backdrop-blur-md ${verified ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-white/[0.03] border-white/10'}`}>
                    <div className="flex items-center gap-4">
                      <button type="button" onClick={handleVerify} disabled={verified || isVerifying}
                        className={`w-6 h-6 rounded-full border flex items-center justify-center transition-colors ${verified ? 'bg-emerald-500 border-emerald-500' : 'border-slate-400 hover:border-[#b829ff] bg-transparent'}`}>
                        {isVerifying ? <div className="w-3 h-3 border-2 border-[#b829ff] border-t-transparent rounded-full animate-spin" /> : verified ? <ShieldCheck className="w-4 h-4 text-white" /> : null}
                      </button>
                      <span className="text-sm font-montserrat text-slate-300">{verified ? 'Verification successful' : 'Verify you are human'}</span>
                    </div>
                    <div className="flex items-center gap-1 opacity-70">
                      <span className="text-[10px] font-bold text-slate-400">Protected by</span>
                      <Zap className="w-3 h-3 text-[#b829ff] fill-[#b829ff]" />
                    </div>
                  </div>

                  <div className="pt-2">
                    <LiquidButton type="submit">Register Account <ChevronRight className="w-4 h-4 opacity-70" /></LiquidButton>
                  </div>
                </form>

                <div className="mt-8 text-center border-t border-white/10 pt-6 pb-24">
                  <p className="text-sm text-slate-400 font-montserrat">
                    Already have an account?{' '}
                    <button type="button" onClick={() => { setIsLoginView(true); setRegisterError(''); }} className="text-white font-bold hover:text-[#b829ff] transition-colors">Sign In</button>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
