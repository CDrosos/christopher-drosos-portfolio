import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import {
  Smartphone,
  Globe,
  Code2,
  ExternalLink,
  Linkedin,
  Gamepad2,
  Layers,
  Building2,
  ShoppingCart,
  LineChart,
  ShieldCheck,
  Mail,
  Github,
  Instagram,
  type LucideIcon,
} from 'lucide-react';
import { fallbackWebsites } from './data/fallback-websites';
import { categoryLabel, useLang, type Copy } from './i18n';
import { fetchPortfolioSites } from './lib/portfolio-sites';
import { pingBackendFromPortfolio } from './lib/keepalive';
import { CONTACT_EMAIL, PROFILE } from './lib/site';
import type { Website } from './types/website';

const apps = [
  {
    title: 'KinoStats',
    desc: 'Statistics for a Keno like game.',
    tech: 'C#, xamarin.android, in-app-purchase, ads, xamarin.essentials, androidx, android-fragments',
    link: 'https://play.google.com/store/apps/details?id=com.cdrosos.kinostats',
  },
  {
    title: 'SUF - Simple Feedback',
    desc: 'Simple customer feedback collection app.',
    tech: 'C#, xamarin.android, sqlite, bar-chart',
    link: 'https://play.google.com/store/apps/details?id=com.cdrosos.simplecustomerfeedback',
  },
  {
    title: 'MyProgress',
    desc: 'Progress Tracking App',
    tech: 'C#, xamarin.android, sqlite, bar-chart, Parse Server, ListView',
    link: 'https://codecanyon.net/item/myprogress-progress-tracking-app-visual-studio-project-for-xamarinandroid-with-parse-server/21060522',
  },
  {
    title: 'Total Share',
    desc: 'Business presentation with feedback form',
    tech: 'C#, xamarin.android, sqlite, bar-chart, Parse Server, ListView',
    link: 'https://codecanyon.net/item/total-share-business-presentation-feedback-form/22025641',
  },
];

const codeExamples = [
  {
    title: 'dotNet_Assignments (GitLab)',
    desc: 'C# Example from 3 month training session in Agile Actors.',
    tech: 'C#, T-SQL, WebAPI, ASP.NET, Testing, Asynchronous programming',
    link: 'https://gitlab.com/CDrosos/dotNet_Assignments',
  },
  {
    title: 'TradingSignals (GitHub)',
    desc: 'Expert Advisor example for use in MetaTrader 4. Including auto-trading bots.',
    tech: 'MQL4, MetaTrader',
    link: 'https://github.com/CDrosos/TradingSignals',
  },
];

const serviceIcons: LucideIcon[] = [Building2, ShoppingCart, LineChart, ShieldCheck];

type Tone = 'cyan' | 'fuchsia' | 'emerald';

const toneClass: Record<Tone, { card: string; title: string; icon: string; iconWrap: string }> = {
  cyan: {
    card: 'hover:border-cyan-800/80 hover:shadow-[0_20px_50px_-28px_rgba(34,211,238,0.7)]',
    title: 'group-hover:text-cyan-300 group-focus-visible:text-cyan-300',
    icon: 'text-slate-500 group-hover:text-cyan-300 group-focus-visible:text-cyan-300',
    iconWrap: 'bg-cyan-950/40 text-cyan-300 ring-cyan-800/40',
  },
  fuchsia: {
    card: 'hover:border-fuchsia-800/80 hover:shadow-[0_20px_50px_-28px_rgba(217,70,239,0.65)]',
    title: 'group-hover:text-fuchsia-300 group-focus-visible:text-fuchsia-300',
    icon: 'text-slate-500 group-hover:text-fuchsia-300 group-focus-visible:text-fuchsia-300',
    iconWrap: 'bg-fuchsia-950/40 text-fuchsia-300 ring-fuchsia-800/40',
  },
  emerald: {
    card: 'hover:border-emerald-800/80 hover:shadow-[0_20px_50px_-28px_rgba(52,211,153,0.6)]',
    title: 'group-hover:text-emerald-300 group-focus-visible:text-emerald-300',
    icon: 'text-slate-500 group-hover:text-emerald-300 group-focus-visible:text-emerald-300',
    iconWrap: 'bg-emerald-950/40 text-emerald-300 ring-emerald-800/40',
  },
};

