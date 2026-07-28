import Link from 'next/link'
import {
  ArrowRight,
  Bookmark,
  Building2,
  ChevronRight,
  Clock,
  FileText,
  Image as ImageIcon,
  MapPin,
  Megaphone,
  Search,
  TrendingUp,
  UserRound,
} from 'lucide-react'
import type { SitePost } from '@/lib/site-connector'
import type { HomeTimeSection } from '@/lib/task-data'
import type { TaskKey } from '@/lib/site-config'
import { SITE_CONFIG } from '@/lib/site-config'
import { pagesContent } from '@/editable/content/pages.content'
import { getEditablePostImage, postHref, toPlainText } from '@/editable/cards/PostCards'

type HomeSectionProps = {
  primaryTask: TaskKey
  primaryRoute: string
  posts: SitePost[]
  timeSections: HomeTimeSection[]
}

const taskIcon: Record<TaskKey, typeof FileText> = {
  article: FileText,
  listing: Building2,
  classified: Megaphone,
  image: ImageIcon,
  sbm: Bookmark,
  pdf: FileText,
  profile: UserRound,
}

function taskLabel(task: TaskKey) {
  return SITE_CONFIG.tasks.find((t) => t.key === task)?.label || task
}

function getExcerpt(post?: SitePost | null, limit = 120) {
  const content = post?.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}
  const raw =
    (typeof content.description === 'string' && content.description) ||
    (typeof content.summary === 'string' && content.summary) ||
    (typeof post?.summary === 'string' && post.summary) ||
    (typeof content.body === 'string' && content.body) ||
    (typeof content.excerpt === 'string' && content.excerpt) ||
    ''
  const clean = toPlainText(raw)
  return clean.length > limit ? `${clean.slice(0, limit).trim()}...` : clean
}

function categoryOf(post?: SitePost | null) {
  const content = post?.content && typeof post.content === 'object' ? (post.content as Record<string, unknown>) : {}
  return (typeof content.category === 'string' && content.category) || post?.tags?.[0] || ''
}

function dedupePosts(posts: SitePost[]) {
  const seen = new Set<string>()
  const out: SitePost[] = []
  for (const post of posts) {
    const key = post.slug || post.id || post.title
    if (!key || seen.has(key)) continue
    seen.add(key)
    out.push(post)
  }
  return out
}

