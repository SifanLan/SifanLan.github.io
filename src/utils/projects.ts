import { getCollection } from 'astro:content';

const sameYearOrder = new Map([
  ['vemac', 0],
  ['multi-shape-puzzle-insertion', 1]
]);

export async function getProjectsInDisplayOrder() {
  const projects = await getCollection('projects');
  return projects.sort((a, b) =>
    Number(a.data.placeholder) - Number(b.data.placeholder) ||
    (b.data.year ?? 0) - (a.data.year ?? 0) ||
    (sameYearOrder.get(a.id) ?? sameYearOrder.size) -
      (sameYearOrder.get(b.id) ?? sameYearOrder.size)
  );
}
