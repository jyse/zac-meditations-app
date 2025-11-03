import React, { createContext, useContext, useState, ReactNode } from 'react';

export type MeditationType = 'morning' | 'mini' | 'chakra' | 'evening';

export interface ScheduledMeditation {
  id: string;
  title: string;
  duration: string;
  category: MeditationType;
  description?: string;
  startTime: string;
  reminderMinutes: number;
  day: string;
}

interface MeditationContextType {
  schedules: ScheduledMeditation[];
  addSchedule: (meditation: ScheduledMeditation) => void;
  updateSchedule: (id: string, updates: Partial<ScheduledMeditation>) => void;
  removeSchedule: (id: string) => void;
  getSchedulesForDay: (day: string) => ScheduledMeditation[];
  getTodaysSchedules: () => ScheduledMeditation[];
  getNextMeditation: () => ScheduledMeditation | null;
}

const MeditationContext = createContext<MeditationContextType | undefined>(undefined);

// Helper function to create schedules for all days
const createWeeklySchedules = (): ScheduledMeditation[] => {
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const schedules: ScheduledMeditation[] = [];
  
  days.forEach((day) => {
    const dayPrefix = day.toLowerCase().slice(0, 3);
    schedules.push(
      {
        id: `${dayPrefix}-morning`,
        title: 'Morning Awakening',
        duration: '10 minutes',
        category: 'morning',
        description: 'Begin your day with clarity and intention.',
        startTime: '07:00 AM',
        reminderMinutes: 5,
        day,
      },
      {
        id: `${dayPrefix}-midday`,
        title: 'Midday Reset',
        duration: '5 minutes',
        category: 'mini',
        description: 'A brief pause to recenter your energy.',
        startTime: '12:30 PM',
        reminderMinutes: 5,
        day,
      },
      {
        id: `${dayPrefix}-chakra`,
        title: 'Chakra Alignment',
        duration: '15 minutes',
        category: 'chakra',
        description: 'Journey through your energy centers.',
        startTime: '03:00 PM',
        reminderMinutes: 10,
        day,
      },
      {
        id: `${dayPrefix}-evening`,
        title: 'Evening Stillness',
        duration: '12 minutes',
        category: 'evening',
        description: 'Release the day and prepare for restorative sleep.',
        startTime: '09:00 PM',
        reminderMinutes: 10,
        day,
      }
    );
  });
  
  return schedules;
};

const defaultSchedules = createWeeklySchedules();

export const MeditationProvider = ({ children }: { children: ReactNode }) => {
  const [schedules, setSchedules] = useState<ScheduledMeditation[]>(defaultSchedules);

  const addSchedule = (meditation: ScheduledMeditation) => {
    setSchedules(prev => [...prev, meditation]);
  };

  const updateSchedule = (id: string, updates: Partial<ScheduledMeditation>) => {
    setSchedules(prev =>
      prev.map(schedule =>
        schedule.id === id ? { ...schedule, ...updates } : schedule
      )
    );
  };

  const removeSchedule = (id: string) => {
    setSchedules(prev => prev.filter(schedule => schedule.id !== id));
  };

  const getSchedulesForDay = (day: string) => {
    return schedules.filter(schedule => schedule.day === day);
  };

  const getTodaysSchedules = () => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    return getSchedulesForDay(today);
  };

  const getNextMeditation = () => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    const todaySchedules = getSchedulesForDay(today);
    
    if (todaySchedules.length === 0) return null;

    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    const sortedSchedules = todaySchedules
      .map(schedule => {
        const [time, period] = schedule.startTime.split(' ');
        const [hours, minutes] = time.split(':').map(Number);
        let totalMinutes = hours * 60 + minutes;
        if (period === 'PM' && hours !== 12) totalMinutes += 12 * 60;
        if (period === 'AM' && hours === 12) totalMinutes -= 12 * 60;
        return { ...schedule, totalMinutes };
      })
      .filter(schedule => schedule.totalMinutes > currentMinutes)
      .sort((a, b) => a.totalMinutes - b.totalMinutes);

    return sortedSchedules[0] || null;
  };

  return (
    <MeditationContext.Provider
      value={{
        schedules,
        addSchedule,
        updateSchedule,
        removeSchedule,
        getSchedulesForDay,
        getTodaysSchedules,
        getNextMeditation,
      }}
    >
      {children}
    </MeditationContext.Provider>
  );
};

export const useMeditation = () => {
  const context = useContext(MeditationContext);
  if (context === undefined) {
    throw new Error('useMeditation must be used within a MeditationProvider');
  }
  return context;
};
