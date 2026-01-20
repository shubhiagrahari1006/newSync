import { Bus as BusIcon, MapPin, Clock, Users, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Bus,
  getStatusLabel,
  calculateProgress,
  getETA
} from '@/data/busData';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

interface BusCardProps {
  bus: Bus;
  onTrack?: (bus: Bus) => void;
}

export const BusCard = ({ bus, onTrack }: BusCardProps) => {
  const { t } = useLanguage();

  // ✅ SAFE GUARDS (important)
  const currentIndex = bus.currentStopIndex ?? 0;
  const seatsAvailable = bus.seatsAvailable ?? 0;
  const totalSeats = bus.totalSeats ?? 40;

  const progress = calculateProgress({
    ...bus,
    currentStopIndex: currentIndex,
  });

  const nextStopETA =
    currentIndex < bus.stops.length - 1
      ? getETA(bus, currentIndex + 1)
      : 0;

  const statusColors = {
    available: 'bg-success/10 text-success border-success/20',
    'almost-full': 'bg-warning/10 text-warning border-warning/20',
    full: 'bg-destructive/10 text-destructive border-destructive/20',
  };

  return (
    <Card className="overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 animate-fade-in group">
      <CardContent className="p-0">

        {/* Header */}
        <div className="p-4 pb-3 border-b border-border/50">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl primary-gradient shadow-glow">
                <BusIcon className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg">{bus.number}</h3>
                <p className="text-sm text-muted-foreground">{bus.route}</p>
              </div>
            </div>

            <Badge
              variant="outline"
              className={cn(
                'font-medium',
                statusColors[bus.status]
              )}
            >
              {t(
                bus.status === 'available'
                  ? 'available'
                  : bus.status === 'almost-full'
                  ? 'almostFull'
                  : 'full'
              )}
            </Badge>
          </div>
        </div>

        {/* Route Progress */}
        <div className="px-4 py-3 bg-muted/30">
          <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
            <span>{progress.covered} km</span>
            <span>{progress.total} km</span>
          </div>

          <div className="relative h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="absolute h-full primary-gradient rounded-full transition-all duration-500"
              style={{ width: `${progress.percentage}%` }}
            />
            <div
              className="absolute h-4 w-4 -top-1 bg-primary rounded-full border-2 border-primary-foreground shadow-lg"
              style={{ left: `calc(${progress.percentage}% - 8px)` }}
            />
          </div>

          <div className="flex justify-between mt-2">
            {bus.stops.map((stop, index) => (
              <div
                key={stop.name}
                className={cn(
                  "flex flex-col items-center",
                  index <= currentIndex ? "opacity-100" : "opacity-40"
                )}
              >
                <div
                  className={cn(
                    "w-2 h-2 rounded-full mb-1",
                    index <= currentIndex
                      ? "bg-primary"
                      : "bg-muted-foreground/40"
                  )}
                />
                <span
                  className={cn(
                    "text-[10px] truncate",
                    index === currentIndex &&
                      "font-semibold text-primary"
                  )}
                >
                  {stop.name.split(' ')[0]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Info Grid */}
        <div className="p-4 grid grid-cols-3 gap-3">
          <div className="text-center p-2 rounded-lg bg-muted/50">
            <MapPin className="h-3 w-3 mx-auto mb-1 text-muted-foreground" />
            <p className="font-semibold text-sm truncate">
              {bus.stops[currentIndex]?.name ?? '—'}
            </p>
          </div>

          <div className="text-center p-2 rounded-lg bg-muted/50">
            <Users className="h-3 w-3 mx-auto mb-1 text-muted-foreground" />
            <p className={cn(
              "font-bold text-lg",
              seatsAvailable === 0 && "text-destructive",
              seatsAvailable > 0 && seatsAvailable <= 10 && "text-warning",
              seatsAvailable > 10 && "text-success"
            )}>
              {seatsAvailable}/{totalSeats}
            </p>
          </div>

          <div className="text-center p-2 rounded-lg bg-muted/50">
            <Clock className="h-3 w-3 mx-auto mb-1 text-muted-foreground" />
            <p className="font-bold text-lg text-primary">
              {nextStopETA > 0 ? nextStopETA : '—'}
            </p>
          </div>
        </div>

        {/* Action */}
        <div className="px-4 pb-4">
          <Button
            onClick={() => onTrack?.(bus)}
            className="w-full primary-gradient text-primary-foreground"
          >
            {t('trackBus')}
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

      </CardContent>
    </Card>
  );
};
