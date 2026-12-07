import Link from 'next/link'
import { formatDate } from '@/lib/utils'
import { prisma } from '@/lib/db'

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
      featuredImage: blog.featuredImage ? {
        url: blog.featuredImage.url,
        alt: blog.featuredImage.alt || undefined,
      } : undefined,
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
    <div className="min-h-screen bg-[var(--leaf)]">
      <header className="mx-auto max-w-7xl px-5 py-6 border-b border-[var(--rule)] sm:px-8">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="site-brand text-4xl font-bold leading-none sm:text-5xl">
            bluish boy
          </Link>
          <Link href="/about" className="text-sm font-semibold underline sm:text-base">
            About us
          </Link>
        </div>
      </header>

      <main>
        <section className="relative w-full">
          <img
            src="/vrin.jpg"
            alt="Vrindavan riverside temples at sunset"
            className="block h-[22rem] w-full object-cover sm:h-[28rem] md:h-[38rem]"
          />
          <div className="absolute inset-x-0 bottom-0 flex justify-center px-5 pb-5 sm:px-8 sm:pb-8">
            <div className="w-full max-w-2xl bg-[var(--leaf)]/75 px-5 py-5 text-center sm:px-8">
              <h1 className="mb-2 max-w-none text-3xl text-[var(--ink)]/75 sm:text-4xl md:text-5xl">
                Your Journey Back to Krishna Begins Here
              </h1>
              <p className="mb-0 text-base text-[var(--ink-soft)]/75 sm:text-lg leading-[1.6]">
                Bhakti Yoga, Bhagavad Gita and Vedic wisdom, explained simply for every seeker.
              </p>
            </div>
          </div>
          <div className="border-t border-[var(--rule)]" />
        </section>

        <section className="border-y border-[var(--rule)]">
          <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 sm:px-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="mb-2">Find your next step</h2>
              <p className="mb-0 max-w-[46ch] text-[var(--ink-soft)]">
                Explore guided reading paths through Vedic and Bhakti literature.
              </p>
            </div>
            <Link href="/reading-paths" className="btn btn-primary w-full sm:w-auto shrink-0">
              Explore reading paths <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        {featuredBlog && (
          <section id="featured" className="py-12 md:py-16">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <h2 className="mb-8">Featured</h2>
              <article className="grid gap-8 border-t border-[var(--rule)] pt-6 lg:grid-cols-2">
                <div className="flex flex-col justify-between">
                  {featuredBlog.category && (
                    <Link
                      href={`/category/${featuredBlog.category.slug}`}
                      className="mb-3 w-fit text-sm font-semibold uppercase tracking-[0.08em]"
                    >
                      {featuredBlog.category.name}
                    </Link>
                  )}
                  <Link href={`/blog/${featuredBlog.slug}`}>
                    <h3 className="mb-3 text-3xl">{featuredBlog.title}</h3>
                    <p className="mb-5 text-[var(--ink-soft)]">
                      {featuredBlog.subtitle || featuredBlog.excerpt}
                    </p>
                  </Link>
                  <div className="meta">
                    {featuredBlog.author?.name && <span>{featuredBlog.author.name}</span>}
                    {featuredBlog.author?.name && <span className="meta-divider"></span>}
                    <span>{formatDate(featuredBlog.publishedAt)}</span>
                    {featuredBlog.readingTime && (
                      <><span className="meta-divider"></span><span>{featuredBlog.readingTime} min read</span></>
                    )}
                  </div>
                </div>
                <Link href={`/blog/${featuredBlog.slug}`} className="block">
                  {featuredBlog.featuredImage && (
                    <img
                      src={featuredBlog.featuredImage.url}
                      alt={featuredBlog.featuredImage.alt || featuredBlog.title}
                      className="h-64 w-full border border-[var(--rule)] object-cover md:h-96"
                    />
                  )}
                </Link>
              </article>
            </div>
          </section>
        )}

        <section className="border-t border-[var(--rule)] py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <h2 className="mb-8">Latest wisdom</h2>
            {latestBlogs.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {latestBlogs.map((blog) => (
                  <article key={blog.id} className="flex flex-col border-t border-[var(--rule)] pt-5">
                    <Link href={`/blog/${blog.slug}`} className="block">
                      {blog.featuredImage && (
                        <img
                          src={blog.featuredImage.url}
                          alt={blog.featuredImage.alt || blog.title}
                          className="mb-5 h-48 w-full border border-[var(--rule)] object-cover"
                        />
                      )}
                    </Link>
                    {blog.category && (
                      <Link
                        href={`/category/${blog.category.slug}`}
                        className="mb-2 w-fit text-xs font-semibold uppercase tracking-[0.08em]"
                      >
                        {blog.category.name}
                      </Link>
                    )}
                    <Link href={`/blog/${blog.slug}`}>
                      <h3 className="mb-2 text-xl leading-tight">{blog.title}</h3>
                      <p className="mb-4 text-sm text-[var(--ink-soft)]">
                        {blog.excerpt}
                      </p>
                    </Link>
                    <div className="meta mt-auto text-xs">
                      <span>{formatDate(blog.publishedAt)}</span>
                      {blog.readingTime && (
                        <><span className="meta-divider"></span><span>{blog.readingTime} min</span></>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="py-12">
                <p className="mb-6 text-xl text-[var(--ink-soft)]">
                  No published articles yet.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="mt-auto border-t border-[var(--rule)]">
        <div className="mx-auto max-w-7xl px-5 py-5 text-sm text-[var(--ink-soft)] sm:px-8">
          <p className="mb-1">© 2026 Bluish Boy. All rights reserved.</p>
          <p className="mb-0">Wisdom for the journey.</p>
        </div>
      </footer>
    </div>
  )
}