function techItems(tech: string): string[] {
  return tech.split(',').map((item) => item.trim()).filter(Boolean);
}

function displayHost(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}

function accentHue(seed: string): number {
  let hash = 0;
  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash * 33 + seed.charCodeAt(index)) >>> 0;
  }
  return hash % 360;
}

function TechChips({ items, className }: { items: string[]; className: string }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item, index) => (
        <li key={`${item}-${index}`} className={`rounded-md px-2 py-1 font-mono text-[11px] leading-none ${className}`}>
          {item}
        </li>
      ))}
    </ul>
  );
}

function ProfileLink({ href, label, icon: Icon, compact = false }: { href: string; label: string; icon: LucideIcon; compact?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-slate-700/90 bg-slate-900/80 text-slate-100 transition duration-300 hover:border-cyan-700 hover:bg-cyan-950/50 hover:text-cyan-200 ${compact ? 'px-4 py-2 text-sm' : 'w-full px-5 py-2.5 sm:w-auto'}`}
    >
      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

function SectionHeading({ id, icon: Icon, tone, title, children, className = 'mb-8 sm:mb-10' }: { id: string; icon: LucideIcon; tone: Tone; title: string; children?: ReactNode; className?: string }) {
  return (
    <div className={`flex items-start gap-4 ${className}`}>
      <div className={`rounded-xl p-3 ring-1 ${toneClass[tone].iconWrap}`}>
        <Icon className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <h2 id={id} className="text-2xl font-bold tracking-tight text-white sm:text-3xl">{title}</h2>
        {children}
      </div>
    </div>
  );
}

function DomainPreview({ host, badge }: { host: string; badge?: string }) {
  const hue = accentHue(host);
  const letter = host.replace(/^www\./i, '').charAt(0).toUpperCase() || '·';
  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center"
      style={{
        background: `linear-gradient(145deg, hsl(${hue} 42% 16%) 0%, #020617 58%, hsl(${(hue + 48) % 360} 38% 12%) 100%)`,
      }}
    >
      <div className="bg-grid absolute inset-0 opacity-60" />
      <div className="relative mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-slate-950/50 text-2xl font-bold text-white">
        {letter}
      </div>
      <p className="relative max-w-[85%] truncate px-4 text-center font-mono text-xs text-slate-200">{host}</p>
      {badge && (
        <span className="relative mt-3 rounded-full border border-white/15 bg-slate-950/75 px-2.5 py-1 text-[10px] font-bold tracking-[0.18em] text-slate-100">
          {badge}
        </span>
      )}
    </div>
  );
}

function CoverImage({ src, alt }: { src?: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) return null;

  return (
    <img
      src={src}
      alt={alt}
      className="absolute inset-0 h-full w-full object-cover object-top motion-safe:transition motion-safe:duration-700 motion-safe:group-hover:scale-[1.03]"
      onError={() => setFailed(true)}
      loading="lazy"
      decoding="async"
    />
  );
}

const cardClass = (tone: Tone) =>
  `group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-900/60 shadow-card backdrop-blur-sm motion-safe:transition motion-safe:duration-300 motion-safe:hover:-translate-y-1 motion-safe:focus-visible:-translate-y-1 ${toneClass[tone].card}`;

