import React from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import connectDB from '@/lib/db';
import Emoji from '@/models/Emoji';
import { generateMetadata as generateSEOMetadata, generateEmojiStructuredData, truncateDescription } from '@/lib/seo';
import { Metadata } from 'next';

interface EmojiPageProps {
  params: { slug: string };
}

// Generate metadata for SEO
export async function generateMetadata({ params }: EmojiPageProps): Promise<Metadata> {
  try {
    await connectDB();
    const emoji = await Emoji.findOne({ slug: params.slug }).lean();
    
    if (!emoji) {
      return {
        title: 'Emoji Not Found',
        description: 'The requested emoji could not be found.',
      };
    }

    return generateSEOMetadata({
      title: `${emoji.name} – ${emoji.category} Emoji Meaning`,
      description: truncateDescription(emoji.description),
      image: emoji.imageUrl,
      url: `/emoji/${emoji.slug}`,
      keywords: [emoji.name, emoji.category, ...emoji.keywords],
    });
  } catch (error) {
    return {
      title: 'Error',
      description: 'An error occurred while loading the emoji.',
    };
  }
}

export default async function EmojiDetailPage({ params }: EmojiPageProps) {
  try {
    await connectDB();
    
    // Find emoji and increment view count
    const emoji = await Emoji.findOneAndUpdate(
      { slug: params.slug },
      { $inc: { views: 1 } },
      { new: true }
    ).lean();

    if (!emoji) {
      notFound();
    }

    // Get related emojis (same category, excluding current)
    const relatedEmojis = await Emoji.find({
      category: emoji.category,
      _id: { $ne: emoji._id },
    })
      .limit(8)
      .sort({ views: -1 })
      .lean();

    // Generate structured data
    const structuredData = generateEmojiStructuredData({
      name: emoji.name,
      description: emoji.description,
      category: emoji.category,
      imageUrl: emoji.imageUrl,
      keywords: emoji.keywords,
      slug: emoji.slug,
    });

    const handleShare = async () => {
      const shareData = {
        title: `${emoji.name} Emoji`,
        text: emoji.description,
        url: window.location.href,
      };

      if (navigator.share) {
        try {
          await navigator.share(shareData);
        } catch (err) {
          // Fallback to copying URL
          navigator.clipboard.writeText(window.location.href);
        }
      } else {
        // Fallback to copying URL
        navigator.clipboard.writeText(window.location.href);
      }
    };

    return (
      <>
        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />

        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <nav className="mb-8">
            <ol className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
              <li>
                <Link href="/" className="hover:text-gray-700 dark:hover:text-gray-200">
                  Home
                </Link>
              </li>
              <li>/</li>
              <li>
                <Link 
                  href={`/?category=${emoji.category}`}
                  className="hover:text-gray-700 dark:hover:text-gray-200"
                >
                  {emoji.category}
                </Link>
              </li>
              <li>/</li>
              <li className="text-gray-900 dark:text-white font-medium">
                {emoji.name}
              </li>
            </ol>
          </nav>

          {/* Main Content */}
          <div className="card p-8 mb-8">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Emoji Display */}
              <div className="text-center">
                <div className="mb-6">
                  {emoji.imageUrl ? (
                    <div className="relative w-32 h-32 mx-auto">
                      <Image
                        src={emoji.imageUrl}
                        alt={emoji.name}
                        fill
                        className="object-contain"
                        sizes="128px"
                        priority
                      />
                    </div>
                  ) : (
                    <div className="text-8xl mb-4">
                      {emoji.unicode}
                    </div>
                  )}
                </div>
                
                <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <p><strong>Unicode:</strong> {emoji.unicode}</p>
                  <p><strong>Views:</strong> {emoji.views.toLocaleString()}</p>
                </div>
              </div>

              {/* Emoji Info */}
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  {emoji.name}
                </h1>
                
                <div className="mb-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                    {emoji.category}
                  </span>
                </div>

                <div className="mb-6">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Description
                  </h2>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {emoji.description}
                  </p>
                </div>

                {/* Keywords */}
                {emoji.keywords.length > 0 && (
                  <div className="mb-6">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      Keywords
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {emoji.keywords.map((keyword, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300"
                        >
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Share Button */}
                <button
                  onClick={handleShare}
                  className="btn-primary"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                  </svg>
                  Share Emoji
                </button>
              </div>
            </div>
          </div>

          {/* Related Emojis */}
          {relatedEmojis.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                More {emoji.category} Emojis
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {relatedEmojis.map((relatedEmoji) => (
                  <Link
                    key={relatedEmoji._id}
                    href={`/emoji/${relatedEmoji.slug}`}
                    className="card p-4 hover:shadow-lg transition-shadow duration-200 text-center group"
                  >
                    <div className="mb-2">
                      {relatedEmoji.imageUrl ? (
                        <div className="relative w-12 h-12 mx-auto">
                          <Image
                            src={relatedEmoji.imageUrl}
                            alt={relatedEmoji.name}
                            fill
                            className="object-contain group-hover:scale-110 transition-transform duration-200"
                            sizes="48px"
                          />
                        </div>
                      ) : (
                        <div className="text-3xl group-hover:scale-110 transition-transform duration-200">
                          {relatedEmoji.unicode}
                        </div>
                      )}
                    </div>
                    <h3 className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                      {relatedEmoji.name}
                    </h3>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </>
    );
  } catch (error) {
    console.error('Error loading emoji:', error);
    notFound();
  }
}