import { slot4BrandConfig } from '@/editable/theme/brand.config'

export const pagesContent = {
  home: {
    metadata: {
      title: 'Classifieds, business profiles & local opportunities',
      description: 'Browse classifieds, discover business profiles, and find local opportunities all in one place.',
      openGraphTitle: 'Find & Connect with Local Opportunities',
      openGraphDescription: 'The connected platform for classifieds and business profiles in your area.',
      keywords: ['classifieds', 'business profiles', 'local listings', 'opportunities', 'directory'],
    },
    hero: {
      badge: 'Your local directory',
      title: ['Find & Connect with', 'Local Opportunities'],
      description: 'Browse classifieds, discover business profiles, and connect with opportunities — all in one clean, fast platform.',
      primaryCta: { label: 'Browse classifieds', href: '/classified' },
      secondaryCta: { label: 'View profiles', href: '/profile' },
      searchPlaceholder: 'Search classifieds, listings, businesses...',
      focusLabel: 'Search',
      featureCardBadge: 'Featured listing',
      featureCardTitle: 'Discover the best local businesses and opportunities.',
      featureCardDescription: 'New listings and profiles added daily across categories.',
    },
    intro: {
      badge: 'About the platform',
      title: 'Built for businesses, buyers, and opportunity seekers.',
      paragraphs: [
        'This platform brings together classified ads and business profiles in one unified experience — so you can discover, connect, and transact faster.',
        'Whether you are a business owner looking to reach new customers, or a buyer searching for the best local deal, the platform keeps you connected without friction.',
        'Post a listing in minutes, browse profiles by category, and connect directly with the people behind each post.',
      ],
      sideBadge: 'At a glance',
      sidePoints: [
        'Clean, fast classified ad browsing.',
        'Business and personal profile discovery.',
        'Category-based search and filtering.',
        'Easy posting for businesses and individuals.',
      ],
      primaryLink: { label: 'Browse classifieds', href: '/classified' },
      secondaryLink: { label: 'View profiles', href: '/profile' },
    },
    cta: {
      badge: 'Start today',
      title: 'Post a listing or create your business profile.',
      description: 'Join the platform and connect with a growing community of buyers, sellers, and businesses.',
      primaryCta: { label: 'Post a listing', href: '/create' },
      secondaryCta: { label: 'Contact us', href: '/contact' },
    },
    taskSection: {
      heading: 'Latest {label}',
      descriptionSuffix: 'Browse the newest posts in this section.',
    },
  },
  about: {
    badge: 'About Us',
    title: 'A better way to find local businesses and opportunities.',
    description: `${slot4BrandConfig.siteName} is built to make classified browsing, profile discovery, and business connections feel simple and fast.`,
    paragraphs: [
      'Instead of scattered listing pages and hard-to-navigate directories, we keep everything connected and easy to move through.',
      'Whether someone starts with a classified ad, a business profile, or a keyword search, they can keep discovering without losing context.',
    ],
    values: [
      {
        title: 'Speed and clarity',
        description: 'We prioritize a clean, fast browsing experience so people can find what they need without noise or clutter.',
      },
      {
        title: 'Connected discovery',
        description: 'Classifieds, profiles, and search stay connected so the experience feels natural from first click to contact.',
      },
      {
        title: 'Trustworthy listings',
        description: 'We focus on clean structure and clear page layouts to help visitors trust what they find.',
      },
    ],
  },
  contact: {
    eyebrow: `Contact ${slot4BrandConfig.siteName}`,
    title: 'We are here to help with listings, profiles, and partnerships.',
    description: 'Tell us what you are trying to post, fix, or launch. We will route your request through the right channel.',
    formTitle: 'Send a message',
  },

  search: {
    metadata: {
      title: 'Search',
      description: 'Search classifieds, business profiles, and listings across the platform.',
    },
    hero: {
      badge: 'Search',
      title: 'Find classifieds, profiles, and local businesses faster.',
      description: 'Use keywords, categories, and content types to discover listings from every active section of the platform.',
      placeholder: 'Search by keyword, category, or business name',
    },
    resultsTitle: 'Latest results',
  },
  create: {
    metadata: {
      title: 'Post a Listing',
      description: 'Create and submit a new classified or business profile.',
    },
    locked: {
      badge: 'Creator access',
      title: 'Login to post a new listing.',
      description: 'Use your account to open the posting workspace and create classified ads or profiles.',
    },
    hero: {
      badge: 'Posting workspace',
      title: 'Create a new classified or profile.',
      description: 'Choose the content type, add details, and publish a clean post with images, links, summary, and body.',
    },
    formTitle: 'Listing details',
    submitLabel: 'Submit listing',
    successTitle: 'Listing submitted successfully.',
  },
  auth: {
    login: {
      metadataDescription: 'Login to your account.',
      badge: 'Member access',
      title: 'Welcome back.',
      description: 'Login to manage your listings, browse saved posts, and create new content.',
      formTitle: 'Login',
      submitLabel: 'Continue',
      noAccount: 'No account matched these details. Create an account first, then login.',
      success: 'Login successful. Redirecting...',
      createCta: 'Create an account',
    },
    signup: {
      metadataDescription: 'Create a free account.',
      badge: 'Join the platform',
      title: 'Create your account and start posting.',
      description: 'Create an account to access the posting workspace and submit listings.',
      formTitle: 'Create account',
      submitLabel: 'Create account',
      passwordShort: 'Use at least 4 characters for the password.',
      success: 'Account created successfully. Redirecting...',
      loginCta: 'Login',
    },
  },
  detailPages: {
    article: {
      relatedTitle: 'Related posts',
      fallbackTitle: 'Post details',
    },
    listing: {
      relatedTitle: 'Similar listings',
      fallbackTitle: 'Listing details',
    },
    image: {
      relatedTitle: 'More visuals',
      fallbackTitle: 'Image details',
    },
    profile: {
      relatedTitle: 'Similar profiles',
      fallbackDescription: 'Profile details will appear here once available.',
      visitButton: 'Visit Website',
    },
  },
} as const
