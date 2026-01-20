import { MapPin, Bus as BusIcon, Navigation } from 'lucide-react';
import { Bus } from '@/data/busData';
import { cn } from '@/lib/utils';

interface MapPlaceholderProps {
  buses: Bus[];
  selectedBus?: Bus | null;
  className?: string;
}

export const MapPlaceholder = ({ buses, selectedBus, className }: MapPlaceholderProps) => {
  const activeBuses = buses.filter(b => b.isActive);

  return (
    <div className={cn(
      "relative w-full h-full min-h-[400px] bg-muted/30 rounded-2xl overflow-hidden border border-border/50",
      className
    )}>
      {/* Map grid background */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(hsl(var(--border)) 1px, transparent 1px),
            linear-gradient(90deg, hsl(var(--border)) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Decorative routes */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path 
          d="M 10 80 Q 30 60 50 50 T 90 30" 
          fill="none" 
          stroke="hsl(var(--primary))" 
          strokeWidth="0.3" 
          strokeDasharray="2,2"
          opacity="0.5"
        />
        <path 
          d="M 20 20 Q 40 40 60 50 T 80 80" 
          fill="none" 
          stroke="hsl(var(--primary))" 
          strokeWidth="0.3" 
          strokeDasharray="2,2"
          opacity="0.5"
        />
      </svg>

      {/* Bus markers */}
      {activeBuses.map((bus, index) => {
        const isSelected = selectedBus?.id === bus.id;
        // Position buses in different locations
        const positions = [
          { top: '30%', left: '25%' },
          { top: '45%', left: '60%' },
          { top: '65%', left: '35%' },
          { top: '25%', left: '70%' },
          { top: '55%', left: '20%' },
        ];
        const pos = positions[index % positions.length];

        return (
          <div
            key={bus.id}
            className={cn(
              "absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 cursor-pointer",
              isSelected && "z-10"
            )}
            style={{ top: pos.top, left: pos.left }}
          >
            {/* Pulse effect */}
            {isSelected && (
              <div className="absolute inset-0 w-12 h-12 -m-3 rounded-full bg-primary/20 animate-ping" />
            )}
            
            {/* Bus marker */}
            <div className={cn(
              "relative p-2 rounded-full shadow-lg transition-all duration-300 bus-marker",
              isSelected 
                ? "primary-gradient scale-125 shadow-glow" 
                : "bg-card border-2 border-primary"
            )}>
              <BusIcon className={cn(
                "h-5 w-5",
                isSelected ? "text-primary-foreground" : "text-primary"
              )} />
            </div>
            
            {/* Label */}
            <div className={cn(
              "absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 rounded-md text-xs font-semibold whitespace-nowrap transition-all",
              isSelected 
                ? "bg-primary text-primary-foreground shadow-lg" 
                : "bg-card text-foreground border border-border shadow"
            )}>
              {bus.number}
            </div>
          </div>
        );
      })}

      {/* Stop markers */}
      <div className="absolute top-[20%] left-[15%] flex items-center gap-1">
        <MapPin className="h-4 w-4 text-success" />
        <span className="text-xs text-muted-foreground bg-card/80 px-1 rounded">MITS</span>
      </div>
      <div className="absolute top-[75%] left-[75%] flex items-center gap-1">
        <MapPin className="h-4 w-4 text-destructive" />
        <span className="text-xs text-muted-foreground bg-card/80 px-1 rounded">Jhansi</span>
      </div>
      <div className="absolute top-[40%] left-[80%] flex items-center gap-1">
        <MapPin className="h-4 w-4 text-warning" />
        <span className="text-xs text-muted-foreground bg-card/80 px-1 rounded">Morena</span>
      </div>

      {/* Map controls placeholder */}
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <button className="p-2 bg-card rounded-lg border border-border shadow hover:shadow-md transition-shadow">
          <Navigation className="h-4 w-4 text-muted-foreground" />
        </button>
      </div>

      {/* Google Maps attribution placeholder */}
      <div className="absolute bottom-4 left-4 text-xs text-muted-foreground bg-card/80 backdrop-blur-sm px-2 py-1 rounded">
        🗺️ Map integration ready for Google Maps API
      </div>
    </div>
  );
};
