import CarScroll from "@/components/CarScroll";
import { MoveRight, Zap, Target, Shield, Cpu, Gauge } from "lucide-react";

export default function Home() {
  return (
    <main className="bg-[#050505] text-white selection:bg-white selection:text-black">
      {/* Navbar placeholder */}
      <nav className="fixed top-0 left-0 w-full z-40 px-6 py-8 flex justify-between items-center mix-blend-difference">
        <div className="text-xl font-bold tracking-tighter uppercase">MAP MAVEN <span className="opacity-40 italic">SENTINEL</span></div>
        <div className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest text-white/60">
          <a href="#" className="hover:text-white transition-colors">Design</a>
          <a href="#" className="hover:text-white transition-colors">Tech</a>
          <a href="#" className="hover:text-white transition-colors">Specs</a>
          <a href="#" className="hover:text-white transition-colors">Order</a>
        </div>
        <button className="px-5 py-2 border border-white/20 rounded-full text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all">
          Menu
        </button>
      </nav>

      {/* Hero Scrollytelling Section */}
      <CarScroll />

      {/* Feature Sections - Reconstruction (Terrible Exactness) */}
      <section className="relative min-h-screen flex items-center py-[100px] overflow-hidden bg-black">
        {/* Background Layer (Z-0) */}
        <div className="absolute inset-0 z-0">
          <img
            src="/frames/sentinel_neon.jpg"
            alt="Map Maven Sentinel background"
            className="w-full h-full object-cover"
            style={{ objectPosition: 'center' }}
          />
        </div>

        {/* Atmospheric Masking Layer (Z-10) - Reduced for Clarity */}
        <div className="absolute inset-0 z-10 bg-black/10" />

        {/* Content Layer (Z-20) */}
        <div className="relative z-20 w-full h-full max-w-[1600px] mx-auto px-8 flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] gap-16 items-center w-full">

            {/* Left Column: Floating Text */}
            <div className="space-y-10 relative">
              {/* Simulated Neon Contour Line behind text */}
              <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-1 h-[120%] bg-[#39FF14] opacity-50 blur-[4px]" />

              {/* Hood Contour Simulation */}
              <div className="absolute -top-32 left-10 w-[400px] h-[2px] bg-[#39FF14] opacity-70 blur-[2px] rotate-12 shadow-[0_0_15px_#39FF14]" />

              {/* Wheel Arch Contour Simulation */}
              <div className="absolute bottom-[-100px] left-[-50px] w-[300px] h-[300px] border-t-2 border-l-2 border-[#39FF14] rounded-full opacity-60 blur-[3px] rotate-[-45deg] shadow-[0_0_20px_#39FF14]" />

              {/* Side Skirt Contour Simulation */}
              <div className="absolute bottom-[-150px] left-[100px] w-[600px] h-[2px] bg-[#39FF14] opacity-60 blur-[2px] shadow-[0_0_10px_#39FF14]" />

              <div>
                <h2 className="text-[60px] md:text-[80px] leading-[0.9] font-bold tracking-tighter uppercase text-white drop-shadow-[0_0_30px_rgba(57,255,20,0.5)]">
                  DESIGN &<br />
                  <span className="text-[#39FF14] drop-shadow-[0_0_40px_rgba(57,255,20,0.8)]">PERFORMANCE</span>
                </h2>
              </div>
              <p className="text-white text-[20px] leading-[1.8] max-w-xl font-medium drop-shadow-lg">
                Every curve is shaped by the wind. Every line is defined by purpose. The MAP MAVEN SENTINEL is not just a vehicle; it's a testament to aerodynamic perfection and raw, unmatched power.
              </p>
            </div>

            {/* Right Column: Glass Cards Overlaying Car Body */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pl-0 lg:pl-12">
              <GlassCard
                icon={<Zap size={32} className="text-[#39FF14] drop-shadow-[0_0_10px_rgba(57,255,20,0.8)]" />}
                title="AGGRESSIVE AESTHETICS"
                desc="UNMATCHED POWER"
              />
              <GlassCard
                icon={<Target size={32} className="text-[#39FF14] drop-shadow-[0_0_10px_rgba(57,255,20,0.8)]" />}
                title="AERODYNAMIC SCULPTING"
                desc="PURE VELOCITY"
              />
              <GlassCard
                icon={<Gauge size={32} className="text-[#39FF14] drop-shadow-[0_0_10px_rgba(57,255,20,0.8)]" />}
                title="HYBRID PERFORMANCE"
                desc="ELECTRIFYING SPEED"
              />
              <GlassCard
                icon={<Shield size={32} className="text-[#39FF14] drop-shadow-[0_0_10px_rgba(57,255,20,0.8)]" />}
                title="TITANIUM FRAMEWORK"
                desc="LIMITLESS STRENGTH"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interior & Technology Section - Updated to match premium theme */}
      <section className="relative min-h-screen flex items-center py-32 overflow-hidden bg-black border-t border-white/5">
        {/* Background Layer (Z-0) */}
        <div className="absolute inset-0 z-0">
          <img
            src="/frames/robot_interior.jpg"
            alt="Interior background"
            className="w-full h-full object-cover"
            style={{ objectPosition: 'center' }}
          />
        </div>

        {/* Atmospheric Masking Layer (Z-10) - Reduced for Clarity */}
        <div className="absolute inset-0 z-10 bg-black/10" />

        <div className="relative z-20 max-w-7xl mx-auto px-6 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            {/* Left Column: Glass Grid */}
            <div className="order-2 lg:order-1 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="col-span-1 sm:col-span-2 aspect-video glass-card glass-card-glow rounded-3xl overflow-hidden relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-[#32ff7e]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-8 left-8">
                  <div className="text-xs text-neon-green font-bold tracking-widest uppercase mb-2">Interior</div>
                  <div className="text-3xl font-bold uppercase tracking-tighter">Future-Forward Cockpit</div>
                </div>
              </div>
              <GlassCard
                icon={<Cpu size={24} className="text-neon-green" />}
                title="Intuitive Control"
                desc="AI-Powered Interface"
              />
              <GlassCard
                icon={<MoveRight size={24} className="text-neon-green" />}
                title="Quantum Connectivity"
                desc="Seamless Integration"
              />
            </div>

            {/* Right Column: Heading */}
            <div className="order-1 lg:order-2 space-y-12 text-right lg:text-left">
              <div className="space-y-4">
                <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-black tracking-tighter uppercase leading-[0.9] text-white break-words transform-gpu">
                  Interior &<br /><span className="text-neon-green">Technology</span>
                </h2>
              </div>
              <p className="text-white/70 text-xl max-w-lg leading-relaxed font-medium ml-auto lg:ml-0">
                Step into the future. A minimalist cabin designed around the driver, featuring zero-latency haptic controls and an intelligent AI that anticipates your every move.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* Order Section - Overhauled to Image Grid */}
      <section className="bg-[#0a0a0a] border-t border-white/5 relative overflow-hidden">
        <div className="w-full">
          <img
            src="/frames/order_grid.png"
            alt="Feature Grid and Order Options"
            className="w-full h-auto object-cover"
          />
        </div>
      </section>

      <footer className="py-20 px-6 text-center border-t border-white/5 text-white/20 text-xs uppercase tracking-widest">
        &copy; 2026 MAP MAVEN SENTINEL. All Rights Reserved. Transforming the Future.
      </footer>
    </main>
  );
}

function GlassCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="glass-card glass-card-glow p-8 rounded-[16px] group transition-all duration-300 hover:bg-white/[0.05] relative flex flex-col justify-start h-[180px] w-full">
      <div className="absolute inset-0 bg-radial-glow opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative z-10 h-full flex flex-col justify-between items-start">
        <div className="transform group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <div className="space-y-1 w-full text-left">
          <div className="text-white font-bold text-[18px] uppercase tracking-wide group-hover:text-[#39FF14] transition-colors leading-tight">
            {title}
          </div>
          <div className="text-[#39FF14] text-[14px] uppercase tracking-wider font-medium opacity-80 group-hover:opacity-100 transition-opacity">
            {desc}
          </div>
        </div>
      </div>
    </div>
  );
}
