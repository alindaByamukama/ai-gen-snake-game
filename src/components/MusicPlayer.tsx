import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Disc, Volume2, Waves } from 'lucide-react';

interface MusicPlayerProps {
  track: { title: string; artist: string; url: string; };
  isPlaying: boolean;
  togglePlay: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
}

export default function MusicPlayer({ track, isPlaying, togglePlay, nextTrack, prevTrack }: MusicPlayerProps) {
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback prevented:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, track.url]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setProgress(audioRef.current.currentTime);
      setDuration(audioRef.current.duration || 0);
    }
  };

  const handleTrackEnd = () => {
    nextTrack();
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="h-full flex flex-col justify-between overflow-hidden relative font-sans">
      <div className="absolute -top-12 -left-12 w-32 h-32 bg-cyan-500/10 blur-3xl pointer-events-none"></div>
      
      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        src={track.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
        onLoadedMetadata={handleTimeUpdate}
      />

      <div className="z-10">
        <p className="text-[10px] uppercase tracking-widest text-zinc-500 mb-6 font-bold flex justify-between items-center">
          <span>Now Playing</span>
          {isPlaying && <span className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_5px_#06b6d4] animate-pulse"></span>}
        </p>
        
        {/* Abstract Art / Equalizer */}
        <div className="aspect-square w-full bg-gradient-to-br from-cyan-900 to-black rounded-xl border border-cyan-500/30 flex items-center justify-center mb-6 overflow-hidden relative group cursor-pointer transition-all hover:border-cyan-500/60" onClick={togglePlay}>
           <div className={`absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cyan-400 via-transparent to-transparent ${isPlaying ? 'animate-pulse' : ''}`}></div>
           {!isPlaying ? (
             <Play className="w-16 h-16 text-cyan-400/80 group-hover:scale-110 transition-transform drop-shadow-[0_0_15px_#06b6d4]" fill="currentColor" />
           ) : (
             <div className="flex gap-2 items-center h-16">
               {[1,2,3,4,5].map((bar) => (
                 <div
                   key={bar}
                   className="w-3 bg-cyan-400 rounded-sm shadow-[0_0_10px_#06b6d4] transition-all"
                   style={{
                     height: `${30 + bar * 10}%`,
                     animation: `pulse ${0.5 + bar * 0.1}s infinite alternate`
                   }}
                 />
               ))}
             </div>
           )}
        </div>
        
        {/* Track Title */}
        <h2 className="text-xl sm:text-2xl font-bold truncate text-white">{track.title}</h2>
        <p className="text-cyan-500 text-sm font-medium">{track.artist}</p>
      </div>

      <div className="space-y-6 pt-4 z-10 w-full mt-auto">
        {/* Progress Bar */}
        <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden cursor-pointer" onClick={(e) => {
            if(audioRef.current && duration) {
              const rect = e.currentTarget.getBoundingClientRect();
              const percent = (e.clientX - rect.left) / rect.width;
              audioRef.current.currentTime = percent * duration;
            }
        }}>
          <div 
            className="bg-cyan-500 h-full shadow-[0_0_10px_#06b6d4] transition-all duration-100 ease-linear"
            style={{ width: `${duration ? (progress / duration) * 100 : 0}%` }}
          />
        </div>
        
        {/* Controls */}
        <div className="flex justify-between items-center w-full">
          <button 
            onClick={prevTrack} 
            className="text-zinc-500 hover:text-white transition-colors"
          >
            <SkipBack className="w-6 h-6" fill="currentColor" />
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-14 h-14 bg-cyan-500 rounded-full flex items-center justify-center p-0 shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:scale-105 active:scale-95 transition-transform"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 text-black" fill="currentColor" />
            ) : (
              <Play className="w-6 h-6 text-black ml-1" fill="currentColor" />
            )}
          </button>
          
          <button 
            onClick={nextTrack} 
            className="text-zinc-500 hover:text-white transition-colors"
          >
            <SkipForward className="w-6 h-6" fill="currentColor" />
          </button>
        </div>
      </div>

    </div>
  );
}
