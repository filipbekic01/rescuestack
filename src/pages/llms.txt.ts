// /llms.txt: a plain-text summary of the site for AI assistants and crawlers,
// generated from the same content the page uses so the two never drift apart.
import type { APIRoute } from 'astro';
import { site, services, process, work, timeline, stack, faq } from '../site';

export const GET: APIRoute = () => {
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `${site.name} is the consulting practice of ${site.owner}, a software engineer based in ${site.location}. ${site.availability}`,
    '',
    '## Contact',
    '',
    `- Email (preferred): ${site.email}`,
    `- Website: ${site.url}`,
    `- LinkedIn: ${site.linkedin}`,
    `- GitHub: ${site.github}`,
    '',
    '## Services',
    '',
    ...services.map((s) => `- **${s.title}**: ${s.lead} ${s.body} Includes: ${s.points.join('; ')}.`),
    '',
    '## Process',
    '',
    ...process.map((p) => `${p.step}. **${p.title}**: ${p.body}`),
    '',
    '## Work',
    '',
    ...work.map((w) => `- **${w.name}** (${w.role}, ${w.period})${w.href ? ` ${w.href}` : ''}: ${w.body}`),
    '',
    '## Experience',
    '',
    ...timeline.map((t) => `- ${t.period}: ${t.role}, ${t.company}`),
    '',
    '## Technologies',
    '',
    stack.join(', '),
    '',
    '## FAQ',
    '',
    ...faq.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
