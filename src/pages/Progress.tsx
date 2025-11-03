import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Sunrise, Zap, Sparkles, Moon } from "lucide-react";

type MeditationType = "morning" | "mini" | "chakra" | "evening";

interface MeditationSession {
  type: MeditationType;
  name: string;
  time: string;
  duration: number;
}

interface DayData {
  day: string;
  sessions: MeditationSession[];
  totalMinutes: number;
}

const Progress = () => {
  const weekData: DayData[] = [
    { 
      day: "Mon", 
      totalMinutes: 25,
      sessions: [
        { type: "morning", name: "Morning Awakening", time: "7:00 AM", duration: 15 },
        { type: "mini", name: "Midday Reset", time: "12:30 PM", duration: 10 },
      ]
    },
    { 
      day: "Tue", 
      totalMinutes: 30,
      sessions: [
        { type: "morning", name: "Morning Awakening", time: "6:45 AM", duration: 15 },
        { type: "evening", name: "Evening Stillness", time: "9:00 PM", duration: 15 },
      ]
    },
    { 
      day: "Wed", 
      totalMinutes: 20,
      sessions: [
        { type: "chakra", name: "Chakra Alignment", time: "3:00 PM", duration: 20 },
      ]
    },
    { 
      day: "Thu", 
      totalMinutes: 35,
      sessions: [
        { type: "morning", name: "Morning Awakening", time: "7:15 AM", duration: 15 },
        { type: "mini", name: "Breath Break", time: "11:00 AM", duration: 5 },
        { type: "evening", name: "Evening Stillness", time: "8:30 PM", duration: 15 },
      ]
    },
    { 
      day: "Fri", 
      totalMinutes: 28,
      sessions: [
        { type: "morning", name: "Morning Awakening", time: "7:00 AM", duration: 15 },
        { type: "chakra", name: "Energy Flow", time: "2:00 PM", duration: 13 },
      ]
    },
    { 
      day: "Sat", 
      totalMinutes: 40,
      sessions: [
        { type: "morning", name: "Morning Awakening", time: "8:00 AM", duration: 15 },
        { type: "mini", name: "Midday Reset", time: "1:00 PM", duration: 10 },
        { type: "evening", name: "Deep Rest", time: "9:30 PM", duration: 15 },
      ]
    },
    { 
      day: "Sun", 
      totalMinutes: 32,
      sessions: [
        { type: "morning", name: "Morning Awakening", time: "7:30 AM", duration: 15 },
        { type: "chakra", name: "Chakra Alignment", time: "4:00 PM", duration: 17 },
      ]
    },
  ];

  const todaysSessions: MeditationSession[] = [
    { type: "morning", name: "Morning Awakening", time: "7:15 AM", duration: 15 },
    { type: "mini", name: "Midday Reset", time: "12:30 PM", duration: 10 },
    { type: "chakra", name: "Chakra Alignment", time: "3:00 PM", duration: 20 },
    { type: "evening", name: "Evening Stillness", time: "9:30 PM", duration: 15 },
  ];

  const reflections = [
    { date: "Today, 9:30 PM", session: "Evening Stillness", note: "Felt deep peace. The cosmic visualization helped me release today's stress." },
    { date: "Today, 7:15 AM", session: "Morning Awakening", note: "Started with clarity. Ready to face the day with intention." },
    { date: "Yesterday, 3:00 PM", session: "Chakra Alignment", note: "Energy flowed beautifully. Heart chakra felt especially open." },
  ];

  const maxMinutes = Math.max(...weekData.map(d => d.totalMinutes));

  const meditationColors: Record<MeditationType, string> = {
    morning: "bg-morning",
    mini: "bg-mini",
    chakra: "bg-chakra",
    evening: "bg-evening",
  };

  const meditationIcons: Record<MeditationType, any> = {
    morning: Sunrise,
    mini: Zap,
    chakra: Sparkles,
    evening: Moon,
  };

  return (
    <Layout>
      <div className="space-y-6 md:space-y-8 pb-24 md:pb-8">
        <div className="space-y-2 md:space-y-3 px-1">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold glow-text">
            Your Journey
          </h1>
          <p className="text-base md:text-lg text-muted-foreground">
            Witness your deepening presence over time
          </p>
        </div>

        {/* Weekly Chart */}
        <div className="glass-card rounded-2xl p-4 md:p-6 space-y-4">
          <h2 className="text-xl md:text-2xl font-serif font-semibold">This Week's Practice</h2>
          <TooltipProvider>
            <div className="flex items-end justify-between gap-2 md:gap-4 h-48 md:h-56">
              {weekData.map((dayData) => (
                <Tooltip key={dayData.day}>
                  <TooltipTrigger asChild>
                    <div className="flex-1 flex flex-col items-center gap-1 md:gap-2 cursor-pointer">
                      <div className="w-full bg-muted/20 rounded-t-lg relative overflow-hidden group min-h-[120px] md:min-h-[160px] flex flex-col justify-end">
                        {dayData.sessions.map((session, idx) => {
                          const sessionHeight = (session.duration / maxMinutes) * 140;
                          return (
                            <div
                              key={idx}
                              className={`w-full ${meditationColors[session.type]} transition-all duration-700 active:brightness-125 md:group-hover:brightness-125 ${
                                idx === 0 ? 'rounded-t-lg' : ''
                              }`}
                              style={{
                                height: `${sessionHeight}px`,
                              }}
                            />
                          );
                        })}
                      </div>
                      <div className="text-xs md:text-sm text-muted-foreground">{dayData.day}</div>
                      <div className="text-[10px] md:text-xs text-primary font-medium">{dayData.totalMinutes}m</div>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent className="glass-card border-primary/20 p-3 max-w-[200px]">
                    <div className="space-y-2">
                      <p className="font-semibold text-sm">{dayData.day}</p>
                      {dayData.sessions.map((session, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs">
                          <div className={`w-2 h-2 rounded-full ${meditationColors[session.type]}`} />
                          <div className="flex-1">
                            <div className="font-medium">{session.name}</div>
                            <div className="text-muted-foreground text-[10px]">
                              {session.time} · {session.duration}m
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </TooltipContent>
                </Tooltip>
              ))}
            </div>
          </TooltipProvider>
        </div>

        {/* Today's Timeline */}
        <div className="glass-card rounded-2xl p-4 md:p-6 space-y-4">
          <h2 className="text-xl md:text-2xl font-serif font-semibold">Today's Flow</h2>
          <div className="relative">
            <div className="overflow-x-auto scrollbar-hide pb-2">
              <div className="flex gap-3 min-w-max">
                {todaysSessions.map((session, idx) => {
                  const Icon = meditationIcons[session.type];
                  return (
                    <div
                      key={idx}
                      className="flex flex-col items-center gap-2 min-w-[80px] glass-panel p-3 rounded-xl border border-primary/10 animate-float"
                      style={{ animationDelay: `${idx * 0.1}s` }}
                    >
                      <div className={`w-10 h-10 rounded-full ${meditationColors[session.type]} flex items-center justify-center`}>
                        <Icon className="w-5 h-5 text-background" />
                      </div>
                      <div className="text-center">
                        <p className="text-[10px] text-muted-foreground">{session.time}</p>
                        <p className="text-xs font-medium mt-0.5">{session.name}</p>
                        <p className="text-[10px] text-primary mt-0.5">{session.duration}m</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-background/80 to-transparent pointer-events-none" />
          </div>
        </div>

        {/* Reflections */}
        <div className="space-y-4">
          <h2 className="text-xl md:text-2xl font-serif font-semibold px-1">Recent Reflections</h2>
          <div className="space-y-3">
            {reflections.map((reflection, index) => (
              <Card
                key={index}
                className="glass-card border-2 border-primary/20 p-4 md:p-5 active:border-primary/40 md:hover:border-primary/40 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-2 gap-2">
                  <div className="flex-1">
                    <p className="font-medium text-primary text-sm md:text-base">{reflection.session}</p>
                    <p className="text-xs text-muted-foreground">{reflection.date}</p>
                  </div>
                </div>
                <p className="text-sm text-foreground/90 leading-relaxed">{reflection.note}</p>
              </Card>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 md:p-6 text-center animate-breathe">
          <p className="text-sm text-muted-foreground">
            You're deepening your presence. Every session is a step toward inner peace.
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default Progress;
