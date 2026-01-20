import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Bus, MapPin, Users, Plus, Edit, Trash2, LogOut,
  BarChart3, Clock, Route, Settings
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Header } from '@/components/Header';
import { MapPlaceholder } from '@/components/MapPlaceholder';
import { busRoutes, Bus as BusType, getStatusLabel } from '@/data/busData';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const AdminPanel = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [routes, setRoutes] = useState(busRoutes);
  const [isAddRouteOpen, setIsAddRouteOpen] = useState(false);

  const handleLogout = () => {
    navigate('/');
  };

  const handleAddRoute = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Route added successfully!');
    setIsAddRouteOpen(false);
  };

  const handleDeleteRoute = (id: string) => {
    setRoutes(routes.filter(r => r.id !== id));
    toast.success('Route deleted successfully!');
  };

  const stats = [
    { 
      label: 'Total Buses', 
      value: routes.length, 
      icon: Bus, 
      color: 'text-primary',
      bg: 'bg-primary/10' 
    },
    { 
      label: 'Active Now', 
      value: routes.filter(r => r.isActive).length, 
      icon: MapPin, 
      color: 'text-success',
      bg: 'bg-success/10' 
    },
    { 
      label: 'Total Passengers', 
      value: '2,450+', 
      icon: Users, 
      color: 'text-warning',
      bg: 'bg-warning/10' 
    },
    { 
      label: 'Routes', 
      value: routes.length, 
      icon: Route, 
      color: 'text-accent',
      bg: 'bg-accent/10' 
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header showBack title={t('adminPanel')} />
      
      <main className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display text-2xl font-bold">{t('adminPanel')}</h1>
            <p className="text-muted-foreground">Manage buses, routes, and drivers</p>
          </div>
          <Button variant="outline" onClick={handleLogout} className="gap-2">
            <LogOut className="h-4 w-4" />
            {t('logout')}
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {stats.map((stat) => (
            <Card key={stat.label} className="shadow-card">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className={cn("p-3 rounded-xl", stat.bg)}>
                    <stat.icon className={cn("h-5 w-5", stat.color)} />
                  </div>
                  <div>
                    <div className="text-2xl font-display font-bold">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Live Map */}
          <div className="lg:col-span-2">
            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Live Bus Map
                </CardTitle>
              </CardHeader>
              <CardContent>
                <MapPlaceholder buses={routes} className="h-[400px]" />
              </CardContent>
            </Card>
          </div>

          {/* Analytics Preview */}
          <div className="space-y-6">
            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  Peak Hours
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { time: '8:00 - 9:00 AM', load: 95 },
                    { time: '5:00 - 6:00 PM', load: 88 },
                    { time: '12:00 - 1:00 PM', load: 65 },
                  ].map((hour) => (
                    <div key={hour.time}>
                      <div className="flex justify-between text-sm mb-1">
                        <span>{hour.time}</span>
                        <span className="font-semibold">{hour.load}%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className={cn(
                            "h-full rounded-full transition-all",
                            hour.load > 80 ? "bg-destructive" : hour.load > 50 ? "bg-warning" : "bg-success"
                          )}
                          style={{ width: `${hour.load}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Clock className="h-5 w-5 text-primary" />
                  Recent Updates
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { bus: 'BUS21', action: 'Location updated', time: '2 min ago' },
                    { bus: 'BUS15', action: 'Status changed', time: '5 min ago' },
                    { bus: 'BUS08', action: 'Route completed', time: '15 min ago' },
                  ].map((update, i) => (
                    <div key={i} className="flex items-center gap-3 p-2 rounded-lg bg-muted/50">
                      <div className="p-2 rounded-lg primary-gradient">
                        <Bus className="h-3 w-3 text-primary-foreground" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-sm">{update.bus}</div>
                        <div className="text-xs text-muted-foreground">{update.action}</div>
                      </div>
                      <div className="text-xs text-muted-foreground">{update.time}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Routes Table */}
        <Card className="mt-6 shadow-card">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Route className="h-5 w-5 text-primary" />
                {t('manageRoutes')}
              </CardTitle>
              <Dialog open={isAddRouteOpen} onOpenChange={setIsAddRouteOpen}>
                <DialogTrigger asChild>
                  <Button className="gap-2 primary-gradient hover:opacity-90">
                    <Plus className="h-4 w-4" />
                    {t('addRoute')}
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{t('addRoute')}</DialogTitle>
                    <DialogDescription>
                      Add a new bus route to the system
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleAddRoute} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="busNumber">Bus Number</Label>
                      <Input id="busNumber" placeholder="e.g., BUS50" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="routeName">Route Name</Label>
                      <Input id="routeName" placeholder="e.g., Gwalior → Delhi" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="stops">Stops (comma-separated)</Label>
                      <Input id="stops" placeholder="Stop 1, Stop 2, Stop 3" required />
                    </div>
                    <Button type="submit" className="w-full primary-gradient hover:opacity-90">
                      Add Route
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Bus</TableHead>
                  <TableHead>Route</TableHead>
                  <TableHead>Current Stop</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Seats</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {routes.map((bus) => (
                  <TableRow key={bus.id}>
                    <TableCell className="font-semibold">{bus.number}</TableCell>
                    <TableCell>{bus.route}</TableCell>
                    <TableCell>{bus.stops[bus.currentStopIndex].name}</TableCell>
                    <TableCell>
                      <Badge className={cn(
                        "capitalize",
                        bus.status === 'available' && "bg-success/10 text-success border-success/20",
                        bus.status === 'almost-full' && "bg-warning/10 text-warning border-warning/20",
                        bus.status === 'full' && "bg-destructive/10 text-destructive border-destructive/20"
                      )}>
                        {getStatusLabel(bus.status)}
                      </Badge>
                    </TableCell>
                    <TableCell>{bus.seatsAvailable}/{bus.totalSeats}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => handleDeleteRoute(bus.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default AdminPanel;
