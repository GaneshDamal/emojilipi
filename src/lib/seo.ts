import { Metadata } from 'next';

export interface SEOProps {
  title: string;
  description: string;
  image?: string;
  url?: string;
  keywords?: string[];
}

export function generateMetadata({
  title,
  description,
  image,
  url,
  keywords = [],
}: SEOProps): Metadata {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const fullUrl = url ? `${siteUrl}${url}` : siteUrl;
  const imageUrl = image ? (image.startsWith('http') ? image : `${siteUrl}${image}`) : `${siteUrl}/favicon.ico`;

  return {
    title,
    description,
    keywords: keywords.join(', '),
    openGraph: {
      title,
      description,
      url: fullUrl,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      type: 'website',
      siteName: 'Emoji Site',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
    alternates: {
      canonical: fullUrl,
    },
  };
}

export function generateEmojiStructuredData(emoji: {
  name: string;
  description: string;
  category: string;
  imageUrl: string;
  keywords: string[];
  slug: string;
}) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: emoji.name,
    description: emoji.description,
    category: emoji.category,
    url: `${siteUrl}/emoji/${emoji.slug}`,
    image: emoji.imageUrl.startsWith('http') ? emoji.imageUrl : `${siteUrl}${emoji.imageUrl}`,
    keywords: emoji.keywords.join(', '),
    creator: {
      '@type': 'Organization',
      name: 'Emoji Site',
    },
  };
}

export function truncateDescription(description: string, maxLength: number = 160): string {
  if (description.length <= maxLength) return description;
  
  const truncated = description.substring(0, maxLength);
  const lastSpace = truncated.lastIndexOf(' ');
  
  return lastSpace > 0 ? truncated.substring(0, lastSpace) + '...' : truncated + '...';
}