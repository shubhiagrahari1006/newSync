import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'hi' | 'mr' | 'gu';

interface Translations {
  [key: string]: {
    en: string;
    hi: string;
    mr: string;
    gu: string;
  };
}

const translations: Translations = {
  appName: {
    en: 'TrackMyBus',
    hi: 'ट्रैकमायबस',
    mr: 'ट्रॅकमायबस',
    gu: 'ટ્રેકમાયબસ',
  },
  tagline: {
    en: 'Live Bus Tracking & Seat Availability',
    hi: 'लाइव बस ट्रैकिंग और सीट उपलब्धता',
    mr: 'लाइव्ह बस ट्रॅकिंग आणि सीट उपलब्धता',
    gu: 'લાઇવ બસ ટ્રેકિંગ અને સીટ ઉપલબ્ધતા',
  },
  description: {
    en: 'Track your local bus location, seats, and arrival time in real time',
    hi: 'रियल टाइम में अपनी लोकल बस की लोकेशन, सीटें और आगमन समय ट्रैक करें',
    mr: 'तुमच्या स्थानिक बसचे स्थान, सीट्स आणि आगमन वेळ रिअल टाइममध्ये ट्रॅक करा',
    gu: 'તમારી સ્થાનિક બસનું સ્થાન, બેઠકો અને આગમન સમય રીઅલ ટાઇમમાં ટ્રૅક કરો',
  },
  loginAsDriver: {
    en: 'Login as Driver',
    hi: 'ड्राइवर के रूप में लॉगिन करें',
    mr: 'ड्रायव्हर म्हणून लॉगिन करा',
    gu: 'ડ્રાઇવર તરીકે લોગિન કરો',
  },
  continueAsPassenger: {
    en: 'Continue as Passenger',
    hi: 'यात्री के रूप में जारी रखें',
    mr: 'प्रवासी म्हणून सुरू ठेवा',
    gu: 'મુસાફર તરીકે ચાલુ રાખો',
  },
  busNumber: {
    en: 'Bus Number',
    hi: 'बस नंबर',
    mr: 'बस नंबर',
    gu: 'બસ નંબર',
  },
  currentStop: {
    en: 'Current Stop',
    hi: 'वर्तमान स्टॉप',
    mr: 'सध्याचा थांबा',
    gu: 'વર્તમાન સ્ટોપ',
  },
  nextStop: {
    en: 'Next Stop',
    hi: 'अगला स्टॉप',
    mr: 'पुढील थांबा',
    gu: 'આગલું સ્ટોપ',
  },
  seatsAvailable: {
    en: 'Seats Available',
    hi: 'उपलब्ध सीटें',
    mr: 'उपलब्ध सीट्स',
    gu: 'ઉપલબ્ધ બેઠકો',
  },
  eta: {
    en: 'ETA',
    hi: 'अनुमानित समय',
    mr: 'अंदाजित वेळ',
    gu: 'અંદાજિત સમય',
  },
  available: {
    en: 'Available',
    hi: 'उपलब्ध',
    mr: 'उपलब्ध',
    gu: 'ઉપલબ્ધ',
  },
  almostFull: {
    en: 'Almost Full',
    hi: 'लगभग भरी',
    mr: 'जवळजवळ भरलेले',
    gu: 'લગભગ ભરેલું',
  },
  full: {
    en: 'Full',
    hi: 'भरी हुई',
    mr: 'भरलेले',
    gu: 'ભરેલું',
  },
  filterByBus: {
    en: 'Filter by Bus',
    hi: 'बस द्वारा फ़िल्टर करें',
    mr: 'बस नुसार फिल्टर करा',
    gu: 'બસ દ્વારા ફિલ્ટર કરો',
  },
  allBuses: {
    en: 'All Buses',
    hi: 'सभी बसें',
    mr: 'सर्व बसेस',
    gu: 'બધી બસો',
  },
  trackBus: {
    en: 'Track Bus',
    hi: 'बस ट्रैक करें',
    mr: 'बस ट्रॅक करा',
    gu: 'બસ ટ્રૅક કરો',
  },
  updateStatus: {
    en: 'Update Status',
    hi: 'स्थिति अपडेट करें',
    mr: 'स्थिती अद्यतनित करा',
    gu: 'સ્થિતિ અપડેટ કરો',
  },
  startTracking: {
    en: 'Start Tracking',
    hi: 'ट्रैकिंग शुरू करें',
    mr: 'ट्रॅकिंग सुरू करा',
    gu: 'ટ્રેકિંગ શરૂ કરો',
  },
  stopTracking: {
    en: 'Stop Tracking',
    hi: 'ट्रैकिंग बंद करें',
    mr: 'ट्रॅकिंग थांबवा',
    gu: 'ટ્રેકિંગ બંધ કરો',
  },
  selectBus: {
    en: 'Select Bus',
    hi: 'बस चुनें',
    mr: 'बस निवडा',
    gu: 'બસ પસંદ કરો',
  },
  driverPanel: {
    en: 'Driver Panel',
    hi: 'ड्राइवर पैनल',
    mr: 'ड्रायव्हर पॅनेल',
    gu: 'ડ્રાઇવર પેનલ',
  },
  adminPanel: {
    en: 'Admin Panel',
    hi: 'एडमिन पैनल',
    mr: 'प्रशासक पॅनेल',
    gu: 'એડમિન પેનલ',
  },
  logout: {
    en: 'Logout',
    hi: 'लॉगआउट',
    mr: 'लॉगआउट',
    gu: 'લોગઆઉટ',
  },
  email: {
    en: 'Email',
    hi: 'ईमेल',
    mr: 'ईमेल',
    gu: 'ઈમેલ',
  },
  password: {
    en: 'Password',
    hi: 'पासवर्ड',
    mr: 'पासवर्ड',
    gu: 'પાસવર્ડ',
  },
  login: {
    en: 'Login',
    hi: 'लॉगिन',
    mr: 'लॉगिन',
    gu: 'લોગિન',
  },
  distanceCovered: {
    en: 'Distance Covered',
    hi: 'तय की गई दूरी',
    mr: 'पार केलेले अंतर',
    gu: 'કાપેલું અંતર',
  },
  remainingDistance: {
    en: 'Remaining',
    hi: 'शेष',
    mr: 'बाकी',
    gu: 'બાકી',
  },
  totalDistance: {
    en: 'Total Distance',
    hi: 'कुल दूरी',
    mr: 'एकूण अंतर',
    gu: 'કુલ અંતર',
  },
  minutes: {
    en: 'min',
    hi: 'मिनट',
    mr: 'मिनिट',
    gu: 'મિનિટ',
  },
  addRoute: {
    en: 'Add Route',
    hi: 'रूट जोड़ें',
    mr: 'मार्ग जोडा',
    gu: 'રૂટ ઉમેરો',
  },
  manageRoutes: {
    en: 'Manage Routes',
    hi: 'रूट प्रबंधित करें',
    mr: 'मार्ग व्यवस्थापित करा',
    gu: 'રૂટ્સ મેનેજ કરો',
  },
  dashboard: {
    en: 'Dashboard',
    hi: 'डैशबोर्ड',
    mr: 'डॅशबोर्ड',
    gu: 'ડેશબોર્ડ',
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved as Language) || 'en';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const t = (key: string): string => {
    return translations[key]?.[language] || translations[key]?.en || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
