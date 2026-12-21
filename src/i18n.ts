import { useEffect, useState } from 'react';
import { LANG_STORAGE_KEY } from './lib/site';

export type Lang = 'en' | 'el';

export type Copy = {
  pageTitle: string;
  skip: string;
  languageLabel: string;
  navLabel: string;
  nav: Array<{ href: string; label: string }>;
  eyebrow: string;
  heroTitle: string;
  heroBody: string;
  cta: string;
  stats: { websites: string; apps: string; code: string };
  servicesTitle: string;
  servicesIntro: string;
  services: Array<{ title: string; body: string }>;
  websitesTitle: string;
  filterLabel: string;
  emptyWebsites: string;
  websiteCount: (count: number) => string;
  websiteFiltered: (count: number, category: string) => string;
  categories: Record<string, string>;
  archive: string;
  offline: string;
  technologies: string;
  androidTitle: string;
  androidIntro: string;
  codeTitle: string;
  codeIntro: string;
  contactTitle: string;
  contactIntro: string;
  name: string;
  email: string;
  service: string;
  message: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  messagePlaceholder: string;
  servicePlaceholder: string;
  submit: string;
  inquiryOpened: string;
  serviceOptions: Array<{ value: string; label: string }>;
  inquiryInvalid: string;
  direct: string;
  profiles: string;
  footer: (year: number) => string;
  previewAlt: (name: string) => string;
  profileLinks: {
    linkedin: string;
    codeCanyon: string;
    playFree: string;
    playAds: string;
  };
};

