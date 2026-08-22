import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { site } from '../lib/site';

export async function GET(context: { site: URL | undefined }) {
  const updates = await getCollection('updates');
  const sorted = updates.sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime()
  );
  const base = import.meta.env.BASE_URL;
  // The feed's own self-link should be the project's page, not just the
  // bare domain root that `context.site` alone resolves to.
  const feedLink = context.site
    ? new URL(base, context.site).toString()
    : 'https://doublefree.in/advait/';

  return rss({
    title: `${site.name} — Construction Journal`,
    description: site.description,
    site: feedLink,
    items: sorted.map((entry) => ({
      title: entry.data.title,
      pubDate: entry.data.date,
      description: entry.data.summary,
      link: `${base}updates/${entry.id}/`,
    })),
    customData: `<language>en-in</language>`,
  });
}
