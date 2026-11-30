import type { StaticPortfolioProject } from './static-portfolio';
import type { Project } from '@/types/database.types';
import { getLocalizedField } from './i18n-helpers';
import type { Locale } from '@/i18n/config';

export type PortfolioCaseStudyDetails = Pick<StaticPortfolioProject,
  'stack' | 'results' | 'keywords' | 'video' | 'testimonial' | 'published_at'>;

/** Enrich the current CMS fields without restoring any former code-only content. */
export function getPortfolioCaseStudy(project: Project, locale: Locale): StaticPortfolioProject | undefined {
  const details = project.portfolio_details;
  if (!project.published || !details) return undefined;
  return {
    ...details,
    id: project.id,
    slug: project.slug,
    title: getLocalizedField(project, 'title', locale),
    client: project.client || '',
    location: project.location || '',
    year: project.year || 0,
    short_description: getLocalizedField(project, 'short_description', locale),
    long_description: getLocalizedField(project, 'long_description', locale),
    featured_image: project.featured_image || '',
    seo_title: getLocalizedField(project, 'seo_title', locale),
    seo_description: getLocalizedField(project, 'seo_description', locale),
    seo_city: project.seo_city || undefined,
    created_at: project.created_at,
  };
}
