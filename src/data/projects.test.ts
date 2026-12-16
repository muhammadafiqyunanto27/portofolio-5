import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { getAdjacentProjects, getProjectBySlug, projects } from './projects';

describe('portfolio projects data', () => {
  it('contains exactly four distinct demo projects', () => {
    expect(projects).toHaveLength(4);
    const slugs = new Set(projects.map((p) => p.slug));
    expect(slugs.size).toBe(4);
  });

  it('uses only local WebP images that exist in public/images', () => {
    for (const project of projects) {
      expect(project.coverImage.startsWith('/images/')).toBe(true);
      expect(project.coverImage.endsWith('.webp')).toBe(true);
      const localPath = resolve(process.cwd(), 'public', project.coverImage.slice(1));
      expect(existsSync(localPath)).toBe(true);
    }
  });

  it('resolves projects by slug and wraps adjacent navigation', () => {
    const first = projects[0];
    expect(getProjectBySlug(first.slug)?.title).toBe(first.title);
    expect(getProjectBySlug('non-existent')).toBeUndefined();

    const { previous, next } = getAdjacentProjects(first.slug);
    expect(previous?.slug).toBe(projects[projects.length - 1].slug);
    expect(next?.slug).toBe(projects[1].slug);
  });
});
