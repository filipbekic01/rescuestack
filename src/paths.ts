export function siteOrigin(): string {
  return (import.meta.env.SITE || 'https://filipbekic01.github.io').replace(/\/$/, '');
}

/** Root-relative home, including the configured base path. */
export function homePath(): string {
  return import.meta.env.BASE_URL;
}

export function assetPath(file: string): string {
  return `${import.meta.env.BASE_URL}${file.replace(/^\//, '')}`;
}

export function absoluteUrl(rootRelativePath: string): string {
  const path = rootRelativePath.startsWith('/') ? rootRelativePath : `/${rootRelativePath}`;
  return `${siteOrigin()}${path}`;
}
