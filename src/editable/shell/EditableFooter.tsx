'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { useEditableLocalAuthSession } from '@/editable/components/EditableLocalAuthForms'

export function EditableFooter() {
  const taskLinks = SITE_CONFIG.tasks.filter((t) => t.enabled && t.key !== 'profile')
  const year = new Date().getFullYear()
  const { session, logout } = useEditableLocalAuthSession()

  return (
    <footer style={{ background: 'var(--editable-footer-bg)', color: 'var(--editable-footer-text)', borderTop: '1px solid #2d2d2d' }}>
      {/* Main footer grid */}
      <div className="mx-auto grid max-w-[var(--editable-container)] gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.6fr_1fr_1fr] lg:gap-20 lg:px-8 xl:grid-cols-[2fr_1fr_1fr]">
        {/* Brand column */}
        <div>
          <Link href="/" className="inline-flex items-center gap-3">
            <img src="/favicon.png?v=20260413" alt={SITE_CONFIG.name} className="h-8 w-8 object-contain" />
            <span className="text-base font-bold tracking-tight text-white">{SITE_CONFIG.name}</span>
          </Link>
        </div>

        {/* Explore column */}
        <div>
          <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.24em]" style={{ color: '#666666' }}>
            Menu
          </h3>
          <ul className="grid gap-3">
            {taskLinks.map((task) => (
              <li key={task.key}>
                <Link
                  href={task.route}
                  className="inline-flex items-center gap-1.5 text-sm font-medium transition"
                  style={{ color: '#888888' }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#f0f0f0' }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = '#888888' }}
                >
                  {task.label}
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/search"
                className="inline-flex items-center gap-1.5 text-sm font-medium transition"
                style={{ color: '#888888' }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#f0f0f0' }}
                onMouseLeave={(e) => { e.currentTarget.style.color = '#888888' }}
              >
                Search
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="text-sm font-medium transition"
                style={{ color: '#888888' }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#f0f0f0' }}
                onMouseLeave={(e) => { e.currentTarget.style.color = '#888888' }}
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="text-sm font-medium transition"
                style={{ color: '#888888' }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#f0f0f0' }}
                onMouseLeave={(e) => { e.currentTarget.style.color = '#888888' }}
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Account column */}
        <div>
          <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.24em]" style={{ color: '#666666' }}>
            Other Links
          </h3>
          <ul className="grid gap-3">
            {session ? (
              <>
                <li>
                  <Link
                    href="/create"
                    className="text-sm font-medium transition"
                    style={{ color: '#888888' }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#f0f0f0' }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = '#888888' }}
                  >
                    Create post
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={logout}
                    className="text-left text-sm font-medium transition"
                    style={{ color: '#888888' }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#f0f0f0' }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = '#888888' }}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link
                    href="/login"
                    className="text-sm font-medium transition"
                    style={{ color: '#888888' }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#f0f0f0' }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = '#888888' }}
                  >
                    Login
                  </Link>
                </li>
                <li>
                  <Link
                    href="/signup"
                    className="text-sm font-medium transition"
                    style={{ color: '#888888' }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#f0f0f0' }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = '#888888' }}
                  >
                    Sign up
                  </Link>
                </li>
              </>
            )}
            <li>
              <Link
                href="/comments"
                className="text-sm font-medium transition"
                style={{ color: '#888888' }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#f0f0f0' }}
                onMouseLeave={(e) => { e.currentTarget.style.color = '#888888' }}
              >
                Comments
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid #1e1e1e', color: '#555555' }} className="px-4 py-5 text-center text-xs">
        © {year} {SITE_CONFIG.name}. All rights reserved.
      </div>
    </footer>
  )
}
