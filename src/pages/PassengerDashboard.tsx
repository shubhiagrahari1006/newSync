import { useEffect, useState } from 'react';
import { MapPin, Filter, Bell } from 'lucide-react';
import { Header } from '@/components/Header';
import { BusCard } from '@/components/BusCard';
import { MapPlaceholder } from '@/components/MapPlaceholder';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { busRoutes, Bus } from '@/data/busData';
import { useLanguage } from '@/contexts/LanguageContext';

// 🔥 Firebase
import { ref, onValue } from "firebase/database";
import { database } from "@/firebase/firebaseConfig";

// ✅ helper (NO UI IMPACT)
const isLiveBus = (bus: Bus, liveBusData: any) =>
  liveBusData && liveBusData.busNumber === bus.number;

const PassengerDashboard = () => {
  const { t } = useLanguage();

  const [selectedBusFilter, setSelectedBusFilter] = useState<string>('all');
  const [selectedBus, setSelectedBus] = useState<Bus | null>(null);

  // 🔥 live firebase data (ONLY for selected bus)
  const [liveBusData, setLiveBusData] = useState<any>(null);

  const filteredBuses =
    selectedBusFilter === 'all'
      ? busRoutes
      : busRoutes.filter(bus => bus.id === selectedBusFilter);

  const handleTrackBus = (bus: Bus) => {
    setSelectedBus(bus);
  };

  // 🔥 realtime listener
  useEffect(() => {
    if (!selectedBus) return;

    const busRef = ref(database, `buses/${selectedBus.number}`);

    const unsub = onValue(busRef, (snapshot) => {
      if (snapshot.exists()) {
        setLiveBusData(snapshot.val());
      }
    });

    return () => unsub();
  }, [selectedBus]);

  return (
    <div className="min-h-screen bg-background">
      <Header showBack />

      <main className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold mb-1">
              {t('dashboard')}
            </h1>
            <p className="text-muted-foreground">
              Track live bus locations and seat availability
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Select value={selectedBusFilter} onValueChange={setSelectedBusFilter}>
              <SelectTrigger className="w-[180px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder={t('filterByBus')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t('allBuses')}</SelectItem>
                {busRoutes.map(bus => (
                  <SelectItem key={bus.id} value={bus.id}>
                    {bus.number} - {bus.route.split('→')[0].trim()}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button variant="outline" size="icon">
              <Bell className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Map */}
          <div className="lg:sticky lg:top-24 h-fit">
            <div className="rounded-2xl overflow-hidden shadow-card">
              <MapPlaceholder
                buses={filteredBuses}
                selectedBus={selectedBus}
                className="h-[400px] lg:h-[calc(100vh-200px)]"
              />
            </div>
          </div>

          {/* RIGHT SIDE — Bus Cards (DATA FIX ONLY) */}
          <div className="space-y-4">
            <h2 className="font-semibold text-lg">
              Active Buses ({filteredBuses.filter(b => b.isActive).length})
            </h2>

            {filteredBuses.map(bus => (
              <BusCard
                key={bus.id}
                bus={{
                  ...bus,
                  currentStopIndex: isLiveBus(bus, liveBusData)
                    ? liveBusData.currentStopIndex
                    : bus.currentStopIndex,
                  seatsAvailable: isLiveBus(bus, liveBusData)
                    ? liveBusData.seatsAvailable
                    : bus.seatsAvailable,
                  status: isLiveBus(bus, liveBusData)
                    ? liveBusData.status
                    : bus.status,
                }}
                onTrack={handleTrackBus}
              />
            ))}

            {filteredBuses.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                <MapPin className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No buses found</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default PassengerDashboard;
