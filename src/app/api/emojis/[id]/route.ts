import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Emoji from '@/models/Emoji';
import { requireAuth } from '@/lib/auth';
import { validateRequestBody, updateEmojiSchema } from '@/lib/validators';

// GET /api/emojis/[id] - Get single emoji
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    
    const { id } = params;
    
    // Find by ID or slug
    const emoji = await Emoji.findOne({
      $or: [
        { _id: id },
        { slug: id },
      ],
    });
    
    if (!emoji) {
      return NextResponse.json(
        { error: 'Emoji not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(emoji);
    
  } catch (error) {
    console.error('Get emoji error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PUT /api/emojis/[id] - Update emoji (admin only)
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Require authentication
    requireAuth();
    
    await connectDB();
    
    const { id } = params;
    const body = await request.json();
    const updateData = validateRequestBody(updateEmojiSchema, body);
    
    // Generate slug if name is being updated and slug is not provided
    if (updateData.name && !updateData.slug) {
      updateData.slug = updateData.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
    }
    
    // Check if another emoji with same name or slug exists (excluding current)
    if (updateData.name || updateData.slug) {
      const existingEmoji = await Emoji.findOne({
        _id: { $ne: id },
        $or: [
          ...(updateData.name ? [{ name: updateData.name }] : []),
          ...(updateData.slug ? [{ slug: updateData.slug }] : []),
        ],
      });
      
      if (existingEmoji) {
        return NextResponse.json(
          { error: 'Emoji with this name or slug already exists' },
          { status: 409 }
        );
      }
    }
    
    // Update emoji
    const emoji = await Emoji.findByIdAndUpdate(
      id,
      { ...updateData, updatedAt: new Date() },
      { new: true, runValidators: true }
    );
    
    if (!emoji) {
      return NextResponse.json(
        { error: 'Emoji not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(emoji);
    
  } catch (error) {
    console.error('Update emoji error:', error);
    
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

// DELETE /api/emojis/[id] - Delete emoji (admin only)
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Require authentication
    requireAuth();
    
    await connectDB();
    
    const { id } = params;
    
    const emoji = await Emoji.findByIdAndDelete(id);
    
    if (!emoji) {
      return NextResponse.json(
        { error: 'Emoji not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ success: true });
    
  } catch (error) {
    console.error('Delete emoji error:', error);
    
    if (error instanceof Error && error.message === 'Authentication required') {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}