const ScreenshotCard = ({ web, t }: { web: Website; t: Copy }) => {
  const host = displayHost(web.url);
  const badge = web.isDead ? `${t.archive} · ${t.offline}` : undefined;

  return (
    <a
      href={web.url}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={web.isDead ? `${web.name}, ${t.archive}` : web.name}
      className={cardClass('fuchsia')}
    >
      <div className="relative h-44 w-full overflow-hidden border-b border-slate-800/70 bg-slate-950 sm:h-48">
        <DomainPreview host={host} badge={badge} />
        <CoverImage src={web.thumb} alt={t.previewAlt(web.name)} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <span className={`min-w-0 truncate text-lg font-semibold text-white motion-safe:transition-colors ${toneClass.fuchsia.title}`}>{web.name}</span>
          <ExternalLink className={`mt-1 h-4 w-4 shrink-0 ${toneClass.fuchsia.icon}`} aria-hidden="true" />
        </div>
        {host.toLowerCase() !== web.name.toLowerCase() && (
          <p className="mt-2 truncate font-mono text-xs text-slate-400">{host}</p>
        )}
        <div className="mt-auto border-t border-slate-800/80 pt-4">
          <TechChips items={web.type.map((item) => categoryLabel(t, item))} className="border border-fuchsia-900/60 bg-fuchsia-950/40 text-fuchsia-200" />
        </div>
      </div>
    </a>
  );
};

const AppCard = ({ app, t }: { app: { title: string; desc: string; tech: string; link: string }; t: Copy }) => (
  <a href={app.link} target="_blank" rel="noreferrer noopener" className={cardClass('cyan')}>
    <div className="relative h-44 w-full overflow-hidden border-b border-slate-800/70 bg-slate-950 sm:h-48">
      <DomainPreview host={app.title} />
      <CoverImage src="/android.png" alt="" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />
    </div>
    <div className="flex flex-1 flex-col p-5 sm:p-6">
      <div className="mb-3 flex items-start justify-between gap-3">
        <h3 className={`text-xl font-semibold text-white motion-safe:transition-colors ${toneClass.cyan.title}`}>{app.title}</h3>
        <ExternalLink className={`mt-1 h-4 w-4 shrink-0 ${toneClass.cyan.icon}`} aria-hidden="true" />
      </div>
      <p className="mb-6 text-slate-300">{app.desc}</p>
      <div className="mt-auto border-t border-slate-800/80 pt-4">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">{t.technologies}</p>
        <TechChips items={techItems(app.tech)} className="border border-slate-700/80 bg-slate-800/80 text-slate-200" />
      </div>
    </div>
  </a>
);

const CodeCard = ({ code, t }: { code: { title: string; desc: string; tech: string; link: string }; t: Copy }) => (
  <a href={code.link} target="_blank" rel="noreferrer noopener" className={cardClass('emerald')}>
    <div className="relative h-44 w-full overflow-hidden border-b border-slate-800/70 bg-slate-950 sm:h-48">
      <DomainPreview host={code.title} />
      <CoverImage src="/code.png" alt="" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />
    </div>
    <div className="flex flex-1 flex-col p-5 sm:p-6">
      <div className="mb-3 flex items-start justify-between gap-3">
        <h3 className={`text-xl font-semibold text-white motion-safe:transition-colors ${toneClass.emerald.title}`}>{code.title}</h3>
        <ExternalLink className={`mt-1 h-4 w-4 shrink-0 ${toneClass.emerald.icon}`} aria-hidden="true" />
      </div>
      <p className="mb-6 text-slate-300">{code.desc}</p>
      <div className="mt-auto border-t border-slate-800/80 pt-4">
        <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">{t.technologies}</p>
        <TechChips items={techItems(code.tech)} className="border border-emerald-900/50 bg-emerald-950/40 text-emerald-200" />
      </div>
    </div>
  </a>
);

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M14.23 10.16 21.73 2h-1.78l-6.51 7.08L8.16 2H2.2l7.86 10.72L2.2 22h1.78l6.87-7.48L15.84 22h5.96l-7.57-11.84Zm-2.43 2.64-.8-1.07-6.32-8.5h2.73l5.11 6.86.8 1.07 6.64 8.92h-2.73l-5.43-7.28Z" />
    </svg>
  );
}

