import Link from 'next/link'
import { SiteFooter } from '@/app/components/SiteFooter'
import { SiteHeader } from '@/app/components/SiteHeader'
import { prisma } from '@/lib/db'
import { formatDate } from '@/lib/utils'

interface Blog {
  id: string
  title: string
  subtitle?: string
  slug: string
  excerpt?: string
  featuredImage?: {
    url: string
    alt?: string
  }
  category?: {
    name: string
    slug: string
  }
  readingTime?: number
  publishedAt: string
  author?: {
    name?: string
  }
}

export const dynamic = 'force-dynamic'

async function getBlogs(): Promise<Blog[]> {
  try {
    const blogs = await prisma.blog.findMany({
      where: {
        status: 'PUBLISHED',
      },
      include: {
        author: true,
        category: true,
        featuredImage: true,
      },
      orderBy: { publishedAt: 'desc' },
    })
    return blogs.map((blog) => ({
      id: blog.id,
      title: blog.title,
      slug: blog.slug,
      subtitle: blog.subtitle || undefined,
      excerpt: blog.excerpt || undefined,
      publishedAt: blog.publishedAt?.toISOString() || '',
      category: blog.category || undefined,
      featuredImage: blog.featuredImage
        ? {
            url: blog.featuredImage.url,
            alt: blog.featuredImage.alt || undefined,
          }
        : undefined,
      readingTime: blog.readingTime || undefined,
      author: blog.author ? { name: blog.author.name || undefined } : undefined,
    }))
  } catch (error) {
    console.error('Error fetching blogs:', error)
    return []
  }
}

