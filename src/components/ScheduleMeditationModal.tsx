import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";

interface ScheduleMeditationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  meditationTitle: string;
  initialStartTime?: string;
  initialReminderMinutes?: number;
  onSave: (startTime: string, reminderMinutes: number) => void;
}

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

export const ScheduleMeditationModal = ({
  open,
  onOpenChange,
  meditationTitle,
  initialStartTime = "07:00 AM",
  initialReminderMinutes = 5,
  onSave,
}: ScheduleMeditationModalProps) => {
  const [startTime, setStartTime] = useState(initialStartTime);
  const [reminderMinutes, setReminderMinutes] = useState(initialReminderMinutes.toString());

  const handleSave = () => {
    onSave(startTime, parseInt(reminderMinutes));
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="glass-card border-primary/20 max-w-[90vw] md:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif glow-text">
            Schedule {meditationTitle}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Set your meditation time and reminder preference
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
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
          <Button onClick={handleSave} className="flex-1 min-h-[48px]">
            Save Schedule
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
