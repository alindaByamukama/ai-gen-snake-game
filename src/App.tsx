import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="h-screen bg-[#050505] text-white p-4 sm:p-6 font-sans flex flex-col gap-4 overflow-hidden select-none">
      
      {/* Header Section */}
      <header className="flex justify-between items-center bg-[#111111] border border-[#222222] rounded-2xl px-6 sm:px-8 py-4 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-cyan-500 rounded-full shadow-[0_0_15px_#06b6d4]"></div>
          <h1 className="text-xl sm:text-2xl font-black tracking-tighter uppercase italic text-cyan-400">Synth-Stride</h1>
        </div>
        <div className="hidden sm:flex gap-6 text-sm font-mono tracking-widest text-zinc-500">
          <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span> LIVE ENGINE</span>
          <span>V.2.0.44</span>
        </div>
      </header>

      {/* Main Bento Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 grid-rows-none lg:grid-rows-6 gap-4 flex-grow min-h-0 overflow-y-auto lg:overflow-hidden pb-4 lg:pb-0">
        
        {/* Play Area Container */}
        <div className="col-span-1 lg:col-span-6 lg:row-span-6 bg-[#111111] border border-[#222222] rounded-3xl p-4 flex flex-col relative overflow-hidden order-1 h-[500px] lg:h-auto">
          <SnakeGame />
        </div>

        {/* Playlist / Queue Container Placeholder */}
        <div className="col-span-1 lg:col-span-3 lg:row-span-4 bg-[#111111] border border-[#222222] rounded-3xl p-6 flex flex-col overflow-hidden relative order-3 lg:order-2">
           <h3 className="text-sm uppercase tracking-widest text-zinc-500 font-bold mb-4 font-sans">Queue</h3>
           <div className="space-y-3 font-sans">
             <div className="group flex items-center gap-3 p-3 bg-zinc-900/50 rounded-xl border border-transparent hover:border-cyan-500/50 transition-all cursor-pointer">
               <div className="w-10 h-10 shrink-0 bg-cyan-950 rounded flex items-center justify-center text-cyan-400 font-bold italic">01</div>
               <div className="flex-grow min-w-0">
                 <p className="text-sm font-bold truncate">Neon Odyssey</p>
                 <p className="text-xs text-zinc-500">Neural Synth</p>
               </div>
             </div>
             <div className="group flex items-center gap-3 p-3 bg-cyan-500/10 rounded-xl border border-cyan-500/50 transition-all cursor-pointer">
               <div className="w-10 h-10 shrink-0 bg-cyan-500 rounded flex items-center justify-center text-black font-bold italic">02</div>
               <div className="flex-grow min-w-0">
                 <p className="text-sm font-bold truncate">Cyber Drift</p>
                 <p className="text-xs text-cyan-500">DeepMind DJ</p>
               </div>
               <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-ping"></div>
             </div>
             <div className="group flex items-center gap-3 p-3 bg-zinc-900/50 rounded-xl border border-transparent hover:border-cyan-500/50 transition-all cursor-pointer">
               <div className="w-10 h-10 shrink-0 bg-zinc-800 rounded flex items-center justify-center text-zinc-500 font-bold italic">03</div>
               <div className="flex-grow min-w-0">
                 <p className="text-sm font-bold truncate">Glitch Protocol</p>
                 <p className="text-xs text-zinc-500">T-800 Beats</p>
               </div>
             </div>
           </div>
           <div className="mt-auto pt-4 hidden lg:block">
             <div className="bg-zinc-900/80 rounded-xl p-4 border border-zinc-800 flex items-center justify-between">
               <p className="text-xs font-mono text-zinc-500">BPM: 128</p>
               <p className="text-xs font-mono text-zinc-500">KEY: Dm</p>
             </div>
           </div>
        </div>

        {/* Music Player Container */}
        <div className="col-span-1 lg:col-span-3 lg:row-span-4 bg-[#111111] border border-[#222222] rounded-3xl p-6 flex flex-col overflow-hidden relative order-2 lg:order-3">
          <MusicPlayer />
        </div>

        {/* Game Stats Mini Card Container */}
        <div className="col-span-1 lg:col-span-3 lg:row-span-2 bg-[#111111] border border-[#222222] rounded-3xl p-6 flex flex-col justify-center order-4 lg:order-4">
          <p className="text-[10px] uppercase tracking-widest text-zinc-500 mb-2 font-bold font-sans">Snake Level</p>
          <div className="flex items-end gap-2">
            <span className="text-5xl font-black italic text-white flex items-end">12</span>
            <span className="text-lime-400 font-bold mb-2">+20% SPD</span>
          </div>
          <div className="mt-4 flex gap-1">
            <div className="h-1.5 flex-grow bg-lime-500 rounded-full"></div>
            <div className="h-1.5 flex-grow bg-lime-500 rounded-full"></div>
            <div className="h-1.5 flex-grow bg-lime-500 rounded-full"></div>
            <div className="h-1.5 flex-grow bg-zinc-800 rounded-full"></div>
            <div className="h-1.5 flex-grow bg-zinc-800 rounded-full"></div>
          </div>
        </div>

        {/* Terminal Activity Mini Card Container */}
        <div className="col-span-1 lg:col-span-3 lg:row-span-2 bg-[#111111] border border-[#222222] rounded-3xl p-5 overflow-hidden flex flex-col order-5 lg:order-5">
          <p className="text-[10px] uppercase tracking-widest text-zinc-500 mb-2 font-bold font-sans">Game Log</p>
          <div className="font-mono text-xs space-y-1 text-zinc-400 font-pixel tracking-wider">
            <p><span className="text-lime-500">[SYS]</span> Snake extended (+10)</p>
            <p><span className="text-cyan-500">[MUS]</span> Track beat matched</p>
            <p><span className="text-red-500">[WRN]</span> Proximity danger high</p>
            <p><span className="text-zinc-600">[MSG]</span> Achievement: Rave</p>
          </div>
        </div>

      </div>
    </div>
  );
}
