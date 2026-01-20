import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bus, MapPin, Users, Play, Pause, LogOut,
  Plus, Minus, CheckCircle, AlertTriangle, XCircle
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Header } from "@/components/Header";
import { busRoutes } from "@/data/busData";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

// 🔥 Firebase
import { ref, update } from "firebase/database";
import { database } from "@/firebase/firebaseConfig";

const DriverPanel = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [selectedBusId, setSelectedBusId] = useState(busRoutes[0].id);
  const [isTracking, setIsTracking] = useState(false);
  const [currentStopIndex, setCurrentStopIndex] = useState(0);
  const [seatsAvailable, setSeatsAvailable] = useState(24);
  const [busStatus, setBusStatus] = useState<
    "available" | "almost-full" | "full"
  >("available");

  const selectedBus = busRoutes.find(b => b.id === selectedBusId);

  const handleLogout = () => navigate("/");

  const handleToggleTracking = () => {
    setIsTracking(!isTracking);
    toast.success(isTracking ? "GPS tracking stopped" : "GPS tracking started");
  };

  // 🔥 MAIN FIREBASE WRITE FUNCTION
  const handleUpdateStatus = async () => {
    if (!selectedBus) return;

    try {
      await update(ref(database, `buses/${selectedBus.number}`), {
        busNumber: selectedBus.number,
        route: selectedBus.route,
        currentStopIndex,
        currentStop: selectedBus.stops[currentStopIndex].name,
        seatsAvailable,
        status: busStatus,
        lastUpdated: Date.now()
      });

      toast.success("Bus status updated (Realtime)");
      console.log("🔥 Firebase WRITE successful");
    } catch (err) {
      console.error(err);
      toast.error("Firebase update failed");
    }
  };

  const handleSeatChange = (delta: number) => {
    const newSeats = Math.max(0, Math.min(40, seatsAvailable + delta));
    setSeatsAvailable(newSeats);

    if (newSeats === 0) setBusStatus("full");
    else if (newSeats <= 10) setBusStatus("almost-full");
    else setBusStatus("available");
  };

  const statusConfig = {
    available: { icon: CheckCircle, color: "text-success", bg: "bg-success/10" },
    "almost-full": { icon: AlertTriangle, color: "text-warning", bg: "bg-warning/10" },
    full: { icon: XCircle, color: "text-destructive", bg: "bg-destructive/10" },
  };

  return (
    <div className="min-h-screen bg-background">
      <Header showBack title={t("driverPanel")} />

      <main className="container mx-auto px-4 py-6">
        <div className="flex justify-between mb-6">
          <h1 className="text-2xl font-bold">{t("driverPanel")}</h1>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="h-4 w-4 mr-2" /> {t("logout")}
          </Button>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* LEFT */}
          <div className="space-y-6">
            <Card>
              <CardHeader><CardTitle>Select Bus</CardTitle></CardHeader>
              <CardContent>
                <Select value={selectedBusId} onValueChange={setSelectedBusId}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {busRoutes.map(bus => (
                      <SelectItem key={bus.id} value={bus.id}>
                        {bus.number} – {bus.route}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>Current Stop</CardTitle></CardHeader>
              <CardContent>
                <Select
                  value={currentStopIndex.toString()}
                  onValueChange={v => setCurrentStopIndex(parseInt(v))}
                >
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {selectedBus?.stops.map((s, i) => (
                      <SelectItem key={i} value={i.toString()}>
                        {i + 1}. {s.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>
          </div>

          {/* RIGHT */}
          <div className="space-y-6">
            <Card>
              <CardHeader><CardTitle>Seats Available</CardTitle></CardHeader>
              <CardContent className="flex items-center justify-between">
                <Button onClick={() => handleSeatChange(-1)}><Minus /></Button>
                <span className="text-4xl font-bold">{seatsAvailable}</span>
                <Button onClick={() => handleSeatChange(1)}><Plus /></Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader><CardTitle>Status</CardTitle></CardHeader>
              <CardContent className="grid grid-cols-3 gap-3">
                {(Object.keys(statusConfig) as any).map((status) => {
                  const cfg = statusConfig[status];
                  const Icon = cfg.icon;
                  return (
                    <button
                      key={status}
                      onClick={() => setBusStatus(status)}
                      className={cn(
                        "p-3 rounded border",
                        busStatus === status && cfg.bg
                      )}
                    >
                      <Icon className={cfg.color} />
                      <div>{status}</div>
                    </button>
                  );
                })}
              </CardContent>
            </Card>

            <Button
              onClick={handleUpdateStatus}
              className="w-full py-6 text-lg primary-gradient"
            >
              {t("updateStatus")}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DriverPanel;