export default async function Home() {
  const blogs = await getBlogs()
  const featuredBlog = blogs[0]
  const latestBlogs = blogs.slice(1)

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader active="home" />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative w-full overflow-hidden border-b border-[var(--rule)] bg-[#09141a]">
          <img
            src="/vrin.jpg"
            alt="Vrindavan riverside temples at sunset"
            className="block h-[24rem] w-full object-cover opacity-85 sm:h-[30rem] md:h-[37rem]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(9,20,26,0.45) 0%, rgba(9,20,26,0.22) 38%, rgba(9,20,26,0.88) 100%)',
            }}
          />
          <div className="absolute inset-x-0 bottom-0 flex justify-center px-5 pb-8 sm:px-8 sm:pb-12">
            <div className="w-full max-w-3xl text-center">
              <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-[rgba(213,169,78,0.45)] bg-[rgba(14,28,36,0.65)] px-4 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[var(--gold-bright)] backdrop-blur-md">
                <span>Bhakti Yoga</span>
                <span aria-hidden="true">·</span>
                <span>Bhagavad Gita</span>
                <span aria-hidden="true">·</span>
                <span>Vrindavana Tales</span>
              </p>
              <h1 className="mb-3 text-3xl text-[#fff8e7] drop-shadow-[0_4px_24px_rgba(0,0,0,0.68)] sm:text-5xl md:text-6xl">
                Your Journey Back to Krishna Begins Here
              </h1>
              <p className="editorial-serif mx-auto mb-6 max-w-2xl text-lg leading-relaxed text-[#f2e8d0] sm:text-xl">
                Bhakti Yoga, Bhagavad Gita, and Vedic wisdom, illuminated simply for every seeker and family.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Link href="/reading-paths/krishna-dhenukasura" className="btn btn-primary">
                  Read Talavana Story <span aria-hidden="true">→</span>
                </Link>
                <Link href="/reading-paths" className="btn btn-secondary">
                  Explore Reading Paths
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Illustrated Story Spotlight */}
        <section className="py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="relative overflow-hidden rounded-[20px] border border-[rgba(213,169,78,0.48)] bg-[var(--bg-surface)] shadow-[var(--shadow-deep)]">
              <div className="grid items-stretch gap-0 lg:grid-cols-[1.1fr_0.9fr]">
                <Link
                  href="/reading-paths/krishna-dhenukasura"
                  className="group relative block w-full min-w-0 aspect-[16/9] overflow-hidden bg-[#0a141a] lg:aspect-auto lg:min-h-[380px]"
                >
                  <img
                    src="/stories/krishna-dhenukasura/cover.jpg"
                    alt="Young Krishna and Balarama standing in the golden twilight palm grove of Talavana"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105 lg:absolute lg:inset-0"
                  />
                  <span className="absolute top-4 left-4 z-10 rounded-full border border-[rgba(240,207,123,0.6)] bg-[rgba(14,28,36,0.85)] px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.1em] text-[var(--gold-bright)] backdrop-blur-sm">
                    New · Interactive Pictorial Story
                  </span>
                </Link>

                <div className="relative z-10 min-w-0 bg-[var(--bg-surface)] p-7 sm:p-10 lg:flex lg:flex-col lg:justify-center">
                  <p className="bb-kicker mb-2">Shrimad Bhagavatam · 10.15</p>
                  <h2 className="mb-3 text-2xl sm:text-3xl text-[#fff6e3]">
                    Krishna &amp; the Demon of the Palm Forest
                  </h2>
                  <p className="editorial-serif mb-5 text-lg leading-relaxed text-[var(--text-dim)]">
                    Step inside <em>Talavana</em> through seven hand-crafted Pahari-style paintings. Tap visual clue pins on every scene, hear the story read aloud, explore the characters, and finish with a family quiz.
                  </p>
                  <div className="mb-6 flex flex-wrap gap-2 text-xs text-[var(--gold-bright)]">
                    <span className="rounded-full border border-[rgba(213,169,78,0.3)] bg-[rgba(213,169,78,0.1)] px-3 py-1">7 Paintings</span>
                    <span className="rounded-full border border-[rgba(213,169,78,0.3)] bg-[rgba(213,169,78,0.1)] px-3 py-1">Picture Clues</span>
                    <span className="rounded-full border border-[rgba(213,169,78,0.3)] bg-[rgba(213,169,78,0.1)] px-3 py-1">Read Aloud &amp; Flute</span>
                    <span className="rounded-full border border-[rgba(213,169,78,0.3)] bg-[rgba(213,169,78,0.1)] px-3 py-1">Quiz</span>
                  </div>
                  <Link href="/reading-paths/krishna-dhenukasura" className="btn btn-vermilion">
                    Begin the Pictorial Tale <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Reading Paths Callout */}
        <section className="border-y border-[var(--rule)] bg-[rgba(20,40,51,0.55)]">
          <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-9 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <p className="bb-kicker mb-1">Guided Study</p>
              <h2 className="mb-2 text-2xl sm:text-3xl">Find your next step</h2>
              <p className="editorial-serif mb-0 max-w-[52ch] text-lg text-[var(--text-dim)]">
                Explore structured reading paths through Vedic philosophy, Gita for Children, and illustrated pastimes.
              </p>
            </div>
            <Link href="/reading-paths" className="btn btn-primary w-full shrink-0 sm:w-auto">
              Explore Reading Paths <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        {/* Featured Blog */}
        {featuredBlog && (
          <section id="featured" className="py-12 md:py-16">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <div className="mb-8 flex items-end justify-between gap-4">
                <div>
                  <p className="bb-kicker mb-1">Editor’s Pick</p>
                  <h2 className="m-0">Featured Reading</h2>
                </div>
              </div>
              <article className={`parchment-panel grid gap-8 p-6 sm:p-8 lg:items-center ${featuredBlog.featuredImage ? 'lg:grid-cols-2' : ''}`}>
                <div className="flex flex-col justify-between">
                  {featuredBlog.category && (
                    <span className="mb-3 w-fit rounded-full border border-[rgba(198,79,42,0.3)] bg-[rgba(198,79,42,0.1)] px-3 py-1 text-xs font-bold uppercase tracking-[0.1em] text-[var(--vermilion)]">
                      {featuredBlog.category.name}
                    </span>
                  )}
                  <Link href={`/blog/${featuredBlog.slug}`} className="no-underline">
                    <h3 className="mb-3 text-2xl sm:text-3xl text-[#1f140c] hover:text-[var(--vermilion)] transition-colors">
                      {featuredBlog.title}
                    </h3>
                    <p className="editorial-serif mb-5 text-xl leading-relaxed text-[#4b3a2b]">
                      {featuredBlog.subtitle || featuredBlog.excerpt}
                    </p>
                  </Link>
                  <div className="meta">
                    {featuredBlog.author?.name && <span>{featuredBlog.author.name}</span>}
                    {featuredBlog.author?.name && <span className="meta-divider" />}
                    <span>{formatDate(featuredBlog.publishedAt)}</span>
                    {featuredBlog.readingTime && (
                      <>
                        <span className="meta-divider" />
                        <span>{featuredBlog.readingTime} min read</span>
                      </>
                    )}
                  </div>
                </div>
                {featuredBlog.featuredImage && (
                  <Link href={`/blog/${featuredBlog.slug}`} className="block overflow-hidden rounded-[14px] border border-[rgba(200,155,60,0.5)]">
                    <img
                      src={featuredBlog.featuredImage.url}
                      alt={featuredBlog.featuredImage.alt || featuredBlog.title}
                      className="h-64 w-full object-cover transition-transform duration-500 hover:scale-105 md:h-88"
                    />
                  </Link>
                )}
              </article>
            </div>
          </section>
        )}

        {/* Latest Wisdom */}
        <section className="border-t border-[var(--rule)] py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-8">
              <p className="bb-kicker mb-1">Journal &amp; Essays</p>
              <h2 className="m-0">Latest Wisdom</h2>
            </div>

            {latestBlogs.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {latestBlogs.map((blog) => (
                  <article
                    key={blog.id}
                    className="group flex flex-col overflow-hidden rounded-[14px] border border-[var(--rule)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--gold-bright)]"
                  >
                    <Link href={`/blog/${blog.slug}`} className="block overflow-hidden bg-[#0b151a]">
                      {blog.featuredImage && (
                        <img
                          src={blog.featuredImage.url}
                          alt={blog.featuredImage.alt || blog.title}
                          className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                    </Link>
                    <div className="flex flex-1 flex-col p-5">
                      {blog.category && (
                        <span className="mb-2 w-fit text-[0.7rem] font-bold uppercase tracking-[0.12em] text-[var(--vermilion-soft)]">
                          {blog.category.name}
                        </span>
                      )}
                      <Link href={`/blog/${blog.slug}`} className="no-underline">
                        <h3 className="mb-2 text-xl leading-snug text-[#fff5df] transition-colors group-hover:text-[var(--gold-bright)]">
                          {blog.title}
                        </h3>
                        <p className="editorial-serif mb-4 text-[1.06rem] leading-relaxed text-[var(--text-dim)]">
                          {blog.excerpt}
                        </p>
                      </Link>
                      <div className="meta mt-auto pt-3 border-t border-[rgba(213,169,78,0.16)] text-xs">
                        <span>{formatDate(blog.publishedAt)}</span>
                        {blog.readingTime && (
                          <>
                            <span className="meta-divider" />
                            <span>{blog.readingTime} min read</span>
                          </>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-[14px] border border-[var(--rule)] bg-[var(--bg-surface)] p-10 text-center">
                <p className="editorial-serif mb-0 text-xl text-[var(--text-dim)]">
                  No additional published articles yet — explore our guided reading paths above.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
