import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { MeditationType } from "@/contexts/MeditationContext";

interface AddMeditationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (meditation: string, category: MeditationType, duration: string, startTime: string, reminderMinutes: number) => void;
}

const meditationOptions = [
  { title: "Morning Awakening", category: "morning" as MeditationType, duration: "10 minutes" },
  { title: "Midday Reset", category: "mini" as MeditationType, duration: "5 minutes" },
  { title: "Chakra Alignment", category: "chakra" as MeditationType, duration: "15 minutes" },
  { title: "Evening Stillness", category: "evening" as MeditationType, duration: "12 minutes" },
  { title: "Deep Focus", category: "chakra" as MeditationType, duration: "20 minutes" },
  { title: "Loving Kindness", category: "morning" as MeditationType, duration: "8 minutes" },
];

const timeOptions = [
  "06:00 AM", "06:30 AM", "07:00 AM", "07:30 AM", "08:00 AM", "08:30 AM",
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM",
  "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM", "05:00 PM", "05:30 PM",
  "06:00 PM", "06:30 PM", "07:00 PM", "07:30 PM", "08:00 PM", "08:30 PM",
  "09:00 PM", "09:30 PM", "10:00 PM", "10:30 PM"
];

const reminderOptions = [
  { value: 0, label: "No reminder" },
  { value: 5, label: "5 minutes before" },
  { value: 10, label: "10 minutes before" },
  { value: 15, label: "15 minutes before" },
  { value: 30, label: "30 minutes before" },
];

export const AddMeditationModal = ({ open, onOpenChange, onAdd }: AddMeditationModalProps) => {
  const [selectedMeditation, setSelectedMeditation] = useState("");
  const [startTime, setStartTime] = useState("07:00 AM");
  const [reminderMinutes, setReminderMinutes] = useState("5");

  const handleAdd = () => {
    const meditation = meditationOptions.find(m => m.title === selectedMeditation);
    if (meditation) {
      onAdd(meditation.title, meditation.category, meditation.duration, startTime, parseInt(reminderMinutes));
      setSelectedMeditation("");
      setStartTime("07:00 AM");
      setReminderMinutes("5");
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass-card border-primary/20 max-w-[90vw] md:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif glow-text">
            Add New Meditation
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Choose a meditation and set your preferred time
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-3">
            <Label htmlFor="meditation" className="text-sm font-medium">
              Meditation
            </Label>
            <Select value={selectedMeditation} onValueChange={setSelectedMeditation}>
              <SelectTrigger id="meditation" className="min-h-[48px] glass-panel border-primary/20">
                <SelectValue placeholder="Select meditation" />
              </SelectTrigger>
              <SelectContent className="glass-card border-primary/20">
                {meditationOptions.map((option) => (
                  <SelectItem key={option.title} value={option.title}>
                    {option.title} ({option.duration})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <Label htmlFor="start-time" className="text-sm font-medium">
              Start Time
            </Label>
            <Select value={startTime} onValueChange={setStartTime}>
              <SelectTrigger id="start-time" className="min-h-[48px] glass-panel border-primary/20">
                <SelectValue placeholder="Select time" />
              </SelectTrigger>
              <SelectContent className="glass-card border-primary/20 max-h-[300px]">
                {timeOptions.map((time) => (
                  <SelectItem key={time} value={time}>
                    {time}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <Label htmlFor="reminder" className="text-sm font-medium">
              Reminder
            </Label>
            <Select value={reminderMinutes} onValueChange={setReminderMinutes}>
              <SelectTrigger id="reminder" className="min-h-[48px] glass-panel border-primary/20">
                <SelectValue placeholder="Select reminder" />
              </SelectTrigger>
              <SelectContent className="glass-card border-primary/20">
                {reminderOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value.toString()}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="flex-1 min-h-[48px]"
          >
            Cancel
          </Button>
          <Button 
            onClick={handleAdd} 
            disabled={!selectedMeditation}
            className="flex-1 min-h-[48px]"
          >
            Add to Schedule
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
