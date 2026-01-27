import { Bus, Users, MapPin, Clock, Shield, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/Header';
import { useLanguage } from '@/contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';

const Landing = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const features = [
    {
      icon: MapPin,
      title: 'Real-time Tracking',
      description: 'See exactly where your bus is on the map',
    },
    {
      icon: Users,
      title: 'Seat Availability',
      description: 'Know how crowded the bus is before it arrives',
    },
    {
      icon: Clock,
      title: 'Accurate ETA',
      description: 'Get precise arrival times for each stop',
    },
    {
      icon: Shield,
      title: 'Safe & Reliable',
      description: 'Trusted by thousands of daily commuters',
    },
  ];

  return (
    <div className="min-h-screen hero-gradient">
      <Header />

      <main className="container mx-auto px-4 py-8 md:py-16">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
            <Bus className="h-4 w-4" />
            <span className="text-sm font-medium">Live Tracking Available</span>
          </div>

          <h1 className="font-display text-4xl md:text-6xl font-bold mb-6 leading-tight">
            {t('tagline')}
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            {t('description')}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              onClick={() => navigate('/passenger')}
              className="w-full sm:w-auto primary-gradient text-primary-foreground hover:opacity-90 shadow-glow px-8 py-6 text-lg font-semibold"
            >
              <Users className="mr-2 h-5 w-5" />
              {t('continueAsPassenger')}
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate('/driver/login')}
              className="w-full sm:w-auto border-2 hover:bg-primary/5 px-8 py-6 text-lg font-semibold"
            >
              <Bus className="mr-2 h-5 w-5" />
              Login as Driver / Admin
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="p-6 rounded-2xl bg-card shadow-card hover:shadow-elevated transition-all duration-300 animate-fade-in group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="p-3 rounded-xl bg-primary/10 w-fit mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Visual Bus Animation */}
        <div className="mt-16 relative">
          <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full overflow-hidden">
            <div className="flex animate-bounce-subtle">
              <div className="flex items-center gap-4 px-4 py-2 bg-card rounded-full shadow-lg mx-auto">
                <div className="p-2 rounded-full primary-gradient">
                  <Bus className="h-4 w-4 text-primary-foreground" />
                </div>
                <span className="text-sm font-medium text-muted-foreground">
                  BUS21 arriving in 5 min
                </span>
                <span className="px-2 py-0.5 rounded-full bg-success/10 text-success text-xs font-semibold">
                  24 seats
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto text-center">
          {[
            { value: '50+', label: 'Active Buses' },
            { value: '10K+', label: 'Daily Commuters' },
            { value: '100+', label: 'Routes Covered' },
            { value: '99%', label: 'Accuracy Rate' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-3xl md:text-4xl font-bold text-primary mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-16">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          © 2026 TrackMyBus. Built for local commuters.
        </div>
      </footer>
    </div>
  );
};

export default Landing;
