import { slot4BrandConfig } from '@/editable/theme/brand.config'

export const globalContent = {
  site: {
    name: slot4BrandConfig.siteName,
    tagline: slot4BrandConfig.tagline || 'Your local classified and business directory',
    domain: slot4BrandConfig.domain,
    baseUrl: slot4BrandConfig.baseUrl,
  },
  nav: {
    tagline: 'Classifieds & business directory',
    primaryLinks: [
      { label: 'Classifieds', href: '/classified' },
      { label: 'Profiles', href: '/profile' },
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
    actions: {
      primary: { label: 'Post a listing', href: '/create' },
      secondary: { label: 'Browse', href: '/classified' },
    },
  },
  footer: {
    tagline: 'Find and connect with local businesses and opportunities',
    description: 'A connected platform for classifieds, business profiles, and local opportunities. Browse listings, connect with businesses, and post your own.',
    columns: [
      {
        title: 'Explore',
        links: [
          { label: 'Classifieds', href: '/classified' },
          { label: 'Profiles', href: '/profile' },
          { label: 'Search', href: '/search' },
        ],
      },
      {
        title: 'Other Links',
        links: [
          { label: 'About', href: '/about' },
          { label: 'Contact', href: '/contact' },
          { label: 'Login', href: '/login' },
          { label: 'Sign up', href: '/signup' },
        ],
      },
    ],
    bottomNote: 'Built for local discovery and business connections.',
  },
  commonLabels: {
    readMore: 'View listing',
    viewAll: 'View all',
    explore: 'Explore',
    latest: 'Latest',
    related: 'Related',
    published: 'Posted',
  },
} as const
