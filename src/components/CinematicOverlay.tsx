import React, { useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Camera,
  Maximize,
  Sliders,
} from 'lucide-react';
import { AnimationPhase, CameraPreset, ColorTheme } from '../types';
import { soundEngine } from '../audio/soundEngine';

interface CinematicOverlayProps {
  phase: AnimationPhase;
  isPlaying: boolean;
  progress: number;
  duration: number;
  playbackSpeed: number;
  cameraPreset: CameraPreset;
  colorTheme: ColorTheme;
  particleCount: number;
  letterbox: boolean;
  muted: boolean;
  volume: number;
  ecgBeatTrigger: boolean;
  onPlayToggle: () => void;
  onReplay: () => void;
  onScrub: (progress: number) => void;
  onSpeedChange: (speed: number) => void;
  onCameraPresetChange: (preset: CameraPreset) => void;
  onColorThemeChange: (theme: ColorTheme) => void;
  onParticleCountChange: (count: number) => void;
  onLetterboxToggle: () => void;
  onMuteToggle: () => void;
  onVolumeChange: (vol: number) => void;
  onEnterKiosk: () => void;
}

export const CinematicOverlay: React.FC<CinematicOverlayProps> = ({
  isPlaying,
  progress,
  cameraPreset,
  colorTheme,
  muted,
  onPlayToggle,
  onReplay,
  onCameraPresetChange,
  onColorThemeChange,
  onMuteToggle,
}) => {
  const [showControls, setShowControls] = useState(true);
  const [showCameraMenu, setShowCameraMenu] = useState(false);

  const cameraOptions: { id: CameraPreset; label: string }[] = [
    { id: 'dolly_hero', label: 'Cinematic Dolly' },
    { id: 'dna_focus', label: 'DNA Focus' },
    { id: 'ecg_horizon', label: 'Horizon Angle' },
    { id: 'free_orbit', label: '3D Orbit View' },
  ];

  const themes: { id: ColorTheme; name: string; hex: string }[] = [
    { id: 'cyan_emerald', name: 'Cyan & Emerald', hex: '#00F5D4' },
    { id: 'cyber_amethyst', name: 'Amethyst Neon', hex: '#A855F7' },
    { id: 'solar_biotech', name: 'Solar Gold', hex: '#FBBF24' },
    { id: 'deep_monolith', name: 'Deep Cyan', hex: '#38BDF8' },
  ];

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6 z-20 select-none">
      {/* Top Cinematic Letterbox Minimal Shading */}
      <div className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-b from-black/80 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/90 to-transparent pointer-events-none" />

      {/* Top Right Quick Toggles */}
      <div className="w-full flex items-center justify-end pointer-events-auto gap-2">
        <button
          onClick={() => setShowControls((prev) => !prev)}
          title="Toggle Controls"
          className="px-3 py-1.5 rounded-full bg-slate-900/60 hover:bg-slate-800/80 text-cyan-400/80 hover:text-cyan-300 border border-cyan-500/20 backdrop-blur-md text-xs font-mono transition-all flex items-center gap-1.5 cursor-pointer shadow-lg"
        >
          <Sliders className="w-3.5 h-3.5" />
          <span>{showControls ? 'Minimal' : 'Controls'}</span>
        </button>
      </div>

      {/* Bottom Floating Minimal Control Bar */}
      {showControls && (
        <div className="w-full flex flex-col items-center gap-3 pointer-events-auto z-30 mb-2">
          {/* Subtle Progress Bar */}
          <div className="w-64 sm:w-80 h-1 bg-slate-800/80 rounded-full overflow-hidden border border-cyan-500/20 backdrop-blur-sm">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-75 rounded-full"
              style={{ width: `${Math.min(100, Math.max(0, progress * 100))}%` }}
            />
          </div>

          {/* Minimalist Glass Action Dock */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-950/80 border border-cyan-500/30 backdrop-blur-xl shadow-2xl">
            {/* Replay 3D Intro */}
            <button
              onClick={() => {
                soundEngine.playWhoosh(1.8);
                onReplay();
              }}
              title="Replay 3D Intro Animation"
              className="p-2 rounded-full bg-cyan-500/20 hover:bg-cyan-500/40 text-cyan-300 transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            {/* Play / Pause */}
            <button
              onClick={() => {
                soundEngine.playClick();
                onPlayToggle();
              }}
              title={isPlaying ? 'Pause Animation' : 'Play Animation'}
              className="p-2 rounded-full bg-slate-800/80 hover:bg-slate-700 text-white transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>

            {/* Divider */}
            <div className="w-[1px] h-4 bg-slate-700" />

            {/* Color Themes */}
            <div className="flex items-center gap-1.5 px-1">
              {themes.map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => onColorThemeChange(theme.id)}
                  title={theme.name}
                  className={`w-4 h-4 rounded-full transition-transform cursor-pointer ${
                    colorTheme === theme.id ? 'ring-2 ring-white scale-125' : 'opacity-70 hover:opacity-100 hover:scale-110'
                  }`}
                  style={{ backgroundColor: theme.hex }}
                />
              ))}
            </div>

            {/* Divider */}
            <div className="w-[1px] h-4 bg-slate-700" />

            {/* Camera View Switcher */}
            <div className="relative">
              <button
                onClick={() => setShowCameraMenu((prev) => !prev)}
                title="Camera Presets"
                className={`p-2 rounded-full transition-all cursor-pointer ${
                  showCameraMenu ? 'bg-cyan-500/30 text-cyan-300' : 'bg-slate-800/80 hover:bg-slate-700 text-slate-300'
                }`}
              >
                <Camera className="w-4 h-4" />
              </button>

              {showCameraMenu && (
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 bg-slate-950/95 border border-cyan-500/30 backdrop-blur-xl rounded-2xl p-2 min-w-[150px] shadow-2xl flex flex-col gap-1 z-50">
                  {cameraOptions.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => {
                        onCameraPresetChange(opt.id);
                        setShowCameraMenu(false);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-left text-xs font-mono transition-all cursor-pointer ${
                        cameraPreset === opt.id
                          ? 'bg-cyan-500/20 text-cyan-300 font-bold'
                          : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Sound Toggle */}
            <button
              onClick={() => {
                soundEngine.init();
                onMuteToggle();
              }}
              title={muted ? 'Unmute Audio' : 'Mute Audio'}
              className="p-2 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              {muted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
            </button>

            {/* Fullscreen */}
            <button
              onClick={toggleFullscreen}
              title="Toggle Fullscreen"
              className="p-2 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Maximize className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
