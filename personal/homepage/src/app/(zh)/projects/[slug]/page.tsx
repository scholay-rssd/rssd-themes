import { notFound } from 'next/navigation';
import { ProjectDetail } from '@/components/project-pages';
import { PageStructuredData } from '@/components/page-structured-data';
import { isProjectSlug, pageMetadata, projectName, projectSlugs, projectSummary } from '@/lib/project-content';
import { featuredSlugs, isFeaturedSlug } from '@/lib/open-source';
import { FeaturedDetail, featuredName, featuredSummary } from '@/components/open-source-pages';

export const dynamicParams = false;
export function generateStaticParams() { return [...featuredSlugs, ...projectSlugs].map(slug => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (isFeaturedSlug(slug)) return pageMetadata('zh', `projects/${slug}`, featuredName('zh', slug), featuredSummary('zh', slug));
  if (!isProjectSlug(slug)) return {};
  return pageMetadata('zh', `projects/${slug}`, projectName('zh', slug), projectSummary('zh', slug));
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (isFeaturedSlug(slug)) return <><PageStructuredData locale="zh" path={`projects/${slug}`} title={featuredName('zh', slug)} description={featuredSummary('zh', slug)} /><FeaturedDetail locale="zh" slug={slug} /></>;
  if (!isProjectSlug(slug)) notFound();
  return <><PageStructuredData locale="zh" path={`projects/${slug}`} title={projectName('zh', slug)} description={projectSummary('zh', slug)} /><ProjectDetail locale="zh" slug={slug} /></>;
}
