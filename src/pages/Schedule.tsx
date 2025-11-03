import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Plus, Copy } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useMeditation } from "@/contexts/MeditationContext";
import { AddMeditationModal } from "@/components/AddMeditationModal";
import { ScheduleMeditationModal } from "@/components/ScheduleMeditationModal";

const Schedule = () => {
  const { getSchedulesForDay, updateSchedule, removeSchedule, addSchedule } = useMeditation();
  const [selectedDay, setSelectedDay] = useState("Monday");
  const [copyModalOpen, setCopyModalOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [selectedDaysToCopy, setSelectedDaysToCopy] = useState<string[]>([]);
  const [selectedMeditationId, setSelectedMeditationId] = useState<string | null>(null);
  const { toast } = useToast();
  
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const daySchedules = getSchedulesForDay(selectedDay);

  const handleCopyDay = () => {
    if (selectedDaysToCopy.length === 0) return;
    
    const sourceDaySchedules = getSchedulesForDay(selectedDay);
    
    selectedDaysToCopy.forEach(targetDay => {
      sourceDaySchedules.forEach(schedule => {
        const newId = `${targetDay.toLowerCase().slice(0, 3)}-${schedule.category}-${Date.now()}`;
        addSchedule({
          ...schedule,
          id: newId,
          day: targetDay,
        });
      });
    });
    
    const dayNames = selectedDaysToCopy.join(", ");
    toast({
      title: "Flow copied successfully 🌙",
      description: `${selectedDay}'s flow copied to ${dayNames}`,
    });
    
    setCopyModalOpen(false);
    setSelectedDaysToCopy([]);
  };

  const handleDayToggle = (day: string) => {
    setSelectedDaysToCopy(prev =>
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  const handleSlotClick = (meditationId: string) => {
    setSelectedMeditationId(meditationId);
    setScheduleModalOpen(true);
  };

  const handleSaveSchedule = (startTime: string, reminderMinutes: number) => {
    if (selectedMeditationId) {
      updateSchedule(selectedMeditationId, { startTime, reminderMinutes });
      toast({
        title: "Time updated ✨",
        description: "Your meditation schedule has been saved",
      });
    }
  };

  const handleRemoveMeditation = () => {
    if (selectedMeditationId) {
      removeSchedule(selectedMeditationId);
      toast({
        title: "Session removed 🗑️",
        description: "Meditation removed from your schedule",
      });
      setScheduleModalOpen(false);
      setSelectedMeditationId(null);
    }
  };

  const handleAddMeditation = (title: string, category: any, duration: string, startTime: string, reminderMinutes: number) => {
    const newId = `${selectedDay.toLowerCase().slice(0, 3)}-${category}-${Date.now()}`;
    addSchedule({
      id: newId,
      title,
      category,
      duration,
      startTime,
      reminderMinutes,
      day: selectedDay,
    });
    toast({
      title: "Meditation added ✨",
      description: `${title} added to ${selectedDay}`,
    });
  };

  const selectedMeditation = daySchedules.find(m => m.id === selectedMeditationId);

  return (
    <Layout>
      <div className="space-y-6 md:space-y-8 pb-24 md:pb-8">
        <div className="space-y-2 md:space-y-3 px-1">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold glow-text">
            Plan Your Flow
          </h1>
          <p className="text-base md:text-lg text-muted-foreground">
            Design your weekly ritual with intention and grace
          </p>
        </div>

        {/* Day selector - mobile optimized horizontal scroll */}
        <div className="glass-card rounded-2xl p-3 md:p-4">
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide">
            {days.map((day) => (
              <Button
                key={day}
                variant={selectedDay === day ? "default" : "outline"}
                onClick={() => setSelectedDay(day)}
                className="min-w-[80px] md:min-w-[100px] flex-shrink-0 min-h-[44px]"
              >
                <span className="md:hidden">{day.slice(0, 3)}</span>
                <span className="hidden md:inline">{day}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Schedule grid */}
        <div className="glass-card rounded-2xl p-4 md:p-6 space-y-4">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
            <h2 className="text-xl md:text-2xl font-serif font-semibold">{selectedDay}</h2>
            <Button 
              variant="outline" 
              size="default" 
              className="w-full md:w-auto min-h-[44px]"
              onClick={() => setCopyModalOpen(true)}
            >
              <Copy className="w-4 h-4 mr-2" />
              Copy Day To...
            </Button>
          </div>

          <div className="space-y-3">
            {daySchedules.length === 0 ? (
              <div className="glass-panel rounded-xl p-8 text-center">
                <p className="text-muted-foreground mb-4">No meditations scheduled for {selectedDay}</p>
                <Button 
                  variant="outline" 
                  onClick={() => setAddModalOpen(true)}
                  className="min-h-[48px]"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Your First Meditation
                </Button>
              </div>
            ) : (
              <>
                {daySchedules.map((meditation) => (
                  <div
                    key={meditation.id}
                    onClick={() => handleSlotClick(meditation.id)}
                    className="glass-panel rounded-xl p-4 flex items-center justify-between active:bg-primary/10 md:hover:bg-primary/5 transition-all cursor-pointer"
                  >
                    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 flex-1">
                      <div className="text-sm font-medium text-muted-foreground md:min-w-[80px]">
                        {meditation.startTime}
                      </div>
                      <div>
                        <p className="font-medium text-sm md:text-base">{meditation.title}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span className="capitalize">{meditation.category}</span>
                          <span>•</span>
                          <span>{meditation.duration}</span>
                          {meditation.reminderMinutes > 0 && (
                            <>
                              <span>•</span>
                              <span>{meditation.reminderMinutes} min reminder</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                <Button 
                  variant="outline" 
                  className="w-full min-h-[48px]"
                  onClick={() => setAddModalOpen(true)}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Meditation
                </Button>
              </>
            )}
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 md:p-6 text-center animate-breathe">
          <p className="text-sm text-muted-foreground">
            Your flow is confirmed. Trust the rhythm you've chosen.
          </p>
        </div>
      </div>

      {/* Copy Day Modal */}
      <Dialog open={copyModalOpen} onOpenChange={setCopyModalOpen}>
        <DialogContent className="glass-card border-primary/20 max-w-[90vw] md:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl font-serif glow-text">Copy {selectedDay}'s Flow</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Select which days you'd like to copy this meditation flow to
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            {days
              .filter(day => day !== selectedDay)
              .map((day) => (
                <div key={day} className="flex items-center space-x-3 p-3 glass-panel rounded-lg hover:bg-primary/5 transition-colors">
                  <Checkbox
                    id={day}
                    checked={selectedDaysToCopy.includes(day)}
                    onCheckedChange={() => handleDayToggle(day)}
                    className="border-primary/40"
                  />
                  <Label 
                    htmlFor={day} 
                    className="flex-1 cursor-pointer font-medium text-base"
                  >
                    {day}
                  </Label>
                </div>
              ))}
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => {
                setCopyModalOpen(false);
                setSelectedDaysToCopy([]);
              }}
              className="flex-1 min-h-[48px]"
            >
              Cancel
            </Button>
            <Button
              onClick={handleCopyDay}
              disabled={selectedDaysToCopy.length === 0}
              className="flex-1 min-h-[48px]"
            >
              Copy Flow
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <ScheduleMeditationModal
        open={scheduleModalOpen}
        onOpenChange={(open) => {
          setScheduleModalOpen(open);
          if (!open) setSelectedMeditationId(null);
        }}
        meditationTitle={selectedMeditation?.title || ""}
        initialStartTime={selectedMeditation?.startTime}
        initialReminderMinutes={selectedMeditation?.reminderMinutes}
        onSave={handleSaveSchedule}
      />

      <AddMeditationModal
        open={addModalOpen}
        onOpenChange={setAddModalOpen}
        onAdd={handleAddMeditation}
      />
    </Layout>
  );
};

export default Schedule;
