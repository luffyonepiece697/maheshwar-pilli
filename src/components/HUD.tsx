import React from 'react';
import { motion } from 'motion/react';
import { Terminal, Cpu, Globe, Network, Mail, Linkedin, Github, Layout } from 'lucide-react';
import { cn } from '../lib/utils';

interface NavItemProps {
  id: string;
  label: string;
  icon: React.ReactNode;
  active: boolean;
  onClick: () => void;
}

const NavItem = ({ id, label, icon, active, onClick }: NavItemProps) => (
  <button
    onClick={(e) => {
      e.stopPropagation();
      onClick();
    }}
    className={cn(
      "flex flex-col items-center justify-center p-3 transition-all duration-300 group relative pointer-events-auto",
      active ? "text-cyan-400 scale-110" : "text-white/40 hover:text-white/80 hover:scale-105"
    )}
  >
    <div className={cn(
      "p-2 rounded-lg mb-1 transition-all",
      active ? "bg-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.5)]" : "bg-white/5"
    )}>
      {icon}
    </div>
    <span className="text-[10px] font-mono uppercase tracking-widest">{label}</span>
    {active && (
      <motion.div 
        layoutId="nav-glow"
        className="absolute -inset-1 bg-cyan-500/10 blur-xl rounded-full -z-10"
      />
    )}
  </button>
);

export const HUD: React.FC<{ activeTab: string, setActiveTab: (t: string) => void }> = ({ activeTab, setActiveTab }) => {
  return (
    <div className="fixed inset-0 pointer-events-none z-40">
      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-black/80 to-transparent flex items-center justify-between px-10 border-b border-white/5 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full border-2 border-cyan-500/50 flex items-center justify-center overflow-hidden bg-black">
            <div className="w-6 h-6 bg-cyan-500 rounded-sm animate-pulse" />
          </div>
          <div>
            <div className="text-white font-mono text-sm font-bold tracking-tighter uppercase">MAHESHWAR PILLI</div>
            <div className="flex items-center gap-2">
              <div className="text-cyan-500/50 font-mono text-[10px] uppercase tracking-widest">Systems Engineer @ TCS</div>
              <div className="w-1 h-1 rounded-full bg-white/20" />
              <div className="text-yellow-500/80 font-mono text-[9px] uppercase tracking-tighter border border-yellow-500/20 px-1.5 rounded">GCP Professional</div>
              <div className="w-1 h-1 rounded-full bg-white/20" />
              <div className="text-amber-400/80 font-mono text-[9px] uppercase tracking-tighter border border-amber-400/20 px-1.5 rounded">Star of the Month</div>
            </div>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-8 font-mono text-[10px] text-white/40 uppercase tracking-[0.2em]">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            SYSTEM ONLINE
          </div>
          <div>LATENCY: 14MS</div>
          <div>CORE: JAVA 21</div>
        </div>
      </div>

      {/* Side Navigation */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col gap-4 pointer-events-auto">
        <NavItem id="overview" label="System" icon={<Cpu size={20} />} active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} />
        <NavItem id="skills" label="Galaxy" icon={<Globe size={20} />} active={activeTab === 'skills'} onClick={() => setActiveTab('skills')} />
        <NavItem id="projects" label="Terminal" icon={<Terminal size={20} />} active={activeTab === 'projects'} onClick={() => setActiveTab('projects')} />
        <NavItem id="experience" label="Network" icon={<Network size={20} />} active={activeTab === 'experience'} onClick={() => setActiveTab('experience')} />
        <NavItem id="about" label="Architecture" icon={<Layout size={20} />} active={activeTab === 'about'} onClick={() => setActiveTab('about')} />
      </div>

      {/* Bottom Status */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[90%] md:w-[600px] h-12 bg-black/40 border border-white/10 rounded-full backdrop-blur-xl flex items-center justify-between px-6 pointer-events-auto">
        <div className="flex gap-4">
          <a href="mailto:luffyonepiece697@gmail.com" className="text-white/60 hover:text-cyan-400 transition-colors"><Mail size={18} /></a>
          <a href="https://www.linkedin.com/in/maheshwar-pilli14/" className="text-white/60 hover:text-cyan-400 transition-colors"><Linkedin size={18} /></a>
          <a href="https://github.com/luffyonepiece697/" className="text-white/60 hover:text-cyan-400 transition-colors"><Github size={18} /></a>
        </div>
        <div className="text-[10px] font-mono text-cyan-500/50 uppercase tracking-widest">
          {activeTab.toUpperCase()} MODULE LOADED
        </div>
        <div className="text-[10px] font-mono text-white/20 uppercase tracking-tighter">
          Credits and rights belong to @Maheshwar {new Date().getFullYear() === 2026 ? '2026' : `2026 - ${new Date().getFullYear()}`}
        </div>
      </div>

      {/* Corner Accents */}
      <div className="absolute top-20 right-10 w-32 h-32 border-t border-r border-cyan-500/20 pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-32 h-32 border-b border-l border-cyan-500/20 pointer-events-none" />
    </div>
  );
};