function ContactSection({ t }: { t: Copy }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'invalid' | 'opened'>('idle');

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    const option = t.serviceOptions.find((item) => item.value === service);

    if (!trimmedName || !emailOk || !option || trimmedMessage.length < 4) {
      setStatus('invalid');
      return;
    }

    const subject = `Website inquiry — ${option.value} — ${trimmedName}`;
    const body = [
      `Name / Όνομα: ${trimmedName}`,
      `Email: ${trimmedEmail}`,
      `Service / Υπηρεσία: ${option.value} / ${option.label}`,
      '',
      trimmedMessage,
    ].join('\n');

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus('opened');
  };

  const fieldClass = 'mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-slate-100 placeholder:text-slate-500';

  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-36">
      <SectionHeading id="contact-heading" icon={Mail} tone="cyan" title={t.contactTitle}>
        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-400">{t.contactIntro}</p>
      </SectionHeading>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.8fr)]">
        <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-medium text-slate-200">
              {t.name}
              <input
                id="contact-name"
                name="name"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder={t.namePlaceholder}
                className={fieldClass}
                required
              />
            </label>
            <label className="block text-sm font-medium text-slate-200">
              {t.email}
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder={t.emailPlaceholder}
                className={fieldClass}
                required
              />
            </label>
          </div>
          <label className="mt-4 block text-sm font-medium text-slate-200">
            {t.service}
            <select
              id="contact-service"
              name="service"
              value={service}
              onChange={(event) => setService(event.target.value)}
              className={fieldClass}
              required
            >
              <option value="">{t.servicePlaceholder}</option>
              {t.serviceOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <label className="mt-4 block text-sm font-medium text-slate-200">
            {t.message}
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder={t.messagePlaceholder}
              className={`${fieldClass} resize-y`}
              required
            />
          </label>
          <button
            type="submit"
            className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-cyan-300 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-cyan-200 sm:w-auto"
          >
            {t.submit}
          </button>
          {status === 'invalid' && (
            <p role="alert" className="mt-4 text-sm text-rose-300">{t.inquiryInvalid}</p>
          )}
          {status === 'opened' && (
            <p role="status" className="mt-4 text-sm leading-relaxed text-emerald-300">{t.inquiryOpened}</p>
          )}
        </form>
        <aside className="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-900/40 p-5 sm:p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">{t.direct}</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="mt-2 inline-flex items-center gap-2 break-all text-cyan-200 hover:text-cyan-100">
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              {CONTACT_EMAIL}
            </a>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">{t.profiles}</p>
            <ul className="mt-3 flex flex-col gap-2">
              <li>
                <a href={PROFILE.linkedin} target="_blank" rel="noreferrer noopener" className="inline-flex min-h-11 items-center gap-2 text-slate-100 hover:text-cyan-200">
                  <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
                </a>
              </li>
              <li>
                <a href={PROFILE.github} target="_blank" rel="noreferrer noopener" className="inline-flex min-h-11 items-center gap-2 text-slate-100 hover:text-cyan-200">
                  <Github className="h-4 w-4" aria-hidden="true" /> GitHub
                </a>
              </li>
              <li>
                <a href={PROFILE.x} target="_blank" rel="noreferrer noopener" className="inline-flex min-h-11 items-center gap-2 text-slate-100 hover:text-cyan-200">
                  <XIcon className="h-4 w-4" /> X
                </a>
              </li>
              <li>
                <a href={PROFILE.instagram} target="_blank" rel="noreferrer noopener" className="inline-flex min-h-11 items-center gap-2 text-slate-100 hover:text-cyan-200">
                  <Instagram className="h-4 w-4" aria-hidden="true" /> Instagram
                </a>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}

