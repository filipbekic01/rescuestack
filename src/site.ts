/** Public contact address. Every mailto and visible email reads this constant. */
export const contactEmail = 'filip1994sm@gmail.com';

export const githubUrl = 'https://github.com/filipbekic01';
export const githubHandle = 'filipbekic01';
export const linkedinUrl = 'https://www.linkedin.com/in/filipbekic01';

export const personName = 'Filip Bekić';
export const brandName = 'RescueStack';

/**
 * Not registered yet. The live build stays on the GitHub Pages project URL.
 * When this domain serves the site, set SITE_URL to it and BASE_PATH to /.
 * See the README.
 */
export const plannedSiteUrl = 'https://rescuestackhq.com';

/** The one public recommendation. Quoted as written, on both languages. */
export const recommendation = {
  author: 'Marko Bozovic',
  text: 'Filip is an excellent software engineer with broad knowledge of both front-end and back-end technologies. His expertise in writing clean, robust and maintainable code helped the team to deliver complex but stable services and web applications. Apart from the technical knowledge, Filip is a great team player with outstanding communicational and presentational skills.',
};

export function mailto(subject?: string): string {
  if (!subject) return `mailto:${contactEmail}`;
  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}`;
}
