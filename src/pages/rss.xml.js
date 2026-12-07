import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { profile } from '../data/profile';
export async function GET(context) {
  const notes = (await getCollection('notes', ({ data }) => !data.draft)).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  return rss({ title: `${profile.name} — Notes`, description: 'Notes on embodied AI, robotics, and machine learning.', site: context.site, items: notes.map((note) => ({ title: note.data.title, description: note.data.summary, pubDate: note.data.date, link: `notes/${note.id}/`, categories: note.data.tags })) });
}
