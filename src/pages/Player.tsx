import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Play, Pause, X } from "lucide-react";
import { useState, useEffect, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

type Phase = "inhale" | "hold" | "exhale";

const EASING = "cubic-bezier(0.25, 0.1, 0.25, 1)"; // smooth, natural

export default function Player() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const meditationTitle = searchParams.get("title") || "Morning Awakening";
  const meditationDuration = searchParams.get("duration") || "10"; // minutes, number as string OK
  const meditationDescription = searchParams.get("description") || "Begin your day with clarity and presence";

  const totalMinutes = parseInt(meditationDuration) || 10;
  const totalSeconds = totalMinutes * 60;

  // ---- state
  const [isPlaying, setIsPlaying] = useState(false);
  const [phase, setPhase] = useState<Phase>("inhale");
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [phaseCountdown, setPhaseCountdown] = useState(0);

  // ---- configurable timings (ms)
  const inhaleDuration = 4000;
  const holdDuration = 4000;
  const exhaleDuration = 6000;

  // ---- schedule loop
  useEffect(() => {
    if (!isPlaying) return;

    const tick = setInterval(() => {
      setElapsedSeconds((s) => {
        if (s >= totalSeconds) {
          clearInterval(tick);
          setIsPlaying(false);
          return s;
        }
        return s + 1;
      });
    }, 1000);

    return () => clearInterval(tick);
  }, [isPlaying, totalSeconds]);

  // ---- phase loop (inhale -> hold -> exhale -> repeat)
  useEffect(() => {
    if (!isPlaying) {
      setPhase("inhale");
      return;
    }

    let t1: ReturnType<typeof setTimeout>;
    let t2: ReturnType<typeof setTimeout>;
    let t3: ReturnType<typeof setTimeout>;

    const run = () => {
      setPhase("inhale"); // expand
      t1 = setTimeout(() => {
        setPhase("hold"); // stay expanded (aura)
        t2 = setTimeout(() => {
          setPhase("exhale"); // contract
          t3 = setTimeout(run, exhaleDuration);
        }, holdDuration);
      }, inhaleDuration);
    };

    run();
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [isPlaying, inhaleDuration, holdDuration, exhaleDuration]);

  // ---- phase countdown timer
  useEffect(() => {
    if (!isPlaying) {
      setPhaseCountdown(0);
      return;
    }

    const phaseDurationMs = phase === "inhale" ? inhaleDuration : phase === "hold" ? holdDuration : exhaleDuration;
    const phaseDurationSec = Math.floor(phaseDurationMs / 1000);
    
    setPhaseCountdown(phaseDurationSec);

    const interval = setInterval(() => {
      setPhaseCountdown((prev) => {
        if (prev <= 1) return 0;
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, phase, inhaleDuration, holdDuration, exhaleDuration]);

  // ---- helpers
  const remaining = Math.max(0, totalSeconds - elapsedSeconds);
  const progressPct = (elapsedSeconds / totalSeconds) * 100;

  const label = useMemo(() => {
    if (!isPlaying) return "Press play to begin";
    if (phase === "inhale") return "Breathe in…";
    if (phase === "hold") return "Hold…";
    return "Breathe out…";
  }, [isPlaying, phase]);

  // ---- animation class based on phase
  const durationByPhase = phase === "inhale" ? inhaleDuration : phase === "hold" ? holdDuration : exhaleDuration;
  
  const getBreathingClass = () => {
    if (!isPlaying) return "";
    if (phase === "inhale") return "animate-[breathe-in_4s_cubic-bezier(0.4,0,0.2,1)_forwards]";
    if (phase === "hold") return "animate-[breathe-hold_4s_ease-in-out_forwards]";
    return "animate-[breathe-out_6s_cubic-bezier(0.4,0,0.2,1)_forwards]";
  };

  return (
    <Layout>

      <div className="min-h-[80vh] flex items-center justify-center pb-24 md:pb-8 px-2 relative">
        {/* Close */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate("/")}
          className="absolute top-4 right-4 rounded-full w-10 h-10 z-20"
        >
          <X className="w-5 h-5" />
        </Button>

        <div className="glass-card rounded-3xl p-8 md:p-12 max-w-2xl w-full text-center space-y-6 md:space-y-8">
          {/* Title */}
          <div className="px-4 space-y-1">
            <h2 className="text-2xl md:text-3xl font-serif font-semibold glow-text">{meditationTitle}</h2>
            <p className="text-sm md:text-base text-muted-foreground">{totalMinutes} minutes of sacred stillness</p>
          </div>

          {/* Breathing circle */}
          <div className="relative mx-auto w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
            {/* Stable glowing center with inner rings */}
            <div className="absolute inset-12 md:inset-16 rounded-full bg-gradient-to-br from-primary/70 via-[hsl(175,60%,55%)]/60 to-accent/45 shadow-[0_0_40px_hsl(var(--primary)/0.4)]" />
            
            <div className="absolute inset-8 md:inset-10 rounded-full bg-gradient-to-br from-primary/50 via-[hsl(175,60%,55%)]/40 to-accent/30" />

            {/* Single breathing outer ring - subtle and ethereal */}
            <div
              className={`absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 via-accent/10 to-primary/5 border border-primary/25 ${getBreathingClass()}`}
              style={{
                boxShadow: '0 0 25px hsl(var(--primary) / 0.15), 0 0 40px hsl(var(--accent) / 0.08)'
              }}
            />

            {/* Center text */}
            <div className="relative z-10 text-center space-y-2">
              <p
                className="text-xs md:text-sm uppercase tracking-widest font-medium transition-colors duration-500"
                style={{
                  color:
                    phase === "inhale"
                      ? "hsl(175 60% 70%)"
                      : phase === "hold"
                        ? "hsl(200 60% 75%)"
                        : "hsl(265 55% 75%)",
                }}
              >
                {phase}
              </p>
              <p className="text-xl md:text-3xl font-serif font-semibold glow-text px-4">{label}</p>
              {isPlaying && phaseCountdown > 0 && (
                <p 
                  key={`${phase}-${phaseCountdown}`}
                  className="text-4xl md:text-5xl font-mono font-bold text-white/70 tabular-nums transition-all duration-300 ease-out animate-fade-in"
                >
                  {phaseCountdown}
                </p>
              )}
            </div>
          </div>

          {/* Timer / progress */}
          <div className="space-y-3 px-2">
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-mono font-semibold tabular-nums">
                {Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, "0")}
              </p>
              <p className="text-xs text-muted-foreground mt-1">remaining</p>
            </div>
            <div className="w-full h-2 bg-muted/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary via-accent to-primary rounded-full transition-[width] duration-1000"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center">
            <Button
              size="icon"
              onClick={() => setIsPlaying((p) => !p)}
              className="w-16 h-16 md:w-20 md:h-20 rounded-full shadow-lg hover:shadow-xl transition-all"
            >
              {isPlaying ? (
                <Pause className="w-7 h-7 md:w-9 md:h-9" />
              ) : (
                <Play className="w-7 h-7 md:w-9 md:h-9 ml-1" />
              )}
            </Button>
          </div>

          {/* Intention */}
          <div className="pt-2">
            <p className="text-sm md:text-base text-muted-foreground/90 italic font-serif px-4 leading-relaxed">
              "{meditationDescription}"
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
