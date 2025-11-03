import { Play, Calendar } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

interface MeditationCardProps {
  title: string;
  duration: string;
  category: "morning" | "mini" | "chakra" | "evening";
  description?: string;
  startTime?: string;
  reminderMinutes?: number;
  onPlay?: () => void;
  onSchedule?: () => void;
}

const categoryStyles = {
  morning: {
    gradient: "from-morning/20 to-morning/5",
    border: "border-morning/30",
    glow: "shadow-morning/20",
    text: "text-morning",
  },
  mini: {
    gradient: "from-mini/20 to-mini/5",
    border: "border-mini/30",
    glow: "shadow-mini/20",
    text: "text-mini",
  },
  chakra: {
    gradient: "from-chakra/20 to-chakra/5",
    border: "border-chakra/30",
    glow: "shadow-chakra/20",
    text: "text-chakra",
  },
  evening: {
    gradient: "from-evening/20 to-evening/5",
    border: "border-evening/30",
    glow: "shadow-evening/20",
    text: "text-evening",
  },
};

export const MeditationCard = ({
  title,
  duration,
  category,
  description,
  startTime,
  reminderMinutes,
  onPlay,
  onSchedule,
}: MeditationCardProps) => {
  const style = categoryStyles[category];

  const getReminderText = () => {
    if (!reminderMinutes || reminderMinutes === 0) return null;
    return `Reminder: ${reminderMinutes} min before`;
  };

  return (
    <div
      className={cn(
        "glass-card rounded-2xl p-5 md:p-6 transition-all duration-500 active:scale-95 md:hover:scale-105",
        "bg-gradient-to-br border-2",
        style.gradient,
        style.border,
        "md:hover:shadow-2xl",
        style.glow
      )}
    >
      <div className="flex items-start justify-between mb-3 md:mb-4">
        <div className="flex-1">
          <h3 className={cn("text-lg md:text-xl font-serif font-semibold mb-1", style.text)}>
            {title}
          </h3>
          <div className="flex items-center gap-3 mb-1 flex-wrap">
            <p className="text-sm text-muted-foreground">{duration}</p>
            {startTime && (
              <>
                <span className="text-muted-foreground/50">•</span>
                <p className="text-sm font-medium">{startTime}</p>
              </>
            )}
          </div>
          {getReminderText() && (
            <p className="text-xs text-muted-foreground/70">
              {getReminderText()}
            </p>
          )}
        </div>
      </div>

      {description && (
        <p className="text-sm text-foreground/80 mb-4 leading-relaxed">
          {description}
        </p>
      )}

      <div className="flex gap-2 mt-4">
        <Button
          onClick={onPlay}
          variant="default"
          size="default"
          className="flex-1 group min-h-[44px]"
        >
          <Play className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
          Play
        </Button>
        <Button
          onClick={onSchedule}
          variant="outline"
          size="default"
          className="flex-1 min-h-[44px]"
        >
          <Calendar className="w-4 h-4 mr-2" />
          Schedule
        </Button>
      </div>
    </div>
  );
};
