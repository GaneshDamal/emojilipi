import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Emoji from '@/models/Emoji';
import { requireAuth } from '@/lib/auth';
import { validateRequestBody, validateQuery, createEmojiSchema, emojiQuerySchema } from '@/lib/validators';

// GET /api/emojis - List emojis with filtering and pagination
export async function GET(request: NextRequest) {
  try {
    await connectDB();
    
    const { searchParams } = new URL(request.url);
    const queryParams = Object.fromEntries(searchParams.entries());
    
    const { search, category, page = 1, limit = 20 } = validateQuery(emojiQuerySchema, queryParams);
    
    // Build query
    const query: any = {};
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { keywords: { $in: [new RegExp(search, 'i')] } },
      ];
    }
    
    if (category) {
      query.category = category;
    }
    
    // Calculate pagination
    const skip = (page - 1) * limit;
    
    // Execute query with pagination
    const [emojis, total] = await Promise.all([
      Emoji.find(query)
        .sort({ views: -1, createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Emoji.countDocuments(query),
    ]);
    
    const totalPages = Math.ceil(total / limit);
    
    return NextResponse.json({
      emojis,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      },
    });
    
  } catch (error) {
    console.error('Get emojis error:', error);
    
    if (error instanceof Error && error.message.startsWith('Query validation error')) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/emojis - Create new emoji (admin only)
export async function POST(request: NextRequest) {
  try {
    // Require authentication
    requireAuth();
    
    await connectDB();
    
    const body = await request.json();
    const emojiData = validateRequestBody(createEmojiSchema, body);
    
    // Generate slug if not provided
    if (!emojiData.slug) {
      emojiData.slug = emojiData.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
    }
    
    // Check if emoji with same name or slug already exists
    const existingEmoji = await Emoji.findOne({
      $or: [
        { name: emojiData.name },
        { slug: emojiData.slug },
      ],
    });
    
    if (existingEmoji) {
      return NextResponse.json(
        { error: 'Emoji with this name or slug already exists' },
        { status: 409 }
      );
    }
    
    // Create new emoji
    const emoji = new Emoji(emojiData);
    await emoji.save();
    
    return NextResponse.json(emoji, { status: 201 });
    
  } catch (error) {
    console.error('Create emoji error:', error);
    
    if (error instanceof Error) {
      if (error.message === 'Authentication required') {
        return NextResponse.json(
          { error: 'Authentication required' },
          { status: 401 }
        );
      }
      
      if (error.message.startsWith('Validation error')) {
        return NextResponse.json(
          { error: error.message },
          { status: 400 }
        );
      }
    }
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}