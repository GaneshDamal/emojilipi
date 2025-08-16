'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import EmojiCard from '@/components/EmojiCard';
import CategoryFilter from '@/components/CategoryFilter';
import Button from '@/components/ui/Button';

interface Emoji {
  _id: string;
  name: string;
  slug: string;
  unicode: string;
  imageUrl: string;
  category: string;
  description: string;
  keywords: string[];
  views: number;
}

interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export default function HomePage() {
  const [emojis, setEmojis] = useState<Emoji[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState<PaginationInfo | null>(null);
  
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';
  const page = parseInt(searchParams.get('page') || '1');

  const fetchEmojis = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (category) params.append('category', category);
      params.append('page', page.toString());
      params.append('limit', '20');
      
      const response = await fetch(`/api/emojis?${params}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch emojis');
      }
      
      const data = await response.json();
      setEmojis(data.emojis);
      setPagination(data.pagination);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmojis();
  }, [search, category, page]);

  const handleCategoryChange = (newCategory: string) => {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (newCategory) params.append('category', newCategory);
    
    router.push(`/?${params.toString()}`);
  };

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (category) params.append('category', category);
    params.append('page', newPage.toString());
    
    router.push(`/?${params.toString()}`);
  };

  const LoadingSkeleton = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {Array.from({ length: 20 }).map((_, index) => (
        <div key={index} className="card p-4 animate-pulse">
          <div className="flex items-center justify-center mb-3">
            <div className="w-16 h-16 bg-gray-300 dark:bg-gray-600 rounded"></div>
          </div>
          <div className="text-center">
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded mb-2"></div>
            <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded mb-2 w-3/4 mx-auto"></div>
            <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-1/2 mx-auto"></div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Discover Amazing Emojis
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Explore our comprehensive collection of emojis with detailed information, 
          meanings, and usage examples. Find the perfect emoji for every occasion.
        </p>
      </div>

      {/* Category Filter */}
      <CategoryFilter 
        selectedCategory={category} 
        onCategoryChange={handleCategoryChange} 
      />

      {/* Search Results Info */}
      {(search || category) && !loading && (
        <div className="mb-6 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            {search && category && `Showing results for "${search}" in ${category}`}
            {search && !category && `Showing results for "${search}"`}
            {!search && category && `Showing ${category} emojis`}
            {pagination && ` (${pagination.total} results)`}
          </p>
        </div>
      )}

      {/* Content */}
      {loading ? (
        <LoadingSkeleton />
      ) : error ? (
        <div className="text-center py-12">
          <div className="text-red-500 dark:text-red-400 mb-4">
            <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-lg font-medium">{error}</p>
          </div>
          <Button onClick={fetchEmojis}>Try Again</Button>
        </div>
      ) : emojis.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-500 dark:text-gray-400 mb-4">
            <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 20.4a7.962 7.962 0 01-8-7.109C5.354 8.146 8.146 5.354 12 5.354a7.962 7.962 0 018 7.109 7.962 7.962 0 01-.291 2.018z" />
            </svg>
            <p className="text-lg font-medium">No emojis found</p>
            <p className="text-sm">Try adjusting your search or category filter</p>
          </div>
        </div>
      ) : (
        <>
          {/* Emoji Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mb-8">
            {emojis.map((emoji) => (
              <EmojiCard key={emoji._id} emoji={emoji} />
            ))}
          </div>

          {/* Pagination */}
          {pagination && pagination.totalPages > 1 && (
            <div className="flex justify-center items-center space-x-4">
              <Button
                variant="secondary"
                disabled={!pagination.hasPrev}
                onClick={() => handlePageChange(page - 1)}
              >
                Previous
              </Button>
              
              <span className="text-gray-600 dark:text-gray-400">
                Page {pagination.page} of {pagination.totalPages}
              </span>
              
              <Button
                variant="secondary"
                disabled={!pagination.hasNext}
                onClick={() => handlePageChange(page + 1)}
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}