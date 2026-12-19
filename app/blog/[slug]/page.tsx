import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SiteFooter } from '@/app/components/SiteFooter'
import { SiteHeader } from '@/app/components/SiteHeader'
import { prisma } from '@/lib/db'
import { formatDate } from '@/lib/utils'

const previousSpiritualitySlug = 'what-is-spirituality-a-simple-bhagavad-gita-guide-to-a-meaningful-life'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const blog = (await prisma.blog.findUnique({
    where: { slug },
    select: {
      title: true,
      excerpt: true,
      status: true,
      seoTitle: true,
      seoDescription: true,
      seoPrimaryKeyword: true,
      seoRelatedKeywords: true,
      canonicalUrl: true,
    },
  })) ?? (slug === 'what-is-spirituality'
    ? await prisma.blog.findUnique({
        where: { slug: previousSpiritualitySlug },
        select: {
          title: true,
          excerpt: true,
          status: true,
          seoTitle: true,
          seoDescription: true,
          seoPrimaryKeyword: true,
          seoRelatedKeywords: true,
          canonicalUrl: true,
        },
      })
    : null)

  if (!blog || blog.status !== 'PUBLISHED') {
    return { title: 'Article not found' }
  }

  const keywords = [
    blog.seoPrimaryKeyword,
    ...(blog.seoRelatedKeywords?.split(',').map((keyword) => keyword.trim()) || []),
  ].filter((keyword): keyword is string => Boolean(keyword))

  return {
    title: blog.seoTitle || blog.title,
    description: blog.seoDescription || blog.excerpt || undefined,
    ...(keywords.length > 0 && { keywords }),
    ...(blog.canonicalUrl && { alternates: { canonical: blog.canonicalUrl } }),
  }
}

export default async function PublicBlogPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const blog = (await prisma.blog.findUnique({
    where: { slug },
    include: { author: true, category: true, featuredImage: true },
  })) ?? (slug === 'what-is-spirituality'
    ? await prisma.blog.findUnique({
        where: { slug: previousSpiritualitySlug },
        include: { author: true, category: true, featuredImage: true },
      })
    : null)

  if (!blog || blog.status !== 'PUBLISHED') {
    notFound()
  }

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main className="flex-1 py-10 sm:py-14">
        <article className="mx-auto max-w-4xl px-5 sm:px-8">
          <Link href="/" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--gold-bright)] no-underline hover:underline">
            ← Back to all articles
          </Link>

          <div className="parchment-panel p-6 sm:p-11">
            <header className="mb-8">
              {blog.category && (
                <p className="mb-3 w-fit rounded-full border border-[rgba(198,79,42,0.3)] bg-[rgba(198,79,42,0.1)] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[var(--vermilion)]">
                  {blog.category.name}
                </p>
              )}
              <h1 className="mb-4 text-3xl text-[#1f140c] sm:text-4xl md:text-5xl">{blog.title}</h1>
              {blog.subtitle && (
                <p className="editorial-serif text-xl leading-relaxed text-[#4f3a24]">{blog.subtitle}</p>
              )}
              <div className="meta mt-5 text-[#5b4938]">
                {blog.author.name && <span>{blog.author.name}</span>}
                {blog.publishedAt && (
                  <>
                    <span className="meta-divider" />
                    <span>{formatDate(blog.publishedAt)}</span>
                  </>
                )}
                {blog.readingTime && (
                  <>
                    <span className="meta-divider" />
                    <span>{blog.readingTime} min read</span>
                  </>
                )}
              </div>
            </header>

            {blog.featuredImage && (
              <img
                src={blog.featuredImage.url}
                alt={blog.featuredImage.alt || blog.title}
                className="mb-8 max-h-[28rem] w-full rounded-[14px] border border-[rgba(200,155,60,0.5)] object-cover"
              />
            )}

            <div
              className="rich-content max-w-none border-t border-[rgba(160,125,65,0.32)] pt-7 text-[#221810]"
              dangerouslySetInnerHTML={{ __html: blog.content }}
            />
          </div>
        </article>
      </main>

      <SiteFooter />
    </div>
  )
}
