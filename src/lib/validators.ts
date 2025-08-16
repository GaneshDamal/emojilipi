import { z } from 'zod';

// Emoji validation schemas
export const createEmojiSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name must be less than 100 characters'),
  unicode: z.string().min(1, 'Unicode is required'),
  imageUrl: z.string().url('Must be a valid URL').optional().or(z.literal('')),
  category: z.enum(['Smileys', 'People', 'Animals', 'Food', 'Travel', 'Objects', 'Symbols', 'Flags']),
  description: z.string().min(1, 'Description is required').max(500, 'Description must be less than 500 characters'),
  keywords: z.array(z.string().min(1)).min(1, 'At least one keyword is required'),
  slug: z.string().optional(),
});

export const updateEmojiSchema = createEmojiSchema.partial();

export const emojiQuerySchema = z.object({
  search: z.string().optional(),
  category: z.enum(['Smileys', 'People', 'Animals', 'Food', 'Travel', 'Objects', 'Symbols', 'Flags']).optional(),
  page: z.string().transform(val => parseInt(val) || 1).optional(),
  limit: z.string().transform(val => Math.min(parseInt(val) || 20, 100)).optional(),
});

// Admin validation schemas
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const createAdminSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/, 
      'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'),
});

// File upload validation
export const uploadSchema = z.object({
  file: z.any().refine((file) => {
    if (!file) return false;
    const allowedTypes = ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml'];
    return allowedTypes.includes(file.type);
  }, 'File must be a PNG, JPEG, WebP, or SVG image'),
});

// Helper function to validate request body
export function validateRequestBody<T>(schema: z.ZodSchema<T>, data: unknown): T {
  const result = schema.safeParse(data);
  if (!result.success) {
    throw new Error(`Validation error: ${result.error.errors.map(e => e.message).join(', ')}`);
  }
  return result.data;
}

// Helper function to validate query parameters
export function validateQuery<T>(schema: z.ZodSchema<T>, query: Record<string, string | string[] | undefined>): T {
  const result = schema.safeParse(query);
  if (!result.success) {
    throw new Error(`Query validation error: ${result.error.errors.map(e => e.message).join(', ')}`);
  }
  return result.data;
}

export type CreateEmojiInput = z.infer<typeof createEmojiSchema>;
export type UpdateEmojiInput = z.infer<typeof updateEmojiSchema>;
export type EmojiQuery = z.infer<typeof emojiQuerySchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type CreateAdminInput = z.infer<typeof createAdminSchema>;