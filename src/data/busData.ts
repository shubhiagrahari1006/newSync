export interface BusStop {
  name: string;
  distance: number; // km from start
  eta?: number; // minutes from current position
}

export interface Bus {
  id: string;
  number: string;
  route: string;
  stops: BusStop[];
  currentStopIndex: number;
  seatsAvailable: number;
  totalSeats: number;
  status: 'available' | 'almost-full' | 'full';
  lastUpdated: Date;
  isActive: boolean;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export const busRoutes: Bus[] = [
  {
    id: 'bus21',
    number: 'BUS21',
    route: 'MITS Gwalior → Jhansi',
    stops: [
      { name: 'MITS Gwalior', distance: 0 },
      { name: 'Thatipur', distance: 8 },
      { name: 'Dabra', distance: 45 },
      { name: 'Datia', distance: 75 },
      { name: 'Jhansi', distance: 105 },
    ],
    currentStopIndex: 1,
    seatsAvailable: 24,
    totalSeats: 40,
    status: 'available',
    lastUpdated: new Date(),
    isActive: true,
    coordinates: { lat: 26.2183, lng: 78.1828 },
  },
  {
    id: 'bus15',
    number: 'BUS15',
    route: 'Gole Ka Mandir → Morena',
    stops: [
      { name: 'Gole Ka Mandir', distance: 0 },
      { name: 'Sikandar Kampoo', distance: 5 },
      { name: 'Sabalgarh', distance: 52 },
      { name: 'Morena', distance: 78 },
    ],
    currentStopIndex: 2,
    seatsAvailable: 8,
    totalSeats: 40,
    status: 'almost-full',
    lastUpdated: new Date(),
    isActive: true,
    coordinates: { lat: 26.2389, lng: 78.1689 },
  },
  {
    id: 'bus08',
    number: 'BUS08',
    route: 'Bhind → Chetakpuri',
    stops: [
      { name: 'Bhind', distance: 0 },
      { name: 'Ater Road', distance: 25 },
      { name: 'Lashkar', distance: 55 },
      { name: 'Phoolbagh', distance: 62 },
      { name: 'Chetakpuri', distance: 68 },
    ],
    currentStopIndex: 3,
    seatsAvailable: 0,
    totalSeats: 40,
    status: 'full',
    lastUpdated: new Date(),
    isActive: true,
    coordinates: { lat: 26.2500, lng: 78.1900 },
  },
  {
    id: 'bus33',
    number: 'BUS33',
    route: 'Jhansi → Gwalior',
    stops: [
      { name: 'Jhansi', distance: 0 },
      { name: 'Datia', distance: 30 },
      { name: 'Dabra', distance: 60 },
      { name: 'Thatipur', distance: 97 },
      { name: 'Gwalior', distance: 105 },
    ],
    currentStopIndex: 1,
    seatsAvailable: 32,
    totalSeats: 40,
    status: 'available',
    lastUpdated: new Date(),
    isActive: true,
    coordinates: { lat: 25.4484, lng: 78.5685 },
  },
  {
    id: 'bus42',
    number: 'BUS42',
    route: 'Gwalior → Agra',
    stops: [
      { name: 'Gwalior', distance: 0 },
      { name: 'Morena', distance: 38 },
      { name: 'Dhaulpur', distance: 78 },
      { name: 'Agra', distance: 120 },
    ],
    currentStopIndex: 0,
    seatsAvailable: 40,
    totalSeats: 40,
    status: 'available',
    lastUpdated: new Date(),
    isActive: false,
    coordinates: { lat: 26.2183, lng: 78.1828 },
  },
];

export const getStatusLabel = (status: Bus['status']): string => {
  switch (status) {
    case 'available':
      return 'Available';
    case 'almost-full':
      return 'Almost Full';
    case 'full':
      return 'Full';
    default:
      return 'Unknown';
  }
};

export const calculateProgress = (bus: Bus): { covered: number; remaining: number; total: number; percentage: number } => {
  const total = bus.stops[bus.stops.length - 1].distance;
  const covered = bus.stops[bus.currentStopIndex].distance;
  const remaining = total - covered;
  const percentage = (covered / total) * 100;
  
  return { covered, remaining, total, percentage };
};

export const getETA = (bus: Bus, stopIndex: number): number => {
  if (stopIndex <= bus.currentStopIndex) return 0;
  
  const currentDistance = bus.stops[bus.currentStopIndex].distance;
  const targetDistance = bus.stops[stopIndex].distance;
  const distance = targetDistance - currentDistance;
  
  // Assume average speed of 40 km/h
  return Math.round((distance / 40) * 60);
};
