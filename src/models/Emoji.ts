import mongoose, { Document, Schema } from 'mongoose';

export interface IEmoji extends Document {
  name: string;
  slug: string;
  unicode: string;
  imageUrl: string;
  category: 'Smileys' | 'People' | 'Animals' | 'Food' | 'Travel' | 'Objects' | 'Symbols' | 'Flags';
  description: string;
  keywords: string[];
  views: number;
  createdAt: Date;
  updatedAt: Date;
}

const EmojiSchema = new Schema<IEmoji>({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  unicode: {
    type: String,
    required: true,
  },
  imageUrl: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
    enum: ['Smileys', 'People', 'Animals', 'Food', 'Travel', 'Objects', 'Symbols', 'Flags'],
  },
  description: {
    type: String,
    required: true,
  },
  keywords: [{
    type: String,
    trim: true,
  }],
  views: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

// Create indexes for better search performance
EmojiSchema.index({ name: 'text', description: 'text', keywords: 'text' });
EmojiSchema.index({ category: 1 });
EmojiSchema.index({ views: -1 });
EmojiSchema.index({ slug: 1 });

// Pre-save middleware to generate slug if not provided
EmojiSchema.pre('save', function(next) {
  if (!this.slug && this.name) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
  next();
});

export default mongoose.models.Emoji || mongoose.model<IEmoji>('Emoji', EmojiSchema);