function formatDate(dateStr?: string | null) {
  if (!dateStr) return ''
  try {
    const d = new Date(dateStr)
    if (isNaN(d.getTime())) return ''
    return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`
  } catch {
    return ''
  }
}

const container = 'mx-auto w-full max-w-[var(--editable-container)] px-4 sm:px-6 lg:px-8'

// Distinct background palettes for category tiles
const tilePalettes = [
  { bg: '#1a3020', border: '#2ecc7133', icon: '#2ecc71' },
  { bg: '#131d2e', border: '#3498db33', icon: '#3498db' },
  { bg: '#2d1218', border: '#e82c5a33', icon: '#e82c5a' },
  { bg: '#1e1228', border: '#9b59b633', icon: '#9b59b6' },
  { bg: '#2e1e0e', border: '#e67e2233', icon: '#e67e22' },
]

/* ============================= Hero ============================= */
export function EditableHomeHero({ primaryTask, primaryRoute, posts: _posts, timeSections: _ts }: HomeSectionProps) {
  const categories = SITE_CONFIG.tasks.filter((t) => t.enabled && t.key !== 'profile')
  const heroTitleArr = pagesContent.home.hero.title || []
  const heroLine1 = Array.isArray(heroTitleArr) ? heroTitleArr[0] || '' : ''
  const heroLine2 = Array.isArray(heroTitleArr) ? heroTitleArr[1] || '' : ''

  const staticExtra = [
    { key: 'trending', label: 'Trending', icon: TrendingUp, href: primaryRoute },
    { key: 'local', label: 'Local', icon: MapPin, href: `/search?q=local` },
    { key: 'new', label: 'New Today', icon: Clock, href: primaryRoute },
  ]

  const tiles = [
    ...categories.map((t) => ({ key: t.key, label: t.label, icon: taskIcon[t.key] || FileText, href: t.route })),
    ...staticExtra,
  ].slice(0, 5)

  return (
    <section className="relative overflow-hidden" style={{ background: '#111111' }}>
      {/* Radial glow top center */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px]"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 50% -5%, rgba(232,44,90,0.14) 0%, transparent 70%)' }}
      />

      <div className={`relative pb-16 pt-20 text-center sm:pt-24 ${container}`}>
        {/* Logo mark */}
        <div
          className="mx-auto mb-8 flex h-[76px] w-[76px] items-center justify-center rounded-2xl"
          style={{
            background: 'linear-gradient(135deg, #e82c5a 0%, #c2185b 100%)',
            boxShadow: '0 0 60px rgba(232,44,90,0.28)',
          }}
        >
          <img src="/favicon.png?v=20260413" alt={SITE_CONFIG.name} className="h-[54px] w-[54px] object-contain" />
        </div>

        {/* Heading */}
        <h1
          className="mx-auto max-w-3xl text-balance font-bold leading-[1.07] tracking-[-0.03em]"
          style={{ fontSize: 'clamp(2.4rem, 6vw, 4.5rem)', color: '#f0f0f0' }}
        >
          {heroLine1}{' '}
          <span style={{ background: 'linear-gradient(90deg, #e82c5a 0%, #ff6b35 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            {heroLine2}
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-6 max-w-xl text-lg leading-8" style={{ color: '#888888' }}>
          {pagesContent.home.hero.description}
        </p>

        {/* Search bar */}
        <form
          action="/search"
          className="mx-auto mt-8 flex w-full max-w-lg overflow-hidden rounded-full"
          style={{ background: '#1a1a1a', boxShadow: '0 0 0 1px #2d2d2d, 0 8px 32px rgba(0,0,0,0.4)' }}
        >
          <div className="flex flex-1 items-center gap-3 pl-5">
            <Search className="h-4 w-4 shrink-0" style={{ color: '#888888' }} />
            <input
              name="q"
              placeholder={pagesContent.home.hero.searchPlaceholder || 'Search listings, classifieds...'}
              className="w-full bg-transparent py-4 text-sm outline-none"
              style={{ color: '#f0f0f0' }}
            />
          </div>
          <button
            type="submit"
            className="m-1 shrink-0 rounded-full px-6 text-sm font-bold text-white transition hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, #e82c5a 0%, #c2185b 100%)' }}
          >
            Search
          </button>
        </form>

        {/* Category tiles */}
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {tiles.map((tile, i) => {
            const palette = tilePalettes[i % tilePalettes.length]
            const Icon = tile.icon
            return (
              <Link
                key={tile.key}
                href={tile.href}
                className="group flex flex-col items-center gap-3 rounded-2xl px-6 py-5 text-center transition hover:-translate-y-1"
                style={{
                  background: palette.bg,
                  border: `1px solid ${palette.border}`,
                  minWidth: '110px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
                  transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                }}
              >
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{ background: `${palette.icon}22`, color: palette.icon }}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <span className="text-sm font-semibold" style={{ color: '#f0f0f0' }}>
                  {tile.label}
                </span>
              </Link>
            )
          })}
        </div>

        {/* CTA buttons */}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href={primaryRoute}
            className="rounded-full px-7 py-3.5 text-sm font-bold text-white transition hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, #e82c5a 0%, #c2185b 100%)' }}
          >
            Browse {taskLabel(primaryTask)}
          </Link>
          <Link
            href="/search"
            className="rounded-full px-7 py-3.5 text-sm font-bold transition hover:border-[#e82c5a] hover:text-[#e82c5a]"
            style={{ border: '1px solid #2d2d2d', background: '#1a1a1a', color: '#f0f0f0' }}
          >
            Explore All
          </Link>
          <Link
            href="/signup"
            className="rounded-full px-7 py-3.5 text-sm font-bold text-white transition hover:opacity-90"
            style={{ background: '#e67e22' }}
          >
            Sign Up Free
          </Link>
        </div>
      </div>

      {/* Trust strip */}
      <div style={{ borderTop: '1px solid #2d2d2d', background: '#1a1a1a' }}>
        <div className={`flex flex-wrap items-center justify-center gap-x-10 gap-y-2 py-3.5 text-xs font-medium ${container}`} style={{ color: '#666666' }}>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: '#e82c5a' }} />
            Verified listings
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: '#e82c5a' }} />
            New listings daily
          </span>
          <span className="hidden items-center gap-1.5 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: '#e82c5a' }} />
            Updated daily
          </span>
          <Link href={primaryRoute} className="flex items-center gap-1 font-semibold transition hover:underline" style={{ color: '#e82c5a' }}>
            Browse {taskLabel(primaryTask).toLowerCase()} <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ====================== Story Rail (subtle category row) ====================== */
export function EditableStoryRail({ primaryTask: _primaryTask, primaryRoute: _primaryRoute }: HomeSectionProps) {
  const categories = SITE_CONFIG.tasks.filter((t) => t.enabled && t.key !== 'profile')
  if (!categories.length) return null
  return (
    <section style={{ background: '#161616', borderBottom: '1px solid #2d2d2d' }}>
      <div className={`flex flex-wrap items-center justify-center gap-3 py-5 ${container}`}>
        <span className="text-xs font-bold uppercase tracking-[0.22em]" style={{ color: '#555555' }}>
          Quick access
        </span>
        <span className="h-3 w-px" style={{ background: '#2d2d2d' }} />
        {categories.map((t) => {
          const Icon = taskIcon[t.key] || FileText
          return (
            <Link
              key={t.key}
              href={t.route}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition hover:-translate-y-0.5"
              style={{ border: '1px solid #2d2d2d', background: '#1a1a1a', color: '#aaaaaa' }}
            >
              <Icon className="h-3.5 w-3.5" style={{ color: '#e82c5a' }} />
              {t.label}
            </Link>
          )
        })}
        <Link
          href="/search"
          className="inline-flex items-center gap-1.5 text-sm font-semibold transition hover:underline"
          style={{ color: '#e82c5a' }}
        >
          See all <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  )
}

/* ====================== Latest Posts (NOVINKY-style) ====================== */
function NewsCard({ post, href }: { post: SitePost; href: string }) {
  const image = getEditablePostImage(post)
  const category = categoryOf(post)
  const dateStr = formatDate((post as Record<string, unknown>).publishedAt as string || (post as Record<string, unknown>).createdAt as string)
  const excerpt = getExcerpt(post, 110)

  return (
    <article
      className="group flex flex-col overflow-hidden rounded-xl transition"
      style={{ background: '#1a1a1a', border: '1px solid #2d2d2d' }}
    >
      <Link href={href} className="block overflow-hidden">
        <div className="relative aspect-[16/10] overflow-hidden" style={{ background: '#2a2a2a' }}>
          {image && (
            <img
              src={image}
              alt={post.title}
              className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
              loading="lazy"
            />
          )}
          {category && (
            <span
              className="absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em]"
              style={{ background: '#e82c5a', color: '#fff' }}
            >
              {category}
            </span>
          )}
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        {dateStr && (
          <p className="text-xs font-semibold" style={{ color: '#e82c5a' }}>
            {dateStr}
          </p>
        )}
        <Link href={href}>
          <h3
            className="mt-2 text-base font-bold uppercase leading-snug tracking-[0.02em] transition hover:opacity-80"
            style={{ color: '#f0f0f0' }}
          >
            {post.title}
          </h3>
        </Link>
        {excerpt && (
          <p className="mt-2 line-clamp-2 flex-1 text-sm leading-6" style={{ color: '#777777' }}>
            {excerpt}
          </p>
        )}
      </div>
    </article>
  )
}

export function EditableMagazineSplit({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const pool = dedupePosts([...posts, ...timeSections.flatMap((s) => s.posts)]).slice(0, 8)
  if (!pool.length) return null

  return (
    <section style={{ background: '#111111' }}>
      <div className={`py-16 sm:py-20 ${container}`}>
        {/* Section heading */}
        <div className="mb-10 text-center">
          <h2
            className="text-4xl font-bold uppercase tracking-[0.05em] sm:text-5xl"
            style={{ color: '#f0f0f0' }}
          >
            Latest Posts
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm" style={{ color: '#666666' }}>
            Fresh classifieds and offers from across {SITE_CONFIG.name}
          </p>
        </div>

        {/* 4-column card grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pool.map((post) => (
            <NewsCard
              key={post.id || post.slug}
              post={post}
              href={postHref(primaryTask, post, primaryRoute)}
            />
          ))}
        </div>

        {/* View all button */}
        <div className="mt-10 text-center">
          <Link
            href={primaryRoute}
            className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-bold text-white transition hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, #e82c5a 0%, #c2185b 100%)' }}
          >
            View all {taskLabel(primaryTask).toLowerCase()}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ====================== Time Collections ====================== */

// Featured card (large, editorial — image left + text right)
function FeaturedCard({ post, href }: { post: SitePost; href: string }) {
  const image = getEditablePostImage(post)
  const category = categoryOf(post)
  const excerpt = getExcerpt(post, 160)
  return (
    <article
      className="group col-span-2 flex flex-col overflow-hidden rounded-xl sm:flex-row"
      style={{ background: '#1a1a1a', border: '1px solid #2d2d2d' }}
    >
      <Link href={href} className="block sm:w-[42%] shrink-0 overflow-hidden">
        <div className="relative h-full min-h-[220px] overflow-hidden" style={{ background: '#2a2a2a' }}>
          {image && (
            <img
              src={image}
              alt={post.title}
              className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
              loading="lazy"
            />
          )}
        </div>
      </Link>
      <div className="flex flex-1 flex-col justify-center p-7">
        {category && (
          <span className="text-xs font-bold uppercase tracking-[0.18em]" style={{ color: '#e82c5a' }}>
            {category}
          </span>
        )}
        <Link href={href}>
          <h3
            className="mt-3 text-xl font-bold leading-snug tracking-[-0.01em] transition hover:opacity-75"
            style={{ color: '#f0f0f0' }}
          >
            {post.title}
          </h3>
        </Link>
        {excerpt && (
          <p className="mt-3 line-clamp-3 text-sm leading-7" style={{ color: '#777777' }}>
            {excerpt}
          </p>
        )}
        <Link
          href={href}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold transition hover:gap-2"
          style={{ color: '#e82c5a' }}
        >
          View details <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  )
}

// Compact card (grid item)
function CompactCard({ post, href }: { post: SitePost; href: string }) {
  const image = getEditablePostImage(post)
  const category = categoryOf(post)
  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden rounded-xl transition hover:-translate-y-1"
      style={{ background: '#1a1a1a', border: '1px solid #2d2d2d' }}
    >
      <div className="relative aspect-[3/2] overflow-hidden" style={{ background: '#2a2a2a' }}>
        {image && (
          <img
            src={image}
            alt={post.title}
            className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
            loading="lazy"
          />
        )}
        {category && (
          <span
            className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase"
            style={{ background: 'rgba(0,0,0,0.75)', color: '#f0f0f0', backdropFilter: 'blur(4px)' }}
          >
            {category}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 text-sm font-bold leading-snug" style={{ color: '#f0f0f0' }}>
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-xs leading-5" style={{ color: '#666666' }}>
          {getExcerpt(post, 90)}
        </p>
      </div>
    </Link>
  )
}

// Horizontal list card
function HorizontalCard({ post, href }: { post: SitePost; href: string }) {
  const image = getEditablePostImage(post)
  const dateStr = formatDate((post as Record<string, unknown>).publishedAt as string || (post as Record<string, unknown>).createdAt as string)
  return (
    <Link
      href={href}
      className="group flex items-center gap-4 rounded-xl p-4 transition hover:bg-white/3"
      style={{ border: '1px solid #2d2d2d', background: '#1a1a1a' }}
    >
      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg" style={{ background: '#2a2a2a' }}>
        {image && (
          <img src={image} alt={post.title} className="h-full w-full object-cover" loading="lazy" />
        )}
      </div>
      <div className="min-w-0 flex-1">
        {dateStr && <p className="text-[10px] font-semibold" style={{ color: '#e82c5a' }}>{dateStr}</p>}
        <h3 className="mt-0.5 line-clamp-2 text-sm font-semibold leading-snug" style={{ color: '#f0f0f0' }}>
          {post.title}
        </h3>
      </div>
      <ChevronRight className="h-4 w-4 shrink-0 transition group-hover:translate-x-0.5" style={{ color: '#555555' }} />
    </Link>
  )
}

const sectionCopy: Record<string, { label: string; title: string }> = {
  spotlight: { label: 'Fresh this week', title: 'New in the last 7 days' },
  browse: { label: 'Trending now', title: 'Popular this month' },
  index: { label: 'Evergreen', title: 'From the archive' },
}

export function EditableTimeCollections({ primaryTask, primaryRoute, posts, timeSections }: HomeSectionProps) {
  const sections =
    timeSections.length > 0
      ? timeSections
      : ([
          { key: 'spotlight', posts: posts.slice(0, 8), href: primaryRoute },
          { key: 'browse', posts: posts.slice(8, 16), href: primaryRoute },
          { key: 'index', posts: posts.slice(16, 24), href: primaryRoute },
        ] as Pick<HomeTimeSection, 'key' | 'posts' | 'href'>[])

  const visible = sections.filter((s) => s.posts.length)
  if (!visible.length) return null

  return (
    <>
      {visible.map((section, index) => {
        const copy = sectionCopy[section.key] || { label: 'Discover', title: 'More to explore' }
        const sectionPosts = section.posts.slice(0, 8)
        const isAlt = index % 2 === 1

        return (
          <section key={section.key} style={{ background: isAlt ? '#161616' : '#111111' }}>
            <div className={`py-14 sm:py-16 ${container}`}>
              <div className="mb-8 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: '#e82c5a' }}>
                    {copy.label}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold tracking-[-0.01em] sm:text-3xl" style={{ color: '#f0f0f0' }}>
                    {copy.title}
                  </h2>
                </div>
                <Link
                  href={section.href || primaryRoute}
                  className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold transition hover:underline"
                  style={{ color: '#e82c5a' }}
                >
                  See all <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Layout A: featured + compact grid */}
              {index === 0 && sectionPosts.length > 1 && (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {sectionPosts.length >= 2 && (
                    <FeaturedCard
                      post={sectionPosts[0]}
                      href={postHref(primaryTask, sectionPosts[0], primaryRoute)}
                    />
                  )}
                  {sectionPosts.slice(1, 4).map((post) => (
                    <CompactCard key={post.id || post.slug} post={post} href={postHref(primaryTask, post, primaryRoute)} />
                  ))}
                </div>
              )}

              {/* Layout B: horizontal list */}
              {index === 1 && (
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {sectionPosts.map((post) => (
                    <HorizontalCard key={post.id || post.slug} post={post} href={postHref(primaryTask, post, primaryRoute)} />
                  ))}
                </div>
              )}

              {/* Layout C: 4-col compact */}
              {index >= 2 && (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {sectionPosts.slice(0, 8).map((post) => (
                    <CompactCard key={post.id || post.slug} post={post} href={postHref(primaryTask, post, primaryRoute)} />
                  ))}
                </div>
              )}
            </div>
          </section>
        )
      })}
    </>
  )
}

/* ============================= CTA Band ============================= */
export function EditableHomeCta() {
  return (
    <section style={{ background: '#0a0a0a', borderTop: '1px solid #2d2d2d' }}>
      <div className={`flex flex-col items-center gap-6 py-18 text-center sm:py-22 ${container}`} style={{ paddingTop: '4.5rem', paddingBottom: '4.5rem' }}>
        <p className="text-xs font-bold uppercase tracking-[0.26em]" style={{ color: '#e82c5a' }}>
          Get started
        </p>
        <h2
          className="max-w-2xl text-3xl font-bold tracking-[-0.02em] sm:text-4xl"
          style={{ color: '#f0f0f0' }}
        >
          Got something worth sharing?
        </h2>
        <p className="max-w-xl text-base sm:text-lg" style={{ color: '#666666' }}>
          Post a classified listing and reach your audience on {SITE_CONFIG.name}.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/create"
            className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-bold text-white transition hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, #e82c5a 0%, #c2185b 100%)' }}
          >
            Post a listing
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-bold transition hover:border-[#e82c5a] hover:text-[#e82c5a]"
            style={{ border: '1px solid #3d3d3d', color: '#aaaaaa', background: 'transparent' }}
          >
            Contact us
          </Link>
        </div>
      </div>
    </section>
  )
}
