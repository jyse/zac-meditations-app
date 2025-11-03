import { Layout } from "@/components/Layout";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Bell, Volume2, Watch } from "lucide-react";

const Settings = () => {
  return (
    <Layout>
      <div className="space-y-6 md:space-y-8 pb-24 md:pb-8">
        <div className="space-y-2 md:space-y-3 px-1">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold glow-text">
            Settings
          </h1>
          <p className="text-base md:text-lg text-muted-foreground">
            Configure your sacred space
          </p>
        </div>

        {/* Notifications */}
        <div className="glass-card rounded-2xl p-5 md:p-6 space-y-6">
          <div className="flex items-center gap-3 mb-4">
            <Bell className="w-5 h-5 text-primary" />
            <h2 className="text-xl md:text-2xl font-serif font-semibold">Notifications</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between glass-panel rounded-xl p-4 min-h-[60px]">
              <div className="flex-1 mr-4">
                <Label htmlFor="reminders" className="text-sm md:text-base font-medium">
                  Session Reminders
                </Label>
                <p className="text-xs md:text-sm text-muted-foreground mt-1">
                  Gentle notifications before your scheduled meditations
                </p>
              </div>
              <Switch id="reminders" defaultChecked />
            </div>

            <div className="flex flex-col md:flex-row md:items-center md:justify-between glass-panel rounded-xl p-4 gap-3 md:gap-4 min-h-[60px]">
              <div className="flex-1">
                <Label htmlFor="reminder-time" className="text-sm md:text-base font-medium">
                  Remind Me Before
                </Label>
                <p className="text-xs md:text-sm text-muted-foreground mt-1">
                  How early would you like to be notified?
                </p>
              </div>
              <Select defaultValue="10">
                <SelectTrigger className="w-full md:w-32 min-h-[44px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5">5 minutes</SelectItem>
                  <SelectItem value="10">10 minutes</SelectItem>
                  <SelectItem value="15">15 minutes</SelectItem>
                  <SelectItem value="30">30 minutes</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="glass-panel rounded-xl p-4 border border-primary/20">
              <p className="text-xs md:text-sm text-muted-foreground mb-2">Preview:</p>
              <div className="bg-background/50 rounded-lg p-3 border border-primary/30">
                <p className="text-sm font-medium">Chakra Alignment begins in 10 minutes</p>
                <p className="text-xs text-muted-foreground mt-1">Breathe and prepare your sacred space</p>
              </div>
            </div>
          </div>
        </div>

        {/* Audio */}
        <div className="glass-card rounded-2xl p-5 md:p-6 space-y-6">
          <div className="flex items-center gap-3 mb-4">
            <Volume2 className="w-5 h-5 text-primary" />
            <h2 className="text-xl md:text-2xl font-serif font-semibold">Audio</h2>
          </div>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between glass-panel rounded-xl p-4 gap-3 md:gap-4 min-h-[60px]">
            <div className="flex-1">
              <Label htmlFor="notification-sound" className="text-sm md:text-base font-medium">
                Notification Sound
              </Label>
              <p className="text-xs md:text-sm text-muted-foreground mt-1">
                Choose your reminder tone
              </p>
            </div>
            <Select defaultValue="bell">
              <SelectTrigger className="w-full md:w-40 min-h-[44px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="bell">Soft Bell</SelectItem>
                <SelectItem value="chime">Crystal Chime</SelectItem>
                <SelectItem value="bowl">Singing Bowl</SelectItem>
                <SelectItem value="gong">Gentle Gong</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Integrations */}
        <div className="glass-card rounded-2xl p-5 md:p-6 space-y-6">
          <div className="flex items-center gap-3 mb-4">
            <Watch className="w-5 h-5 text-primary" />
            <h2 className="text-xl md:text-2xl font-serif font-semibold">Integrations</h2>
          </div>

          <div className="flex items-center justify-between glass-panel rounded-xl p-4 min-h-[60px]">
            <div className="flex-1 mr-4">
              <Label htmlFor="apple-watch" className="text-sm md:text-base font-medium">
                Apple Watch Sync
              </Label>
              <p className="text-xs md:text-sm text-muted-foreground mt-1">
                Receive reminders on your wrist
              </p>
            </div>
            <Switch id="apple-watch" />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Settings;
