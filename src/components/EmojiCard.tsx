import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface EmojiCardProps {
  emoji: {
    _id: string;
    name: string;
    slug: string;
    unicode: string;
    imageUrl: string;
    category: string;
    description: string;
    keywords: string[];
    views: number;
  };
}

export default function EmojiCard({ emoji }: EmojiCardProps) {
  const truncateDescription = (text: string, maxLength: number = 100) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + '...';
  };

  return (
    <Link href={`/emoji/${emoji.slug}`}>
      <div className="card p-4 hover:shadow-lg transition-shadow duration-200 cursor-pointer group">
        {/* Emoji Display */}
        <div className="flex items-center justify-center mb-3">
          {emoji.imageUrl ? (
            <div className="relative w-16 h-16">
              <Image
                src={emoji.imageUrl}
                alt={emoji.name}
                fill
                className="object-contain group-hover:scale-110 transition-transform duration-200"
                sizes="64px"
              />
            </div>
          ) : (
            <div className="text-4xl group-hover:scale-110 transition-transform duration-200">
              {emoji.unicode}
            </div>
          )}
        </div>

        {/* Emoji Info */}
        <div className="text-center">
          <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
            {emoji.name}
          </h3>
          
          <div className="flex items-center justify-center mb-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
              {emoji.category}
            </span>
          </div>

          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
            {truncateDescription(emoji.description)}
          </p>

          {/* Keywords */}
          {emoji.keywords.length > 0 && (
            <div className="flex flex-wrap gap-1 justify-center mb-3">
              {emoji.keywords.slice(0, 3).map((keyword, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-2 py-1 rounded text-xs bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300"
                >
                  {keyword}
                </span>
              ))}
              {emoji.keywords.length > 3 && (
                <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300">
                  +{emoji.keywords.length - 3}
                </span>
              )}
            </div>
          )}

          {/* View Count */}
          <div className="flex items-center justify-center text-xs text-gray-500 dark:text-gray-400">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            {emoji.views.toLocaleString()} views
          </div>
        </div>
      </div>
    </Link>
  );
}