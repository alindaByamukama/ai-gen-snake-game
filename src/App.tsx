import React, { useState, useCallback } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

const TRACKS = [
  { id: 1, title: 'Neon Odyssey', artist: 'Neural Synth', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', bpm: 128, key: 'Dm' },
  { id: 2, title: 'Cyber Drift', artist: 'DeepMind DJ', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', bpm: 140, key: 'Cm' },
  { id: 3, title: 'Glitch Protocol', artist: 'T-800 Beats', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3', bpm: 115, key: 'Em' },
];

export default function App() {
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [logs, setLogs] = useState<string[]>(['[MSG] Booting Neon Core']);

  const level = Math.floor(score / 50) + 1;
  const speedMultiplier = 1 + (level - 1) * 0.2;

  const handleScoreUpdate = useCallback((s: number, h: number) => {
    setScore(s);
    setHighScore(h);
  }, []);

  const handleLog = useCallback((msg: string) => {
    setLogs(prev => [msg, ...prev].slice(0, 6));
  }, []);

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const nextTrack = () => {
    const next = (trackIndex + 1) % TRACKS.length;
    setTrackIndex(next);
    setIsPlaying(true);
    handleLog(`[MUS] Loading track: ${TRACKS[next].title}`);
  };
  
  const prevTrack = () => {
    const prev = (trackIndex - 1 + TRACKS.length) % TRACKS.length;
    setTrackIndex(prev);
    setIsPlaying(true);
    handleLog(`[MUS] Loading track: ${TRACKS[prev].title}`);
  };

  const selectTrack = (index: number) => {
    if (trackIndex === index && isPlaying) return;
    setTrackIndex(index);
    setIsPlaying(true);
    handleLog(`[MUS] Switched to track: ${TRACKS[index].title}`);
  };

  return (
    <div className="h-full min-h-screen lg:h-screen lg:min-h-0 bg-[#050505] text-white p-4 sm:p-6 font-sans flex flex-col gap-4 overflow-y-auto lg:overflow-hidden select-none">
      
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
      <div className="grid grid-cols-1 lg:grid-cols-12 grid-rows-none lg:grid-rows-6 gap-4 flex-grow min-h-0 overflow-y-auto lg:overflow-visible pb-4 lg:pb-0">
        
        {/* Play Area Container */}
        <div className="col-span-1 lg:col-span-6 lg:row-span-6 bg-[#111111] border border-[#222222] rounded-3xl p-4 flex flex-col relative overflow-hidden order-1 h-[500px] lg:h-auto">
          <SnakeGame 
            speedMultiplier={speedMultiplier} 
            onScoreUpdate={handleScoreUpdate} 
            onLog={handleLog} 
          />
        </div>

        {/* Playlist / Queue Container */}
        <div className="col-span-1 lg:col-span-3 lg:row-span-4 bg-[#111111] border border-[#222222] rounded-3xl p-6 flex flex-col overflow-hidden relative order-3 lg:order-2">
           <h3 className="text-sm uppercase tracking-widest text-zinc-500 font-bold mb-4 font-sans shrink-0">Queue</h3>
           <div className="space-y-3 font-sans overflow-y-auto pr-2 flex-grow [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-zinc-800 [&::-webkit-scrollbar-thumb]:rounded-full">
             {TRACKS.map((track, i) => {
               const isActive = i === trackIndex;
               return (
                 <div 
                   key={track.id} 
                   onClick={() => selectTrack(i)} 
                   className={`group flex items-center gap-3 p-3 rounded-xl border transition-all cursor-pointer ${isActive ? 'bg-cyan-500/10 border-cyan-500/50' : 'bg-zinc-900/50 border-transparent hover:border-cyan-500/50'}`}
                 >
                   <div className={`w-10 h-10 shrink-0 rounded flex items-center justify-center font-bold italic ${isActive ? 'bg-cyan-500 text-black' : 'bg-zinc-800 text-zinc-500'}`}>0{i+1}</div>
                   <div className="flex-grow min-w-0">
                     <p className="text-sm font-bold truncate">{track.title}</p>
                     <p className={`text-xs ${isActive ? 'text-cyan-500' : 'text-zinc-500'}`}>{track.artist}</p>
                   </div>
                   {isActive && isPlaying && <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-ping"></div>}
                 </div>
               );
             })}
           </div>
           <div className="mt-4 pt-4 hidden lg:block shrink-0 border-t border-zinc-800/50">
             <div className="bg-zinc-900/80 rounded-xl p-4 border border-zinc-800 flex items-center justify-between">
               <p className="text-xs font-mono text-zinc-500">BPM: {TRACKS[trackIndex].bpm}</p>
               <p className="text-xs font-mono text-zinc-500">KEY: {TRACKS[trackIndex].key}</p>
             </div>
           </div>
        </div>

        {/* Music Player Container */}
        <div className="col-span-1 lg:col-span-3 lg:row-span-4 bg-[#111111] border border-[#222222] rounded-3xl p-6 flex flex-col overflow-hidden relative order-2 lg:order-3">
          <MusicPlayer 
            track={TRACKS[trackIndex]} 
            isPlaying={isPlaying} 
            togglePlay={togglePlay} 
            nextTrack={nextTrack} 
            prevTrack={prevTrack} 
          />
        </div>

        {/* Game Stats Mini Card Container */}
        <div className="col-span-1 lg:col-span-3 lg:row-span-2 bg-[#111111] border border-[#222222] rounded-3xl p-6 flex flex-col justify-center order-4 lg:order-4 shadow-[inset_0_0_20px_rgba(132,204,22,0.05)]">
          <p className="text-[10px] uppercase tracking-widest text-zinc-500 mb-2 font-bold font-sans">Snake Level</p>
          <div className="flex items-end gap-2">
            <span className="text-5xl font-black italic text-white flex items-end">{level.toString().padStart(2, '0')}</span>
            <span className="text-lime-400 font-bold mb-2">+{(speedMultiplier * 100 - 100).toFixed(0)}% SPD</span>
          </div>
          <div className="mt-4 flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => {
               const progressLimit = (score % 50) / 10;
               return <div key={i} className={`h-1.5 flex-grow rounded-full ${i < progressLimit ? 'bg-lime-500 shadow-[0_0_5px_#65a30d]' : 'bg-zinc-800'}`}></div>;
            })}
          </div>
        </div>

        {/* Terminal Activity Mini Card Container */}
        <div className="col-span-1 lg:col-span-3 lg:row-span-2 bg-[#111111] border border-[#222222] rounded-3xl p-5 overflow-hidden flex flex-col order-5 lg:order-5">
          <p className="text-[10px] uppercase tracking-widest text-zinc-500 mb-2 font-bold font-sans">Game Log</p>
          <div className="font-mono text-[10px] leading-tight space-y-1.5 text-zinc-400 font-pixel tracking-wider line-clamp-4 overflow-hidden">
             {logs.map((log, i) => (
                <p key={i} className={`truncate ${i === 0 ? 'text-white drop-shadow-[0_0_2px_rgba(255,255,255,0.5)]' : 'opacity-60'}`}>
                  {log.includes('[SYS]') && <span className="text-lime-500 font-bold">[SYS]</span>}
                  {log.includes('[MUS]') && <span className="text-cyan-500 font-bold">[MUS]</span>}
                  {log.includes('[WRN]') && <span className="text-red-500 font-bold">[WRN]</span>}
                  {log.includes('[MSG]') && <span className="text-zinc-500 font-bold">[MSG]</span>}
                  {' '}{log.replace(/\[\w+\]\s*/, '')}
                </p>
              ))}
          </div>
        </div>

      </div>
    </div>
  );
}
