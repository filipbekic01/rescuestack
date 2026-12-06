import type { Locale } from './i18n/types';

export function siteOrigin(): string {
  return (import.meta.env.SITE || 'https://filipbekic01.github.io').replace(/\/$/, '');
}

/** Root-relative path of a locale home, including the configured base. */
export function localeHome(locale: Locale): string {
  const base = import.meta.env.BASE_URL;
  return locale === 'en' ? `${base}en/` : base;
}

export function assetPath(file: string): string {
  return `${import.meta.env.BASE_URL}${file.replace(/^\//, '')}`;
}

export function absoluteUrl(rootRelativePath: string): string {
  const path = rootRelativePath.startsWith('/') ? rootRelativePath : `/${rootRelativePath}`;
  return `${siteOrigin()}${path}`;
}
