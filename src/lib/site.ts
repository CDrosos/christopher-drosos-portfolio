/** Public origin of the Cloudflare Workers deployment. */
export const SITE_ORIGIN = 'https://christopher-drosos-portfolio.exoskeletor.workers.dev';

/**
 * Inbox for the contact form. The form opens a pre-filled mailto draft,
 * so changing this constant updates every inquiry link.
 */
export const CONTACT_EMAIL = 'exoskeletor@gmail.com';

export const LANG_STORAGE_KEY = 'cd-lang';

export const PROFILE = {
  linkedin: 'https://www.linkedin.com/in/christopher-drosos-88561417',
  github: 'https://github.com/CDrosos',
  x: 'https://x.com/ChristDrosos',
  instagram: 'https://www.instagram.com/christpherdrosos/',
  googlePlay: 'https://play.google.com/store/apps/developer?id=Christopher+Drosos',
  googlePlayAds: 'https://play.google.com/store/apps/developer?id=Chr.+Drosos',
  codeCanyon: 'https://codecanyon.net/user/c_drosos/portfolio',
} as const;
