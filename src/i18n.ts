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
  heroBody: string;
  heroNote: string;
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
  androidCount: (count: number) => string;
  codeTitle: string;
  codeCount: (count: number) => string;
  contactTitle: string;
  contactIntro: (email: string) => string;
  name: string;
  email: string;
  service: string;
  message: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  messagePlaceholder: string;
  servicePlaceholder: string;
  submit: string;
  serviceOptions: Array<{ value: string; label: string }>;
  inquiryOpened: (email: string) => string;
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
    eyebrow: 'Websites & E-shops',
    heroBody:
      'I build business websites and e-shops for clients who want to be found and to sell. WordPress, WooCommerce, technical SEO, speed, and maintenance — from Athens, Greece.',
    heroNote:
      'Android apps and code examples stay further down, as a record of the engineering behind the websites.',
    cta: 'Request a Quote',
    stats: { websites: 'Websites', apps: 'Android apps', code: 'Code examples' },
    servicesTitle: 'Services',
    servicesIntro:
      'Most requests now are for a website: clear pages, an online shop when there is something to sell, measurement, and someone to keep it healthy.',
    services: [
      {
        title: 'Business Websites',
        body: 'WordPress and custom responsive builds, shaped around how the business actually works.',
      },
      {
        title: 'E-shops',
        body: 'WooCommerce shops with payments, shipping, and a checkout aimed at conversions.',
      },
      {
        title: 'Technical SEO & Analytics',
        body: 'Google Analytics 4, Search Console, and Consent Mode, with measurement that respects GDPR.',
      },
      {
        title: 'Speed, Security & Maintenance',
        body: 'Core Web Vitals, caching, backups, and updates so the site stays fast and safe.',
      },
    ],
    websitesTitle: 'Websites',
    filterLabel: 'Filter websites by category',
    emptyWebsites: 'No websites in this category.',
    websiteCount: (count) => (count === 1 ? '1 website' : `${count} websites`),
    websiteFiltered: (count, category) => `${count} in ${category}`,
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
    androidTitle: 'Android Applications',
    androidCount: (count) => (count === 1 ? '1 published project' : `${count} published projects`),
    codeTitle: 'Code Examples',
    codeCount: (count) => (count === 1 ? '1 public repository' : `${count} public repositories`),
    contactTitle: 'Contact',
    contactIntro: (email) =>
      `Tell me about the project. The form opens an email draft to ${email}. Nothing is stored on the server.`,
    name: 'Name',
    email: 'Email',
    service: 'Service',
    message: 'Message',
    namePlaceholder: 'Your name',
    emailPlaceholder: 'you@company.com',
    messagePlaceholder: 'A few lines about the business and what the site should do.',
    servicePlaceholder: 'Select a service',
    submit: 'Send inquiry',
    serviceOptions: [
      { value: 'Website', label: 'Website' },
      { value: 'E-shop', label: 'E-shop' },
      { value: 'SEO & Speed', label: 'SEO & Speed' },
      { value: 'Maintenance', label: 'Maintenance' },
    ],
    inquiryOpened: (email) =>
      `Your email app should open with the message ready to send. If it does not, write directly to ${email}.`,
    inquiryInvalid: 'Please add your name, a valid email, the service you need, and a short message.',
    direct: 'Or write directly',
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
    eyebrow: 'Ιστοσελίδες & E-shops',
    heroBody:
      'Φτιάχνω εταιρικές ιστοσελίδες και ηλεκτρονικά καταστήματα για πελάτες που θέλουν να φαίνονται και να πουλάνε. WordPress, WooCommerce, τεχνικό SEO, ταχύτητα και συντήρηση — από την Αθήνα.',
    heroNote:
      'Οι εφαρμογές Android και τα παραδείγματα κώδικα μένουν πιο κάτω, ως απόδειξη της τεχνικής δουλειάς πίσω από τις ιστοσελίδες.',
    cta: 'Ζητήστε Προσφορά',
    stats: { websites: 'Ιστοσελίδες', apps: 'Εφαρμογές Android', code: 'Παραδείγματα κώδικα' },
    servicesTitle: 'Υπηρεσίες',
    servicesIntro:
      'Τα περισσότερα αιτήματα σήμερα είναι για ιστοσελίδα: καθαρές σελίδες, ηλεκτρονικό κατάστημα όταν υπάρχει κάτι να πουληθεί, μέτρηση, και κάποιον να τη συντηρεί.',
    services: [
      {
        title: 'Εταιρικές Ιστοσελίδες',
        body: 'WordPress και custom responsive υλοποιήσεις, προσαρμοσμένες στο πώς δουλεύει πραγματικά η επιχείρηση.',
      },
      {
        title: 'Ηλεκτρονικά Καταστήματα',
        body: 'Καταστήματα WooCommerce με πληρωμές, αποστολές και checkout ρυθμισμένο για μετατροπές.',
      },
      {
        title: 'SEO & Analytics',
        body: 'Google Analytics 4, Search Console και Consent Mode, με μέτρηση που σέβεται το GDPR.',
      },
      {
        title: 'Ταχύτητα, Ασφάλεια & Υποστήριξη',
        body: 'Core Web Vitals, caching, αντίγραφα ασφαλείας και ενημερώσεις, ώστε η ιστοσελίδα να μένει γρήγορη και ασφαλής.',
      },
    ],
    websitesTitle: 'Ιστοσελίδες',
    filterLabel: 'Φιλτράρισμα ιστοσελίδων ανά κατηγορία',
    emptyWebsites: 'Δεν υπάρχουν ιστοσελίδες σε αυτή την κατηγορία.',
    websiteCount: (count) => (count === 1 ? '1 ιστοσελίδα' : `${count} ιστοσελίδες`),
    websiteFiltered: (count, category) => `${count} · ${category}`,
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
    androidCount: (count) => (count === 1 ? '1 δημοσιευμένο έργο' : `${count} δημοσιευμένα έργα`),
    codeTitle: 'Παραδείγματα κώδικα',
    codeCount: (count) => (count === 1 ? '1 δημόσιο αποθετήριο' : `${count} δημόσια αποθετήρια`),
    contactTitle: 'Επικοινωνία',
    contactIntro: (email) =>
      `Πείτε μου για το έργο. Η φόρμα ανοίγει προσχέδιο email στο ${email}. Δεν αποθηκεύεται τίποτα στον server.`,
    name: 'Όνομα',
    email: 'Email',
    service: 'Υπηρεσία',
    message: 'Μήνυμα',
    namePlaceholder: 'Το όνομά σας',
    emailPlaceholder: 'you@company.com',
    messagePlaceholder: 'Λίγες γραμμές για την επιχείρηση και τι πρέπει να κάνει η ιστοσελίδα.',
    servicePlaceholder: 'Επιλέξτε υπηρεσία',
    submit: 'Αποστολή μηνύματος',
    serviceOptions: [
      { value: 'Website', label: 'Ιστοσελίδα' },
      { value: 'E-shop', label: 'Ηλεκτρονικό κατάστημα' },
      { value: 'SEO & Speed', label: 'SEO & Ταχύτητα' },
      { value: 'Maintenance', label: 'Συντήρηση' },
    ],
    inquiryOpened: (email) =>
      `Η εφαρμογή email θα ανοίξει με το μήνυμα έτοιμο για αποστολή. Αν δεν ανοίξει, γράψτε απευθείας στο ${email}.`,
    inquiryInvalid: 'Συμπληρώστε όνομα, έγκυρο email, την υπηρεσία που χρειάζεστε και ένα σύντομο μήνυμα.',
    direct: 'Ή γράψτε απευθείας',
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
