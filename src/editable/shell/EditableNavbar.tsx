'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, Search, X, LogIn, UserPlus, PlusCircle, LogOut } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'

export function EditableNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const pathname = usePathname()
  const { session, logout } = useEditableLocalAuthSession()
  const navItems = useMemo(
    () => SITE_CONFIG.tasks.filter((t) => t.enabled && t.key !== 'profile').map((t) => ({ label: t.label, href: t.route })),
    []
  )

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-md"
      style={{ background: 'rgba(13,13,13,0.97)', borderBottom: '1px solid #2d2d2d' }}
    >
      <nav className="mx-auto flex h-[66px] w-full max-w-[var(--editable-container)] items-center px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="group flex shrink-0 items-center gap-2.5 mr-6">
          <img src="/favicon.png?v=20260413" alt={SITE_CONFIG.name} className="h-8 w-8 object-contain transition group-hover:opacity-80" />
          <span className="hidden text-sm font-bold tracking-tight text-[var(--editable-nav-text)] sm:block">
            {SITE_CONFIG.name}
          </span>
        </Link>

        {/* Desktop nav links — centered */}
        <div className="hidden flex-1 items-center justify-center gap-0.5 lg:flex">
          {navItems.slice(0, 5).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                isActive(item.href)
                  ? 'bg-[var(--slot4-accent)] text-white'
                  : 'text-[#aaaaaa] hover:bg-white/6 hover:text-white'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/about"
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              isActive('/about') ? 'bg-[var(--slot4-accent)] text-white' : 'text-[#aaaaaa] hover:bg-white/6 hover:text-white'
            }`}
          >
            About
          </Link>
          <Link
            href="/contact"
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              isActive('/contact') ? 'bg-[var(--slot4-accent)] text-white' : 'text-[#aaaaaa] hover:bg-white/6 hover:text-white'
            }`}
          >
            Contact
          </Link>
        </div>

        {/* Right actions */}
        <div className="ml-auto flex items-center gap-1 lg:ml-0">
          {/* Search toggle */}
          <button
            type="button"
            onClick={() => { setSearchOpen((v) => !v); setMobileOpen(false) }}
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#888] transition hover:bg-white/6 hover:text-white"
            aria-label="Search"
          >
            <Search className="h-4 w-4" />
          </button>

          {session ? (
            <>
              <Link
                href="/create"
                className="hidden items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium text-[#aaaaaa] transition hover:bg-white/6 hover:text-white sm:inline-flex"
              >
                <PlusCircle className="h-3.5 w-3.5" />
                Create
              </Link>
              <button
                type="button"
                onClick={logout}
                className="hidden h-9 w-9 items-center justify-center rounded-full text-[#888] transition hover:bg-white/6 hover:text-white sm:flex"
                aria-label="Logout"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium text-[#aaaaaa] transition hover:text-white sm:inline-flex"
              >
                <LogIn className="h-3.5 w-3.5" />
                Login
              </Link>
              <Link
                href="/signup"
                className="hidden items-center gap-2 rounded-full px-5 py-2 text-sm font-bold text-white transition hover:opacity-90 sm:inline-flex"
                style={{ background: 'linear-gradient(135deg, #e82c5a 0%, #c2185b 100%)' }}
              >
                <UserPlus className="h-3.5 w-3.5" />
                Sign up
              </Link>
            </>
          )}

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => { setMobileOpen((v) => !v); setSearchOpen(false) }}
            className="ml-1 flex h-9 w-9 items-center justify-center rounded-full text-[#888] transition hover:bg-white/6 hover:text-white lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Search panel */}
      {searchOpen && (
        <div style={{ background: '#0d0d0d', borderTop: '1px solid #2d2d2d' }} className="px-4 py-4 sm:px-6">
          <form
            action="/search"
            className="mx-auto flex max-w-2xl items-center gap-3 rounded-full px-5 py-3"
            style={{ background: '#1a1a1a', border: '1px solid #2d2d2d' }}
          >
            <Search className="h-4 w-4 shrink-0" style={{ color: '#e82c5a' }} />
            <input
              name="q"
              type="search"
              placeholder="Search classifieds..."
              autoFocus
              className="min-w-0 flex-1 bg-transparent text-sm outline-none"
              style={{ color: '#f0f0f0' }}
            />
            <button
              type="submit"
              className="shrink-0 rounded-full px-4 py-1.5 text-sm font-bold text-white transition hover:opacity-90"
              style={{ background: 'linear-gradient(135deg, #e82c5a 0%, #c2185b 100%)' }}
            >
              Search
            </button>
          </form>
        </div>
      )}

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{ background: '#0d0d0d', borderTop: '1px solid #2d2d2d' }} className="px-4 py-5 lg:hidden">
          <form
            action="/search"
            className="mb-5 flex items-center gap-3 rounded-full px-4 py-2.5"
            style={{ background: '#1a1a1a', border: '1px solid #2d2d2d' }}
          >
            <Search className="h-4 w-4 shrink-0" style={{ color: '#e82c5a' }} />
            <input
              name="q"
              type="search"
              placeholder="Search..."
              className="min-w-0 flex-1 bg-transparent text-sm outline-none"
              style={{ color: '#f0f0f0' }}
            />
          </form>
          <div className="grid gap-1">
            {[
              { label: 'Home', href: '/' },
              ...navItems,
              { label: 'About', href: '/about' },
              { label: 'Contact', href: '/contact' },
              ...(session
                ? [{ label: 'Create', href: '/create' }]
                : [{ label: 'Login', href: '/login' }, { label: 'Sign up', href: '/signup' }]),
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-4 py-3 text-sm font-medium transition ${
                  isActive(item.href)
                    ? 'text-white'
                    : 'text-[#aaaaaa] hover:bg-white/5 hover:text-white'
                }`}
                style={isActive(item.href) ? { background: 'var(--slot4-accent)' } : {}}
              >
                {item.label}
              </Link>
            ))}
            {session && (
              <button
                type="button"
                onClick={() => { logout(); setMobileOpen(false) }}
                className="rounded-lg px-4 py-3 text-left text-sm font-medium text-[#888] transition hover:bg-white/5 hover:text-white"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
