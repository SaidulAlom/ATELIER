import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

export default function SoundscapeToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const activeNodesRef = useRef<(OscillatorNode | AudioBufferSourceNode | BiquadFilterNode)[]>([]);
  const intervalRef = useRef<number | null>(null);

  // Stop soundscape smoothly
  const stopSoundscape = () => {
    if (!audioCtxRef.current || !masterGainRef.current) return;
    
    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;

    // Fade out over 0.8 seconds
    master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.8);

    setTimeout(() => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      activeNodesRef.current.forEach((node) => {
        try {
          if ('stop' in node) node.stop();
          node.disconnect();
        } catch (_) {
          // Ignore already stopped nodes
        }
      });
      activeNodesRef.current = [];
      setIsPlaying(false);
    }, 850);
  };

  // Start soundscape smoothly
  const startSoundscape = async () => {
    try {
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtxRef.current = new AudioCtx();
      }

      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }

      // Master Gain setup
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 2.0); // Gentle background volume
      master.connect(ctx.destination);
      masterGainRef.current = master;

      const nodes: (OscillatorNode | AudioBufferSourceNode | BiquadFilterNode)[] = [];

      // 1. Warm Low-Pass Filtered Drone Oscillators (D Ninth / F Major Ambient Chord)
      const frequencies = [73.42, 110.0, 146.83, 220.0, 329.63]; // D2, A2, D3, A3, E4
      
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(320, ctx.currentTime);
      filter.Q.setValueAtTime(3, ctx.currentTime);
      filter.connect(master);
      nodes.push(filter);

      // LFO filter frequency modulation
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.08; // Very slow breathing motion
      lfoGain.gain.value = 140; // Sweep filter between 180Hz and 460Hz
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();

      frequencies.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();

        // Alternate sine and warm triangle waveforms
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        // Slightly detune for warm analog warmth
        osc.detune.setValueAtTime((idx - 2) * 4, ctx.currentTime);

        oscGain.gain.value = 0.2 / frequencies.length;

        osc.connect(oscGain);
        oscGain.connect(filter);
        osc.start();
        nodes.push(osc);
      });

      // 2. Tape Crackle / Vinyl Noise Floor for Tactile Feel
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = (Math.random() * 2 - 1) * 0.015; // Very subtle noise
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = 'bandpass';
      noiseFilter.frequency.value = 1200;
      noiseFilter.Q.value = 1.2;

      const noiseGain = ctx.createGain();
      noiseGain.gain.value = 0.08;

      whiteNoise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(master);
      whiteNoise.start();
      nodes.push(whiteNoise);

      // 3. Periodic Gentle Pentatonic Chime Accents
      const chimeNotes = [440, 554.37, 659.25, 880, 987.77, 1108.73]; // A4, C#5, E5, A5, B5, C#6
      
      const playChime = () => {
        if (!audioCtxRef.current || !masterGainRef.current) return;
        const noteFreq = chimeNotes[Math.floor(Math.random() * chimeNotes.length)];
        
        const chimeOsc = ctx.createOscillator();
        const chimeGain = ctx.createGain();

        chimeOsc.type = 'sine';
        chimeOsc.frequency.setValueAtTime(noteFreq, ctx.currentTime);

        chimeGain.gain.setValueAtTime(0.0001, ctx.currentTime);
        chimeGain.gain.exponentialRampToValueAtTime(0.03, ctx.currentTime + 0.1);
        chimeGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 3.5);

        chimeOsc.connect(chimeGain);
        chimeGain.connect(masterGainRef.current);

        chimeOsc.start();
        chimeOsc.stop(ctx.currentTime + 3.6);
      };

      intervalRef.current = window.setInterval(playChime, 4500);

      activeNodesRef.current = nodes;
      setIsPlaying(true);
    } catch (err) {
      console.warn('Web Audio playback failed:', err);
    }
  };

  const toggleSound = () => {
    if (isPlaying) {
      stopSoundscape();
    } else {
      startSoundscape();
    }
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close();
      }
    };
  }, []);

  return (
    <button
      onClick={toggleSound}
      className={`group px-3 py-1.5 rounded-full text-xs font-mono flex items-center gap-2 border transition-all duration-300 ${
        isPlaying
          ? 'bg-[#408175]/20 border-[#408175] text-[#B5B9F0] shadow-[0_0_12px_rgba(64,129,117,0.3)]'
          : 'bg-[#2E4540]/30 border-[#2E4540] text-[#A3B8B3] hover:text-[#F5F7F6] hover:bg-[#2E4540]/60'
      }`}
      title={isPlaying ? 'Mute Ambient Soundscape' : 'Enable Ambient Soundscape'}
      aria-label={isPlaying ? 'Mute Soundscape' : 'Enable Soundscape'}
    >
      {isPlaying ? (
        <>
          <Volume2 className="w-3.5 h-3.5 text-[#B5B9F0] animate-pulse" />
          <span className="hidden sm:inline-block tracking-wider uppercase font-bold text-[11px]">
            SOUNDSCAPE
          </span>
          {/* Animated EQ Bars */}
          <div className="flex items-end gap-0.5 h-3">
            <span className="w-0.5 bg-[#B5B9F0] rounded-full animate-[bounce_0.8s_infinite_100ms]" style={{ height: '60%' }} />
            <span className="w-0.5 bg-[#B5B9F0] rounded-full animate-[bounce_0.8s_infinite_300ms]" style={{ height: '100%' }} />
            <span className="w-0.5 bg-[#B5B9F0] rounded-full animate-[bounce_0.8s_infinite_200ms]" style={{ height: '40%' }} />
          </div>
        </>
      ) : (
        <>
          <VolumeX className="w-3.5 h-3.5 text-[#A3B8B3] group-hover:text-[#B5B9F0]" />
          <span className="hidden sm:inline-block tracking-wider uppercase text-[11px]">
            AMBIENCE
          </span>
        </>
      )}
    </button>
  );
}
