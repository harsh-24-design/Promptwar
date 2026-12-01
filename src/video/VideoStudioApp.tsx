import React, { useEffect, useRef, useState } from 'react';
import { Player, PlayerRef } from '@remotion/player';
import { CmHelplineExplainerVideo } from './CmHelplineVideo';
import {
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_SCENES,
  VIDEO_TOTAL_FRAMES,
  VIDEO_WIDTH,
} from './videoScenes';
import { Check, Copy, Download, ExternalLink, Film, Play, Pause, RotateCcw } from 'lucide-react';

export const VideoStudioApp: React.FC = () => {
  const isRenderMode =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('render') === '1';
  const playerRef = useRef<PlayerRef>(null);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [isPlaying, setIsPlaying] = useState(!isRenderMode);
  const [copiedScript, setCopiedScript] = useState(false);

  useEffect(() => {
    if (!isRenderMode) return;
    (window as any).__seekFrame = (frame: number) =>
      new Promise<void>((resolve) => {
        playerRef.current?.pause();
        playerRef.current?.seekTo(frame);
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
      });
    return () => {
      delete (window as any).__seekFrame;
    };
  }, [isRenderMode]);

  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;

    const onFrameUpdate = (e: { detail: { frame: number } }) => {
      setCurrentFrame(e.detail.frame);
    };
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    player.addEventListener('frameupdate', onFrameUpdate as any);
    player.addEventListener('play', onPlay);
    player.addEventListener('pause', onPause);

    return () => {
      player.removeEventListener('frameupdate', onFrameUpdate as any);
      player.removeEventListener('play', onPlay);
      player.removeEventListener('pause', onPause);
    };
  }, []);

  const activeScene =
    VIDEO_SCENES.find(
      (s) => currentFrame >= s.startFrame && currentFrame < s.startFrame + s.durationFrames
    ) || VIDEO_SCENES[0];

  const handleJumpToScene = (startFrame: number) => {
    playerRef.current?.seekTo(startFrame);
    playerRef.current?.play();
  };

  const handleCopyScript = () => {
    const text = VIDEO_SCENES.map(
      (s) => `Scene ${s.number}: ${s.title}\n"${s.voiceoverHinglish}"`
    ).join('\n\n');
    navigator.clipboard?.writeText(text);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2000);
  };

  const currentSec = (currentFrame / VIDEO_FPS).toFixed(1);
  const totalSec = (VIDEO_TOTAL_FRAMES / VIDEO_FPS).toFixed(0);

  if (isRenderMode) {
    return (
      <div className="w-screen h-screen bg-black overflow-hidden">
        <Player
          ref={playerRef}
          component={CmHelplineExplainerVideo}
          durationInFrames={VIDEO_TOTAL_FRAMES}
          fps={VIDEO_FPS}
          compositionWidth={VIDEO_WIDTH}
          compositionHeight={VIDEO_HEIGHT}
          style={{ width: '100vw', height: '100vh' }}
          controls={false}
          autoPlay={false}
          loop={false}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-20">
        <div className="h-1 bg-gradient-to-r from-orange-500 via-white to-emerald-500" />
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow">
              <Film className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-extrabold tracking-tight">
                CM Helpline 181 — Remotion Animated Explainer Video (Hinglish)
              </h1>
              <p className="text-xs text-slate-400">
                1m 46s Full HD (1920×1080 @ 30fps) • Neural Hindi Voiceover + Every Feature Explained
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="/cm-helpline-181-explainer.mp4"
              download="CM_Helpline_181_Explainer_Hinglish.mp4"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow"
            >
              <Download className="w-3.5 h-3.5" />
              Download Video (MP4)
            </a>

            <button
              type="button"
              onClick={handleCopyScript}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200"
            >
              {copiedScript ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-indigo-400" />}
              {copiedScript ? 'Script Copied!' : 'Copy Hinglish Script'}
            </button>

            <a
              href="/"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold shadow"
            >
              Open Live Dashboard <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Studio Grid */}
      <main className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 py-5 grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1">
        {/* Video Player Column */}
        <div className="lg:col-span-8 space-y-4">
          <div className="rounded-2xl overflow-hidden border border-slate-800 bg-black shadow-2xl">
            <Player
              ref={playerRef}
              component={CmHelplineExplainerVideo}
              durationInFrames={VIDEO_TOTAL_FRAMES}
              fps={VIDEO_FPS}
              compositionWidth={VIDEO_WIDTH}
              compositionHeight={VIDEO_HEIGHT}
              style={{ width: '100%', aspectRatio: '16 / 9' }}
              controls
              autoPlay
              loop
            />
          </div>

          {/* Transport + Info Bar */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => (isPlaying ? playerRef.current?.pause() : playerRef.current?.play())}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isPlaying ? 'Pause' : 'Play'}
              </button>
              <button
                type="button"
                onClick={() => handleJumpToScene(0)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Restart
              </button>
            </div>

            <div className="text-xs font-mono text-slate-400">
              Time: <strong className="text-white">{currentSec}s</strong> / {totalSec}s • Frame{' '}
              <strong className="text-indigo-400">{currentFrame}</strong> / {VIDEO_TOTAL_FRAMES}
            </div>
          </div>
        </div>

        {/* Synced Scenes & Hinglish Voiceover List */}
        <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col max-h-[680px]">
          <div className="px-4 py-3 border-b border-slate-800 bg-slate-900/90">
            <h2 className="text-sm font-bold text-white">
              Scenes & Synced Hinglish Voiceover (7 Scenes)
            </h2>
            <p className="text-[11px] text-slate-400">
              Kisi bhi scene par click karke seedhe us part par jump karein
            </p>
          </div>

          <div className="divide-y divide-slate-800/80 overflow-y-auto flex-1">
            {VIDEO_SCENES.map((scene) => {
              const isActive = scene.id === activeScene.id;
              const startSec = Math.round(scene.startFrame / VIDEO_FPS);
              const endSec = Math.round((scene.startFrame + scene.durationFrames) / VIDEO_FPS);
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => handleJumpToScene(scene.startFrame)}
                  className={`w-full text-left p-3.5 transition-colors ${
                    isActive
                      ? 'bg-indigo-600/20 border-l-4 border-l-indigo-500'
                      : 'hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span
                      className={`text-xs font-bold ${
                        isActive ? 'text-indigo-300' : 'text-slate-200'
                      }`}
                    >
                      Scene {scene.number}: {scene.title}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                      {Math.floor(startSec / 60)}:{String(startSec % 60).padStart(2, '0')}–
                      {Math.floor(endSec / 60)}:{String(endSec % 60).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    "{scene.voiceoverHinglish}"
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
};
