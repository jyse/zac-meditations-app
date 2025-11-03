import { Layout } from "@/components/Layout";
import { MeditationCard } from "@/components/MeditationCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Library = () => {
  const meditations = {
    morning: [
      { title: "Morning Awakening", duration: "10 min", description: "Begin your day with clarity and intention" },
      { title: "Sunrise Gratitude", duration: "8 min", description: "Welcome the new day with appreciation" },
      { title: "Energy Rising", duration: "12 min", description: "Activate your inner vitality" },
    ],
    mini: [
      { title: "Midday Reset", duration: "5 min", description: "Quick recenter for busy moments" },
      { title: "Breath Break", duration: "3 min", description: "Simple breathing to release tension" },
      { title: "Desk Meditation", duration: "7 min", description: "Find stillness anywhere" },
    ],
    chakra: [
      { title: "Chakra Alignment", duration: "15 min", description: "Full energy center journey" },
      { title: "Root Grounding", duration: "10 min", description: "Connect with earth energy" },
      { title: "Crown Opening", duration: "12 min", description: "Access higher consciousness" },
    ],
    evening: [
      { title: "Evening Stillness", duration: "12 min", description: "Release the day peacefully" },
      { title: "Sleep Preparation", duration: "15 min", description: "Gentle transition to rest" },
      { title: "Night Sky", duration: "10 min", description: "Merge with cosmic calm" },
    ],
  };

  return (
    <Layout>
      <div className="space-y-6 md:space-y-8 pb-24 md:pb-8">
        <div className="space-y-2 md:space-y-3 px-1">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold glow-text">
            Meditation Library
          </h1>
          <p className="text-base md:text-lg text-muted-foreground">
            Choose from sacred practices designed for every moment
          </p>
        </div>

        <Tabs defaultValue="morning" className="w-full">
          <TabsList className="glass-card w-full grid grid-cols-4 h-auto p-2 rounded-2xl gap-1">
            <TabsTrigger 
              value="morning" 
              className="data-[state=active]:bg-morning/20 rounded-xl min-h-[44px] text-xs md:text-sm"
            >
              Morning
            </TabsTrigger>
            <TabsTrigger 
              value="mini" 
              className="data-[state=active]:bg-mini/20 rounded-xl min-h-[44px] text-xs md:text-sm"
            >
              Mini
            </TabsTrigger>
            <TabsTrigger 
              value="chakra" 
              className="data-[state=active]:bg-chakra/20 rounded-xl min-h-[44px] text-xs md:text-sm"
            >
              Chakra
            </TabsTrigger>
            <TabsTrigger 
              value="evening" 
              className="data-[state=active]:bg-evening/20 rounded-xl min-h-[44px] text-xs md:text-sm"
            >
              Evening
            </TabsTrigger>
          </TabsList>

          <TabsContent value="morning" className="mt-4 md:mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {meditations.morning.map((med) => (
                <MeditationCard key={med.title} {...med} category="morning" />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="mini" className="mt-4 md:mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {meditations.mini.map((med) => (
                <MeditationCard key={med.title} {...med} category="mini" />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="chakra" className="mt-4 md:mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {meditations.chakra.map((med) => (
                <MeditationCard key={med.title} {...med} category="chakra" />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="evening" className="mt-4 md:mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {meditations.evening.map((med) => (
                <MeditationCard key={med.title} {...med} category="evening" />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default Library;
