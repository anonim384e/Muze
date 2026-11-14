import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  Headphones,
  Pause,
  Play,
  RotateCcw,
  Volume2,
} from 'lucide-react';
import {
  AUDIO_GUIDE_TRACKS,
  Language,
  VIRTUAL_TOUR_SCENES,
} from '../data/museumData';
import { MuseumImage } from './MuseumImage';

interface DigitalExperienceSectionProps {
  lang: Language;
  requestedTrackId: string | null;
  onInspectArtifact: (artifactId: string) => void;
}

export const DigitalExperienceSection: React.FC<DigitalExperienceSectionProps> = ({
  lang,
  requestedTrackId,
  onInspectArtifact,
}) => {
  // 360 Virtual Tour State
  const [sceneIndex, setSceneIndex] = useState(0);
  const [panPercent, setPanPercent] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [autoDrift, setAutoDrift] = useState(false);
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(
    VIRTUAL_TOUR_SCENES[0].hotspots[0].id
  );
  const dragStartX = useRef<number | null>(null);
  const panAtDragStart = useRef<number>(50);

  const activeScene = VIRTUAL_TOUR_SCENES[sceneIndex];
  const activeHotspot =
    activeScene.hotspots.find((h) => h.id === activeHotspotId) || activeScene.hotspots[0];

  useEffect(() => {
    setActiveHotspotId(activeScene.hotspots[0]?.id || null);
    setPanPercent(50);
  }, [sceneIndex, activeScene.hotspots]);

  useEffect(() => {
    if (!autoDrift) return;
    const id = window.setInterval(() => {
      setPanPercent((prev) => {
        const next = prev + 0.35;
        return next > 90 ? 10 : next;
      });
    }, 30);
    return () => window.clearInterval(id);
  }, [autoDrift]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setAutoDrift(false);
    setIsDragging(true);
    dragStartX.current = e.clientX;
    panAtDragStart.current = panPercent;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    const nextPan = Math.min(95, Math.max(5, panAtDragStart.current - delta * 0.14));
    setPanPercent(nextPan);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartX.current = null;
  };

  // Audio Guide State (Real Web Speech API + progress timer)
  const [activeTrackIndex, setActiveTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioDescriptionMode, setAudioDescriptionMode] = useState(false);
  const [playbackRate, setPlaybackRate] = useState<1 | 1.25 | 1.5>(1);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [speechSupported] = useState(
    () => typeof window !== 'undefined' && 'speechSynthesis' in window
  );

  const activeTrack = AUDIO_GUIDE_TRACKS[activeTrackIndex];

  useEffect(() => {
    if (!requestedTrackId) return;
    const idx = AUDIO_GUIDE_TRACKS.findIndex((t) => t.id === requestedTrackId);
    if (idx !== -1) {
      setActiveTrackIndex(idx);
      setElapsedSec(0);
      setIsPlaying(false);
      if (speechSupported) {
        window.speechSynthesis.cancel();
      }
      const el = document.getElementById('sesli-rehber');
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [requestedTrackId, speechSupported]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setElapsedSec((prev) => {
        if (prev + 1 >= activeTrack.durationSec) {
          setIsPlaying(false);
          return activeTrack.durationSec;
        }
        return prev + 1;
      });
    }, 1000 / playbackRate);
    return () => window.clearInterval(timer);
  }, [isPlaying, activeTrack.durationSec, playbackRate]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const speakTrack = (track = activeTrack, descMode = audioDescriptionMode, rate = playbackRate) => {
    if (!speechSupported) return;
    window.speechSynthesis.cancel();
    const text = descMode
      ? `${track.narration[lang]} ${track.audioDescription[lang]}`
      : track.narration[lang];
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'tr' ? 'tr-TR' : 'en-US';
    utterance.rate = rate;
    utterance.onend = () => {
      setIsPlaying(false);
    };
    window.speechSynthesis.speak(utterance);
  };

  const togglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      if (speechSupported) window.speechSynthesis.cancel();
    } else {
      if (elapsedSec >= activeTrack.durationSec) setElapsedSec(0);
      setIsPlaying(true);
      speakTrack(activeTrack, audioDescriptionMode, playbackRate);
    }
  };

  const selectTrack = (index: number) => {
    setActiveTrackIndex(index);
    setElapsedSec(0);
    setIsPlaying(true);
    speakTrack(AUDIO_GUIDE_TRACKS[index], audioDescriptionMode, playbackRate);
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <section id="sanal-tur" className="py-16 lg:py-24 border-b border-[#E2DDD3] bg-[#F2EFE9]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Part A: 360 Virtual Tour */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-widest text-[#8B3A1E] mb-2">
                {lang === 'tr'
                  ? '04. 360° Sanal Tur ve Sesli Rehber'
                  : '04. 360° Virtual Tour & Audio Guide'}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] text-balance">
                {lang === 'tr'
                  ? 'Galerileri Çevrimiçi Keşfedin ve Sesli Rehberi Dinleyin'
                  : 'Explore Galleries Online & Listen to the Bilingual Audio Guide'}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {VIRTUAL_TOUR_SCENES.map((scene, idx) => (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => setSceneIndex(idx)}
                  className={`px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    sceneIndex === idx
                      ? 'bg-[#1C1917] text-white border-[#1C1917]'
                      : 'bg-white text-[#44403C] border-[#D6CEBE] hover:text-[#1C1917]'
                  }`}
                >
                  {scene.name[lang]}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Panorama Stage */}
          <div className="bg-[#181615] border border-[#292524] overflow-hidden">
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className={`relative h-[340px] sm:h-[440px] lg:h-[500px] overflow-hidden select-none touch-pan-y ${
                isDragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
            >
              {/* Wide Panoramic Image Surface */}
              <div
                style={{
                  transform: `translateX(${-(panPercent - 50) * 0.45}%) scale(1.22)`,
                  transition: isDragging ? 'none' : 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className="w-full h-full relative"
              >
                <MuseumImage
                  src={activeScene.image}
                  alt={activeScene.name[lang]}
                  className="w-full h-full object-cover pointer-events-none"
                />

                {/* Interactive Gallery Hotspots */}
                {activeScene.hotspots.map((hs, idx) => {
                  const isSelected = activeHotspot?.id === hs.id;
                  return (
                    <button
                      key={hs.id}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveHotspotId(hs.id);
                      }}
                      style={{ left: `${hs.xPercent}%`, top: `${hs.yPercent}%` }}
                      aria-label={hs.label[lang]}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center border font-mono text-xs font-semibold transition-transform cursor-pointer ${
                        isSelected
                          ? 'bg-[#8B3A1E] text-white border-white scale-110'
                          : 'bg-[#181615]/85 text-white border-white/70 hover:scale-105'
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  );
                })}
              </div>

              {/* Subtle Top Scrim & Controls */}
              <div className="absolute inset-x-0 top-0 p-4 bg-gradient-to-b from-black/70 to-transparent flex items-center justify-between gap-4 pointer-events-none">
                <div className="text-white">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-[#D6CEBE]">
                    {activeScene.wing[lang]} · 360° Panoramik Sahne
                  </p>
                  <p className="font-serif text-lg sm:text-xl font-medium">
                    {activeScene.name[lang]}
                  </p>
                </div>

                <div className="flex items-center gap-2 pointer-events-auto">
                  <button
                    type="button"
                    onClick={() => setPanPercent((p) => Math.max(5, p - 15))}
                    aria-label={lang === 'tr' ? 'Sola dön' : 'Pan left'}
                    className="w-9 h-9 inline-flex items-center justify-center bg-black/60 text-white border border-white/25 hover:bg-black cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setAutoDrift((d) => !d)}
                    className={`px-3 h-9 inline-flex items-center gap-1.5 text-xs font-medium border cursor-pointer ${
                      autoDrift
                        ? 'bg-[#8B3A1E] text-white border-[#8B3A1E]'
                        : 'bg-black/60 text-white border-white/25 hover:bg-black'
                    }`}
                  >
                    <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">
                      {autoDrift
                        ? lang === 'tr'
                          ? 'Otomatik Geziyi Durdur'
                          : 'Stop Auto-Pan'
                        : lang === 'tr'
                        ? 'Otomatik Gez'
                        : 'Auto-Pan'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPanPercent((p) => Math.min(95, p + 15))}
                    aria-label={lang === 'tr' ? 'Sağa dön' : 'Pan right'}
                    className="w-9 h-9 inline-flex items-center justify-center bg-black/60 text-white border border-white/25 hover:bg-black cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Hotspot Information Strip */}
            <div className="bg-[#1C1917] text-[#FBF9F5] px-6 py-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-[#D6CEBE] mb-0.5">
                  {lang === 'tr' ? 'Seçili Galeri Noktası' : 'Selected Gallery Point'} ·{' '}
                  {Math.round((panPercent / 100) * 360)}°
                </p>
                <p className="font-serif text-lg font-medium">{activeHotspot?.label[lang]}</p>
                <p className="text-xs text-[#A8A29E] mt-0.5">{activeHotspot?.detail[lang]}</p>
              </div>
              {activeHotspot?.artifactId && (
                <button
                  type="button"
                  onClick={() => onInspectArtifact(activeHotspot.artifactId!)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-white text-[#1C1917] hover:bg-[#EBE6DF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'tr' ? 'Eser Kaydını Aç' : 'Open Artifact Record'}</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Part B: Digital Audio Guide Player */}
        <div id="sesli-rehber" className="bg-white border border-[#E2DDD3]">
          <div className="p-6 sm:p-8 border-b border-[#E2DDD3] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Headphones className="w-5 h-5 text-[#8B3A1E]" aria-hidden="true" />
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
                  {lang === 'tr'
                    ? 'Mobil & Masaüstü Dijital Sesli Rehber'
                    : 'Bilingual Digital Audio Guide'}
                </h3>
                <p className="text-xs text-[#57534E]">
                  {lang === 'tr'
                    ? 'Müze salonlarında kulaklığınızla veya uzaktan dinleyin · Sesli Betimleme destekli'
                    : 'Listen inside the galleries or remotely · Includes Audio Description mode'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                const next = !audioDescriptionMode;
                setAudioDescriptionMode(next);
                if (isPlaying) {
                  speakTrack(activeTrack, next, playbackRate);
                }
              }}
              aria-pressed={audioDescriptionMode}
              className={`px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                audioDescriptionMode
                  ? 'bg-[#1D3557] text-white border-[#1D3557]'
                  : 'bg-[#FBF9F5] text-[#1C1917] border-[#C9C1B2] hover:bg-[#F2EFE9]'
              }`}
            >
              {lang === 'tr'
                ? `Sesli Betimleme: ${audioDescriptionMode ? 'Açık' : 'Kapalı'}`
                : `Audio Description: ${audioDescriptionMode ? 'On' : 'Off'}`}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Active Player */}
            <div className="lg:col-span-7 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#E2DDD3] flex flex-col justify-between space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 border border-[#E2DDD3] bg-[#EBE6DF] overflow-hidden">
                  <MuseumImage
                    src={activeTrack.image}
                    alt={activeTrack.title[lang]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-mono text-xs text-[#8B3A1E] tabular-nums mb-1">
                    {lang === 'tr' ? 'DURAK' : 'STOP'} #{activeTrack.number} ·{' '}
                    {activeTrack.gallery[lang]}
                  </p>
                  <h4 className="font-serif text-2xl font-semibold text-[#1C1917] leading-snug">
                    {activeTrack.title[lang]}
                  </h4>
                </div>
              </div>

              {/* Player Controls */}
              <div className="bg-[#F2EFE9]/70 border border-[#E2DDD3] p-4 space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={isPlaying ? 'Pause' : 'Play'}
                      className="w-11 h-11 inline-flex items-center justify-center bg-[#1C1917] text-white hover:bg-[#8B3A1E] transition-colors cursor-pointer"
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setElapsedSec(0);
                        if (isPlaying) speakTrack(activeTrack, audioDescriptionMode, playbackRate);
                      }}
                      aria-label={lang === 'tr' ? 'Başa sar' : 'Restart track'}
                      className="w-10 h-10 inline-flex items-center justify-center border border-[#C9C1B2] bg-white hover:bg-[#F2EFE9] cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <Volume2 className="w-4 h-4 text-[#57534E]" aria-hidden="true" />
                    <div className="inline-flex border border-[#C9C1B2] bg-white">
                      {([1, 1.25, 1.5] as const).map((rate) => (
                        <button
                          key={rate}
                          type="button"
                          onClick={() => {
                            setPlaybackRate(rate);
                            if (isPlaying) speakTrack(activeTrack, audioDescriptionMode, rate);
                          }}
                          className={`px-2.5 py-1 text-xs font-mono tabular-nums cursor-pointer ${
                            playbackRate === rate
                              ? 'bg-[#1C1917] text-white'
                              : 'text-[#57534E] hover:text-[#1C1917]'
                          }`}
                        >
                          {rate}x
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <input
                    type="range"
                    min={0}
                    max={activeTrack.durationSec}
                    value={elapsedSec}
                    aria-label={lang === 'tr' ? 'Ses ilerleme çubuğu' : 'Audio progress'}
                    onChange={(e) => setElapsedSec(Number(e.target.value))}
                    className="w-full accent-[#8B3A1E] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-[#57534E] tabular-nums">
                    <span>{formatTime(elapsedSec)}</span>
                    <span>{formatTime(activeTrack.durationSec)}</span>
                  </div>
                </div>
              </div>

              {/* Readable Transcript */}
              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#78716C]">
                  {lang === 'tr' ? 'Okunabilir Ses Metni' : 'Synchronized Transcript'}
                </p>
                <p className="text-sm leading-relaxed text-[#292524]">
                  {activeTrack.narration[lang]}
                </p>
                {audioDescriptionMode && (
                  <p className="text-xs leading-relaxed text-[#1D3557] bg-[#F2EFE9] border border-[#D6CEBE] p-3">
                    {activeTrack.audioDescription[lang]}
                  </p>
                )}
              </div>
            </div>

            {/* Tracklist */}
            <div className="lg:col-span-5 divide-y divide-[#E2DDD3]">
              {AUDIO_GUIDE_TRACKS.map((track, idx) => {
                const active = idx === activeTrackIndex;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => selectTrack(idx)}
                    className={`w-full text-left px-6 py-4 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                      active ? 'bg-[#F2EFE9]' : 'hover:bg-[#FBF9F5]'
                    }`}
                  >
                    <div>
                      <p className="font-mono text-[11px] text-[#8B3A1E] tabular-nums">
                        #{track.number} · {track.gallery[lang]}
                      </p>
                      <p className="text-sm font-semibold text-[#1C1917] mt-0.5">
                        {track.title[lang]}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[#57534E] tabular-nums shrink-0">
                      {formatTime(track.durationSec)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