const copy: Record<Lang, Copy> = {
  en: {
    pageTitle: 'Christopher Drosos — Websites & E-shops | Athens, Greece',
    skip: 'Skip to content',
    languageLabel: 'Language',
    navLabel: 'Portfolio sections',
    nav: [
      { href: '#services', label: 'Services' },
      { href: '#websites', label: 'Sites' },
      { href: '#android', label: 'Apps' },
      { href: '#code', label: 'Code' },
      { href: '#contact', label: 'Contact' },
    ],
    eyebrow: 'Websites & E-shops · Athens, Greece',
    heroTitle: 'Websites and e-shops built to stand out and convert.',
    heroBody:
      'I design and build fast business websites and WooCommerce stores with a focus on technical SEO, performance, and reliable ongoing support.',
    cta: 'Request a Quote',
    stats: { websites: 'Websites', apps: 'Android apps', code: 'Code examples' },
    servicesTitle: 'Services',
    servicesIntro: 'Business websites, e-shops, search visibility, and ongoing support.',
    services: [
      {
        title: 'Business Websites',
        body: 'Clear, responsive WordPress sites that present the business and make it easy to get in touch.',
      },
      {
        title: 'E-shops',
        body: 'WooCommerce shops with payments, shipping, and a checkout that helps people buy.',
      },
      {
        title: 'Technical SEO & Analytics',
        body: 'So the site can be found: technical SEO, Google Analytics, Search Console, and privacy-friendly cookies.',
      },
      {
        title: 'Speed, Security & Maintenance',
        body: 'A fast, secure site, with backups and updates looked after over time.',
      },
    ],
    websitesTitle: 'Websites',
    filterLabel: 'Filter websites by category',
    emptyWebsites: 'No websites in this category.',
    websiteCount: (count) => (count === 1 ? '1 client website' : `${count} client websites`),
    websiteFiltered: (count, category) => (count === 1 ? `1 in ${category}` : `${count} in ${category}`),
    categories: {
      All: 'All',
      'E-shop': 'E-shop',
      Company: 'Company',
      'Supermarket Profile': 'Supermarket Profile',
      Portfolio: 'Portfolio',
      'Travel Agency': 'Travel Agency',
      'Rooms to let': 'Rooms to let',
    },
    archive: 'ARCHIVE',
    offline: 'OFFLINE',
    technologies: 'Technologies',
    androidTitle: 'Android apps',
    androidIntro: 'Selected Android apps, on Google Play and CodeCanyon.',
    codeTitle: 'Code',
    codeIntro: 'Selected code samples in C# and MQL4.',
    contactTitle: 'Contact',
    contactIntro:
      "Planning a new website or upgrading your e-shop? Tell me a bit about your project and I'll get back to you soon.",
    name: 'Name',
    email: 'Email',
    service: 'Service',
    message: 'Message',
    namePlaceholder: 'Your name',
    emailPlaceholder: 'you@company.com',
    messagePlaceholder: 'What the business does, and what you want the site to do.',
    servicePlaceholder: 'Select a service',
    submit: 'Send Message',
    serviceOptions: [
      { value: 'Website', label: 'Website' },
      { value: 'E-shop', label: 'E-shop' },
      { value: 'SEO & Speed', label: 'SEO & Speed' },
      { value: 'Maintenance', label: 'Maintenance' },
    ],
    inquiryOpened: 'Thanks! Your email app opened with your message ready — just hit send.',
    inquiryInvalid: 'Add your name, a valid email, the service, and a short message.',
    direct: 'Email',
    profiles: 'Profiles',
    footer: (year) => `© ${year} Christopher P. Drosos. All rights reserved.`,
    previewAlt: (name) => `${name} homepage preview`,
    profileLinks: {
      linkedin: 'LinkedIn Profile',
      codeCanyon: 'CodeCanyon Profile',
      playFree: 'Google Play Free Apps',
      playAds: 'Google Play Apps w/ Ads',
    },
  },
  el: {
    pageTitle: 'Christopher Drosos — Ιστοσελίδες & E-shops | Αθήνα',
    skip: 'Μετάβαση στο περιεχόμενο',
    languageLabel: 'Γλώσσα',
    navLabel: 'Ενότητες',
    nav: [
      { href: '#services', label: 'Υπηρεσίες' },
      { href: '#websites', label: 'Έργα' },
      { href: '#android', label: 'Εφαρμογές' },
      { href: '#code', label: 'Κώδικας' },
      { href: '#contact', label: 'Επικοινωνία' },
    ],
    eyebrow: 'Κατασκευή Ιστοσελίδων & E-shops · Αθήνα',
    heroTitle: 'Ιστοσελίδες και e-shops που ξεχωρίζουν και φέρνουν αποτελέσματα.',
    heroBody:
      'Σχεδιάζω και υλοποιώ γρήγορες εταιρικές ιστοσελίδες και ηλεκτρονικά καταστήματα σε WordPress & WooCommerce, με έμφαση στο τεχνικό SEO, την ταχύτητα και τη συνεχή υποστήριξη.',
    cta: 'Ζητήστε Προσφορά',
    stats: { websites: 'Ιστοσελίδες', apps: 'Εφαρμογές Android', code: 'Παραδείγματα κώδικα' },
    servicesTitle: 'Υπηρεσίες',
    servicesIntro: 'Εταιρικές ιστοσελίδες, e-shops, εμφάνιση στην αναζήτηση και συνεχής υποστήριξη.',
    services: [
      {
        title: 'Εταιρικές Ιστοσελίδες',
        body: 'Καθαρές, responsive ιστοσελίδες σε WordPress, που παρουσιάζουν την επιχείρηση και διευκολύνουν την επικοινωνία.',
      },
      {
        title: 'Ηλεκτρονικά Καταστήματα',
        body: 'Καταστήματα WooCommerce με πληρωμές, αποστολές και μια αγορά που βοηθάει τον πελάτη να ολοκληρώσει την παραγγελία.',
      },
      {
        title: 'SEO & Analytics',
        body: 'Για να σας βρίσκουν: τεχνικό SEO, Google Analytics, Search Console και cookies με σεβασμό στην ιδιωτικότητα.',
      },
      {
        title: 'Ταχύτητα, Ασφάλεια & Υποστήριξη',
        body: 'Γρήγορη και ασφαλής ιστοσελίδα, με αντίγραφα ασφαλείας και ενημερώσεις στο χρόνο.',
      },
    ],
    websitesTitle: 'Ιστοσελίδες',
    filterLabel: 'Φιλτράρισμα ιστοσελίδων ανά κατηγορία',
    emptyWebsites: 'Δεν υπάρχουν ιστοσελίδες σε αυτή την κατηγορία.',
    websiteCount: (count) => (count === 1 ? '1 ιστοσελίδα πελάτη' : `${count} ιστοσελίδες πελατών`),
    websiteFiltered: (count, category) => (count === 1 ? `1 στην κατηγορία ${category}` : `${count} στην κατηγορία ${category}`),
    categories: {
      All: 'Όλα',
      'E-shop': 'E-shop',
      Company: 'Εταιρεία',
      'Supermarket Profile': 'Προφίλ supermarket',
      Portfolio: 'Portfolio',
      'Travel Agency': 'Ταξιδιωτικό γραφείο',
      'Rooms to let': 'Ενοικιαζόμενα',
    },
    archive: 'ΑΡΧΕΙΟ',
    offline: 'OFFLINE',
    technologies: 'Τεχνολογίες',
    androidTitle: 'Εφαρμογές Android',
    androidIntro: 'Επιλεγμένες εφαρμογές Android, στο Google Play και στο CodeCanyon.',
    codeTitle: 'Κώδικας',
    codeIntro: 'Επιλεγμένα παραδείγματα κώδικα σε C# και MQL4.',
    contactTitle: 'Επικοινωνία',
    contactIntro:
      'Θέλετε μια νέα ιστοσελίδα ή αναβάθμιση του e-shop σας; Στείλτε μου λίγα λόγια για το έργο σας και θα επικοινωνήσω σύντομα μαζί σας.',
    name: 'Όνομα',
    email: 'Email',
    service: 'Υπηρεσία',
    message: 'Μήνυμα',
    namePlaceholder: 'Το όνομά σας',
    emailPlaceholder: 'you@company.com',
    messagePlaceholder: 'Τι κάνει η επιχείρηση και τι θέλετε να κάνει η ιστοσελίδα.',
    servicePlaceholder: 'Επιλέξτε υπηρεσία',
    submit: 'Αποστολή μηνύματος',
    serviceOptions: [
      { value: 'Website', label: 'Ιστοσελίδα' },
      { value: 'E-shop', label: 'Ηλεκτρονικό κατάστημα' },
      { value: 'SEO & Speed', label: 'SEO & Ταχύτητα' },
      { value: 'Maintenance', label: 'Συντήρηση' },
    ],
    inquiryOpened: 'Ευχαριστώ! Άνοιξε η εφαρμογή email σας με έτοιμο το μήνυμα — πατήστε αποστολή για να το λάβω.',
    inquiryInvalid: 'Συμπληρώστε όνομα, έγκυρο email, υπηρεσία και ένα σύντομο μήνυμα.',
    direct: 'Email',
    profiles: 'Προφίλ',
    footer: (year) => `© ${year} Christopher P. Drosos. Με επιφύλαξη παντός δικαιώματος.`,
    previewAlt: (name) => `Προεπισκόπηση αρχικής — ${name}`,
    profileLinks: {
      linkedin: 'Προφίλ LinkedIn',
      codeCanyon: 'Προφίλ CodeCanyon',
      playFree: 'Google Play — δωρεάν',
      playAds: 'Google Play — με διαφημίσεις',
    },
  },
};

export function readInitialLang(): Lang {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'el' || saved === 'en') return saved;
  } catch {
    /* private browsing */
  }
  const language = window.navigator.language?.toLowerCase() ?? '';
  return language.startsWith('el') ? 'el' : 'en';
}

export function useLang(): { lang: Lang; setLang: (lang: Lang) => void; t: Copy } {
  const [lang, setLang] = useState<Lang>(readInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = copy[lang].pageTitle;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      /* private browsing */
    }
  }, [lang]);

  return { lang, setLang, t: copy[lang] };
}

export function categoryLabel(t: Copy, category: string): string {
  return t.categories[category] ?? category;
}