function App() {
  const { lang, setLang, t } = useLang();
  const [websites, setWebsites] = useState<Website[]>(fallbackWebsites);
  const [websiteFilter, setWebsiteFilter] = useState('All');

  useEffect(() => {
    void (async () => {
      await pingBackendFromPortfolio();
      const { sites } = await fetchPortfolioSites();
      setWebsites(sites);
    })();
  }, []);

  useEffect(() => {
    if (websiteFilter === 'All') return;
    const stillExists = websites.some((site) => site.type.includes(websiteFilter));
    if (!stillExists) setWebsiteFilter('All');
  }, [websites, websiteFilter]);

  const categories = Array.from(new Set(websites.flatMap((site) => site.type))).sort((a, b) => a.localeCompare(b));
  const filteredWebsites = websiteFilter === 'All'
    ? websites
    : websites.filter((site) => site.type.includes(websiteFilter));
  const activeCategory = categoryLabel(t, websiteFilter);
  const websiteSummary = websiteFilter === 'All'
    ? t.websiteCount(filteredWebsites.length)
    : t.websiteFiltered(filteredWebsites.length, activeCategory);

  const profileLinks: Array<{ href: string; label: string; icon: LucideIcon }> = [
    { href: PROFILE.linkedin, label: t.profileLinks.linkedin, icon: Linkedin },
    { href: PROFILE.codeCanyon, label: t.profileLinks.codeCanyon, icon: Code2 },
    { href: PROFILE.googlePlay, label: t.profileLinks.playFree, icon: Gamepad2 },
    { href: PROFILE.googlePlayAds, label: t.profileLinks.playAds, icon: Layers },
  ];

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-slate-950 font-sans text-slate-200">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-cyan-300 focus:px-4 focus:py-2 focus:text-slate-950"
      >
        {t.skip}
      </a>

      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2.5 sm:px-6 md:h-16 md:flex-nowrap md:gap-4 md:py-0">
          <a href="#top" className="flex shrink-0 items-center gap-3">
            <span className="inline-flex h-9 min-w-9 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 px-1.5 text-sm font-bold tracking-tight">
              <span className="text-cyan-300">C</span>
              <span className="text-fuchsia-300">D</span>
            </span>
            <span className="whitespace-nowrap font-semibold text-white">Christopher Drosos</span>
          </a>
          <nav aria-label={t.navLabel} className="order-last flex w-full flex-wrap items-center gap-1 md:order-none md:w-auto md:flex-1 md:flex-nowrap md:justify-end md:gap-0.5">
            {t.nav.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white md:px-2.5 lg:px-3"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div role="group" aria-label={t.languageLabel} className="ml-auto inline-flex shrink-0 items-center rounded-full border border-slate-700 bg-slate-900 p-0.5 text-xs font-semibold tracking-wide md:ml-0">
            <button
              type="button"
              aria-pressed={lang === 'el'}
              onClick={() => setLang('el')}
              className={`min-h-9 rounded-full px-3 ${lang === 'el' ? 'bg-cyan-300 text-slate-950' : 'text-slate-300 hover:text-white'}`}
            >
              GR
            </button>
            <span className="px-0.5 text-slate-600" aria-hidden="true">|</span>
            <button
              type="button"
              aria-pressed={lang === 'en'}
              onClick={() => setLang('en')}
              className={`min-h-9 rounded-full px-3 ${lang === 'en' ? 'bg-cyan-300 text-slate-950' : 'text-slate-300 hover:text-white'}`}
            >
              EN
            </button>
          </div>
        </div>
        <div className="h-px bg-gradient-to-r from-cyan-400/0 via-cyan-300/80 to-fuchsia-400/80" />
      </header>

      <section className="relative overflow-hidden border-b border-slate-800/70">
        <div className="absolute inset-0">
          <img src="/hero.png" alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
          <div className="bg-grid absolute inset-0 opacity-70" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(8,47,73,0.55),_rgba(2,6,23,0.88)_55%,_#020617)]" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-14 text-center sm:px-6 sm:pb-24 sm:pt-20">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200/90 sm:tracking-[0.22em]">{t.eyebrow}</p>
          <h1 className="mx-auto mb-6 max-w-4xl text-balance text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            {t.heroTitle}
          </h1>
          <p className="mx-auto mb-8 max-w-3xl text-lg font-light leading-relaxed text-slate-300 sm:text-2xl">
            {t.heroBody}
          </p>

          <div className="mb-8 flex justify-center">
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-cyan-300 px-7 py-3 text-base font-semibold text-slate-950 shadow-[0_10px_40px_-18px_rgba(34,211,238,0.9)] transition hover:bg-cyan-200"
            >
              {t.cta}
            </a>
          </div>

          <div className="flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            {profileLinks.map((link) => (
              <ProfileLink key={link.href} {...link} />
            ))}
          </div>

          <dl className="mx-auto mt-12 grid max-w-xl grid-cols-3 gap-3 sm:max-w-2xl sm:gap-4">
            {[
              { value: websites.length, label: t.stats.websites },
              { value: apps.length, label: t.stats.apps },
              { value: codeExamples.length, label: t.stats.code },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-slate-800/80 bg-slate-950/55 px-2 py-4 backdrop-blur-sm sm:px-4">
                <dd className="text-2xl font-bold text-white sm:text-3xl">{stat.value}</dd>
                <dt className="mt-1 text-[10px] font-medium uppercase leading-tight tracking-[0.12em] text-slate-400 sm:text-[11px]">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <main id="content" className="mx-auto max-w-7xl space-y-20 px-4 py-16 sm:space-y-28 sm:px-6 sm:py-24">
        <section id="services" aria-labelledby="services-heading" className="scroll-mt-36">
          <SectionHeading id="services-heading" icon={Globe} tone="fuchsia" title={t.servicesTitle}>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-400">{t.servicesIntro}</p>
          </SectionHeading>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {t.services.map((service, index) => {
              const Icon = serviceIcons[index] ?? Globe;
              return (
                <article key={service.title} className="rounded-2xl border border-slate-800/90 bg-slate-900/50 p-5 sm:p-6">
                  <div className={`mb-4 inline-flex rounded-xl p-3 ring-1 ${toneClass.fuchsia.iconWrap}`}>
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{service.title}</h3>
                  <p className="mt-2 text-slate-300">{service.body}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section id="websites" aria-labelledby="websites-heading" className="scroll-mt-36">
          <div className="mb-8 flex flex-col gap-6 lg:mb-10 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading id="websites-heading" icon={Globe} tone="fuchsia" title={t.websitesTitle} className="mb-0">
              <p className="mt-1 text-sm text-slate-400">{websiteSummary}</p>
            </SectionHeading>
            <div role="group" aria-label={t.filterLabel} className="flex flex-wrap gap-2 lg:max-w-xl lg:justify-end">
              {['All', ...categories].map((category) => {
                const selected = websiteFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setWebsiteFilter(category)}
                    className={`min-h-10 rounded-full border px-4 py-2 text-sm font-medium transition duration-300 ${selected ? 'border-fuchsia-500 bg-fuchsia-600 text-white shadow-[0_0_18px_rgba(192,38,211,0.35)]' : 'border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700 hover:bg-slate-800 hover:text-white'}`}
                  >
                    {categoryLabel(t, category)}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredWebsites.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
              {filteredWebsites.map((web) => (
                <ScreenshotCard key={web.url} web={web} t={t} />
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-slate-800 bg-slate-900/50 px-6 py-10 text-center text-slate-300">
              {t.emptyWebsites}
            </p>
          )}
        </section>

        <section id="android" aria-labelledby="android-heading" className="scroll-mt-36">
          <SectionHeading id="android-heading" icon={Smartphone} tone="cyan" title={t.androidTitle}>
            <p className="mt-1 text-sm text-slate-400">{t.androidIntro}</p>
          </SectionHeading>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {apps.map((app) => (
              <AppCard key={app.title} app={app} t={t} />
            ))}
          </div>
        </section>

        <section id="code" aria-labelledby="code-heading" className="scroll-mt-36">
          <SectionHeading id="code-heading" icon={Code2} tone="emerald" title={t.codeTitle}>
            <p className="mt-1 text-sm text-slate-400">{t.codeIntro}</p>
          </SectionHeading>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
            {codeExamples.map((code) => (
              <CodeCard key={code.title} code={code} t={t} />
            ))}
          </div>
        </section>

        <ContactSection t={t} />
      </main>

      <footer className="border-t border-slate-800/80 bg-slate-950">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-12 text-center sm:px-6">
          <div className="flex flex-wrap justify-center gap-2">
            {profileLinks.map((link) => (
              <ProfileLink key={link.href} {...link} compact />
            ))}
          </div>
          <p className="text-sm text-slate-400">{t.footer(new Date().getFullYear())}</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
