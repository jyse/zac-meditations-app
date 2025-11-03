import { Layout } from "@/components/Layout";
import { MeditationCard } from "@/components/MeditationCard";
import { StatCard } from "@/components/StatCard";
import { ScheduleMeditationModal } from "@/components/ScheduleMeditationModal";
import { useMeditation } from "@/contexts/MeditationContext";
import { useToast } from "@/hooks/use-toast";
import { Flame, Clock, Star, Bell } from "lucide-react";
import { useState } from "react";

const Home = () => {
  const { getTodaysSchedules, getNextMeditation, updateSchedule } = useMeditation();
  const { toast } = useToast();
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [selectedMeditationId, setSelectedMeditationId] = useState<string | null>(null);

  const todaysSchedules = getTodaysSchedules();
  const nextMeditation = getNextMeditation();

  const getTimeUntilNext = () => {
    if (!nextMeditation) return null;

    const now = new Date();
    const [time, period] = nextMeditation.startTime.split(' ');
    const [hours, minutes] = time.split(':').map(Number);
    let targetHours = hours;
    if (period === 'PM' && hours !== 12) targetHours += 12;
    if (period === 'AM' && hours === 12) targetHours = 0;

    const target = new Date();
    target.setHours(targetHours, minutes, 0, 0);

    const diffMinutes = Math.floor((target.getTime() - now.getTime()) / 60000);
    
    if (diffMinutes < 60) {
      return `${diffMinutes} minutes`;
    } else {
      const hours = Math.floor(diffMinutes / 60);
      return `${hours} hour${hours > 1 ? 's' : ''}`;
    }
  };

  const handleSchedule = (meditationId: string) => {
    setSelectedMeditationId(meditationId);
    setScheduleModalOpen(true);
  };

  const handleSaveSchedule = (startTime: string, reminderMinutes: number) => {
    if (selectedMeditationId) {
      updateSchedule(selectedMeditationId, { startTime, reminderMinutes });
      toast({
        title: "Schedule updated ✨",
        description: `Meditation time set to ${startTime}`,
      });
    }
  };

  const selectedMeditation = todaysSchedules.find(m => m.id === selectedMeditationId);

  return (
    <Layout>
      <div className="space-y-6 md:space-y-8 pb-24 md:pb-8">
        {/* Welcome */}
        <div className="text-center space-y-2 md:space-y-3 animate-fade-in px-2">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif font-semibold glow-text leading-tight">
            Welcome to Your Sanctuary
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
            You're deepening your presence. Each moment is a step toward inner peace.
          </p>
        </div>

        {/* Next Meditation Alert */}
        {nextMeditation && (
          <div className="glass-card rounded-2xl p-4 md:p-5 border border-primary/30 animate-breathe">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-primary" />
              <div className="flex-1">
                <p className="text-sm font-medium">Next meditation</p>
                <p className="text-xs text-muted-foreground">
                  {nextMeditation.title} starts in {getTimeUntilNext()}
                </p>
              </div>
              <p className="text-lg font-semibold">{nextMeditation.startTime}</p>
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2 md:gap-4">
          <StatCard icon={Flame} label="Streak" value="7" className="md:hidden" />
          <StatCard icon={Clock} label="Minutes" value="340" className="md:hidden" />
          <StatCard icon={Star} label="Zen" value="85%" className="md:hidden" />
          
          <StatCard icon={Flame} label="Daily Streak" value="7 days" className="hidden md:block" />
          <StatCard icon={Clock} label="Total Minutes" value="340" className="hidden md:block" />
          <StatCard icon={Star} label="Zen Score" value="85%" className="hidden md:block" />
        </div>

        {/* Today's Flow */}
        <div className="space-y-4">
          <h2 className="text-2xl md:text-3xl font-serif font-semibold px-1">
            Today's Sacred Flow
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {todaysSchedules.map((meditation) => (
              <MeditationCard
                key={meditation.id}
                title={meditation.title}
                duration={meditation.duration}
                category={meditation.category}
                description={meditation.description}
                startTime={meditation.startTime}
                reminderMinutes={meditation.reminderMinutes}
                onPlay={() => {
                  const params = new URLSearchParams({
                    title: meditation.title,
                    duration: meditation.duration,
                    description: meditation.description || ''
                  });
                  window.location.href = `/player?${params.toString()}`;
                }}
                onSchedule={() => handleSchedule(meditation.id)}
              />
            ))}
          </div>
        </div>
      </div>

      <ScheduleMeditationModal
        open={scheduleModalOpen}
        onOpenChange={setScheduleModalOpen}
        meditationTitle={selectedMeditation?.title || ""}
        initialStartTime={selectedMeditation?.startTime}
        initialReminderMinutes={selectedMeditation?.reminderMinutes}
        onSave={handleSaveSchedule}
      />
    </Layout>
  );
};

export default Home;
