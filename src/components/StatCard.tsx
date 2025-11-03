import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  className?: string;
}

export const StatCard = ({ icon: Icon, label, value, className }: StatCardProps) => {
  return (
    <div className={cn("glass-card rounded-xl p-4 md:p-5 animate-float", className)}>
      <div className="flex items-center gap-3">
        <div className="p-2 md:p-3 bg-primary/20 rounded-lg">
          <Icon className="w-5 h-5 md:w-6 md:h-6 text-primary" />
        </div>
        <div>
          <p className="text-xs md:text-sm text-muted-foreground">{label}</p>
          <p className="text-xl md:text-2xl font-serif font-semibold text-foreground">{value}</p>
        </div>
      </div>
    </div>
  );
};
