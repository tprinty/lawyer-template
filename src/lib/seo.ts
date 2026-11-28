import { clientConfig } from '../../client.config'

const siteUrl = () => import.meta.env?.PUBLIC_SITE_URL ?? clientConfig.siteUrl ?? ''

export function buildPersonSchema(attorney: any) {
  const base = siteUrl()
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: attorney.name,
    jobTitle: attorney.job_title,
    url: `${base}/attorneys/${attorney.slug}`,
    email: attorney.email,
    telephone: attorney.direct_phone ?? attorney.main_phone,
    image: attorney.bio_image?.url,
    sameAs: attorney.linkedin ? [attorney.linkedin] : [],
    worksFor: {
      '@type': 'LegalService',
      name: clientConfig.siteName,
    },
  }
}

export function buildBlogPostingSchema(post: any) {
  const base = siteUrl()
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    url: `${base}/news/${post.slug}`,
    datePublished: post.publishedAt,
    image: post.featuredImage?.url,
    author: (post.associated_attorneys ?? []).map((a: any) => ({
      '@type': 'Person',
      name: typeof a === 'object' ? a.name : a,
    })),
    publisher: {
      '@type': 'LegalService',
      name: clientConfig.siteName,
    },
  }
}

export function buildBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function buildLegalServiceSchema(settings: any) {
  const base = siteUrl()
  return {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: settings?.branding?.siteName ?? clientConfig.siteName,
    url: base,
    telephone: settings?.contact?.phone ?? clientConfig.contactPhone,
    email: settings?.contact?.email ?? clientConfig.contactEmail,
    address: {
      '@type': 'PostalAddress',
      streetAddress: settings?.contact?.address ?? clientConfig.contactAddress,
    },
    sameAs: [
      settings?.social?.linkedin,
      settings?.social?.twitter,
      settings?.social?.facebook,
    ].filter(Boolean),
  }
}

export function buildPageTitle(pageTitle: string | undefined, settings: any): string {
  const siteName = settings?.branding?.siteName ?? clientConfig.siteName
  const sep = clientConfig.seo.titleSeparator ?? ' | '
  return pageTitle ? `${pageTitle}${sep}${siteName}` : siteName
}
