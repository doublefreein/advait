import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { site } from '../lib/site';

export async function GET(context: { site: string | undefined }) {
  const updates = await getCollection('updates');
  const sorted = updates.sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime()
  );

  return rss({
    title: `${site.name} — Construction Journal`,
    description: site.description,
    site: context.site ?? 'https://doublefree.github.io/TheLionLoarOfAdwait',
    items: sorted.map((entry) => ({
      title: entry.data.title,
      pubDate: entry.data.date,
      description: entry.data.summary,
      link: `/updates/${entry.id}/`,
    })),
    customData: `<language>en-in</language>`,
  });
}
