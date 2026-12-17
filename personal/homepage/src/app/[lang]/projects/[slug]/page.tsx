import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/site-content';
import { ProjectDetail } from '@/components/project-pages';
import { PageStructuredData } from '@/components/page-structured-data';
import { isProjectSlug, pageMetadata, projectName, projectSlugs, projectSummary } from '@/lib/project-content';
import { featuredSlugs, isFeaturedSlug } from '@/lib/open-source';
import { FeaturedDetail, featuredName, featuredSummary } from '@/components/open-source-pages';

export const dynamicParams = false;
export function generateStaticParams() { return [...featuredSlugs, ...projectSlugs].map(slug => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params; if (!isLocale(lang) || lang === 'zh') return {};
  if (isFeaturedSlug(slug)) return pageMetadata(lang, `projects/${slug}`, featuredName(lang, slug), featuredSummary(lang, slug));
  if (!isProjectSlug(slug)) return {};
  return pageMetadata(lang, `projects/${slug}`, projectName(lang, slug), projectSummary(lang, slug));
}
export default async function Page({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params; if (!isLocale(lang) || lang === 'zh') notFound();
  if (isFeaturedSlug(slug)) return <><PageStructuredData locale={lang} path={`projects/${slug}`} title={featuredName(lang, slug)} description={featuredSummary(lang, slug)} /><FeaturedDetail locale={lang} slug={slug} /></>;
  if (!isProjectSlug(slug)) notFound();
  return <><PageStructuredData locale={lang} path={`projects/${slug}`} title={projectName(lang, slug)} description={projectSummary(lang, slug)} /><ProjectDetail locale={lang} slug={slug} /></>;
}
