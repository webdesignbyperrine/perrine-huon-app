import { test, expect } from '@playwright/test';
import { getPortfolioCaseStudy } from '../lib/portfolio-case-study';
import type { Project } from '../types/database.types';

const project: Project = {
  id: 'cms-project', slug: 'nestor', title: 'Nestor modifié dans l’admin',
  client: 'Perrine', location: 'Agent IA', year: 2026,
  short_description: 'Nouvelle description courte', long_description: 'Nouveau contenu',
  featured_image: '/images/new-cover.webp', image_crop: null,
  published: true, created_at: '2026-11-30T09:00:00Z',
  portfolio_details: {
    stack: ['MCP'], results: ['Trois activités'], published_at: '2026-11-30T09:00:00Z',
    video: { src: '/videos/nestor.mp4', poster: '/images/poster.webp', title: 'Démonstration', duration: 'PT1M' },
  },
};

test('CMS edits also update the rich case study without dropping its video', () => {
  const result = getPortfolioCaseStudy(project, 'fr');
  expect(result).toMatchObject({
    id: project.id, title: project.title, short_description: project.short_description,
    long_description: project.long_description, featured_image: project.featured_image,
    video: project.portfolio_details!.video, stack: ['MCP'], results: ['Trois activités'],
  });
});

test('unpublished cases cannot restore former code-only content', () => {
  expect(getPortfolioCaseStudy({ ...project, published: false }, 'fr')).toBeUndefined();
});

test('ordinary CMS projects do not gain a former static case study', () => {
  expect(getPortfolioCaseStudy({ ...project, portfolio_details: null }, 'fr')).toBeUndefined();
});

test('rich case studies use the current translation and fall back to the CMS French content', () => {
  const translated = { ...project, title_en: 'Updated English title' };
  expect(getPortfolioCaseStudy(translated, 'en')?.title).toBe('Updated English title');
  expect(getPortfolioCaseStudy(translated, 'en')?.long_description).toBe(project.long_description);
});
