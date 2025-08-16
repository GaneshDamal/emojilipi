# 🎭 Emoji Site - Dynamic Emoji Information Website

A modern, full-stack emoji information website built with Next.js, featuring an admin panel, dark mode, SEO optimization, and comprehensive emoji management.

## ✨ Features

### 🌟 Public Features
- **Dynamic Emoji Grid**: Browse emojis with search and category filtering
- **Detailed Emoji Pages**: Individual pages with SEO optimization, structured data, and related emojis
- **Dark Mode**: Toggle between light and dark themes with persistence
- **Responsive Design**: Mobile-first design that works on all devices
- **Search & Filter**: Real-time search with category-based filtering
- **View Tracking**: Popular emojis based on view counts

### 🔐 Admin Features
- **Secure Authentication**: JWT-based authentication with HTTP-only cookies
- **CRUD Operations**: Create, read, update, and delete emojis
- **Image Upload**: Upload emoji images with validation
- **Dashboard**: Manage all emojis from a centralized interface
- **Protected Routes**: Middleware-based route protection

### 🚀 Technical Features
- **SEO Optimized**: Meta tags, Open Graph, structured data (JSON-LD)
- **Performance**: Image optimization, lazy loading, and caching
- **Type Safety**: Full TypeScript implementation
- **Database**: MongoDB with Mongoose ODM
- **Validation**: Zod-based request validation
- **Rate Limiting**: Login attempt protection

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript
- **Styling**: Tailwind CSS with dark mode support
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT with HTTP-only cookies
- **Validation**: Zod schemas
- **Image Handling**: Next/Image with upload support
- **Deployment**: Vercel-ready configuration

## 📁 Project Structure

```
emoji-site/
├── src/
│   ├── app/
│   │   ├── (public)/                 # Public pages
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx              # Home page
│   │   │   └── emoji/[slug]/page.tsx # Emoji detail pages
│   │   ├── admin/                    # Admin panel
│   │   │   ├── layout.tsx
│   │   │   ├── login/page.tsx
│   │   │   └── dashboard/page.tsx
│   │   └── api/                      # API routes
│   │       ├── auth/login/route.ts
│   │       ├── emojis/route.ts
│   │       ├── emojis/[id]/route.ts
│   │       └── upload/route.ts
│   ├── components/
│   │   ├── ui/                       # Reusable UI components
│   │   ├── Navbar.tsx
│   │   ├── EmojiCard.tsx
│   │   └── CategoryFilter.tsx
│   ├── lib/
│   │   ├── db.ts                     # Database connection
│   │   ├── auth.ts                   # Authentication utilities
│   │   ├── seo.ts                    # SEO helpers
│   │   └── validators.ts             # Zod schemas
│   ├── models/
│   │   ├── Emoji.ts                  # Emoji model
│   │   └── Admin.ts                  # Admin model
│   └── middleware.ts                 # Route protection
├── scripts/
│   └── seed.ts                       # Database seeding
└── public/
    └── uploads/                      # Local image storage
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- MongoDB (local or MongoDB Atlas)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd emoji-site
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` with your configuration:
   ```env
   MONGODB_URI=mongodb://localhost:27017/emoji-site
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   UPLOAD_DIR=public/uploads
   ```

4. **Seed the database**
   ```bash
   npm run seed
   ```
   
   This creates:
   - Admin user: `admin@example.com` / `Admin@123`
   - 10 sample emojis across different categories

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   - Public site: http://localhost:3000
   - Admin panel: http://localhost:3000/admin/login

## 📊 Database Schema

### Emoji Model
```typescript
{
  name: string;           // Unique emoji name
  slug: string;           // URL-friendly slug
  unicode: string;        // Unicode representation
  imageUrl: string;       // Image URL or path
  category: string;       // One of 8 predefined categories
  description: string;    // Detailed description
  keywords: string[];     // Search keywords
  views: number;          // View count
  createdAt: Date;
  updatedAt: Date;
}
```

### Admin Model
```typescript
{
  email: string;          // Unique email
  passwordHash: string;   // Bcrypt hashed password
  role: 'admin';          // Role (extensible)
  createdAt: Date;
  updatedAt: Date;
}
```

## 🔌 API Endpoints

### Public Endpoints
- `GET /api/emojis` - List emojis with filtering and pagination
- `GET /api/emojis/[id]` - Get single emoji by ID or slug

### Admin Endpoints (Protected)
- `POST /api/auth/login` - Admin login
- `DELETE /api/auth/login` - Admin logout
- `POST /api/emojis` - Create new emoji
- `PUT /api/emojis/[id]` - Update emoji
- `DELETE /api/emojis/[id]` - Delete emoji
- `POST /api/upload` - Upload emoji image

### Query Parameters
```
GET /api/emojis?search=happy&category=Smileys&page=1&limit=20
```

## 🎨 Customization

### Adding New Categories
1. Update the category enum in `src/models/Emoji.ts`
2. Update the validation schema in `src/lib/validators.ts`
3. Update the category filter in `src/components/CategoryFilter.tsx`

### Styling
- Modify `src/styles/globals.css` for global styles
- Update `tailwind.config.ts` for theme customization
- Component styles use Tailwind CSS classes

### SEO Configuration
- Update site metadata in `src/lib/seo.ts`
- Modify structured data templates
- Customize Open Graph images

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect to Vercel**
   ```bash
   npm i -g vercel
   vercel
   ```

2. **Set environment variables in Vercel dashboard**
   - `MONGODB_URI` - Your MongoDB Atlas connection string
   - `JWT_SECRET` - Strong secret key
   - `NEXT_PUBLIC_SITE_URL` - Your production URL

3. **Deploy**
   ```bash
   vercel --prod
   ```

### MongoDB Atlas Setup

1. Create a MongoDB Atlas account
2. Create a new cluster
3. Get the connection string
4. Update `MONGODB_URI` in your environment variables
5. Run the seed script in production (optional)

### Image Storage (Production)

For production, consider switching to cloud storage:

1. **AWS S3 Setup**
   - Update `src/app/api/upload/route.ts`
   - Add AWS SDK and credentials
   - Modify image URL generation

2. **Cloudinary Setup**
   - Install Cloudinary SDK
   - Update upload endpoint
   - Configure transformations

## 🧪 Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run seed         # Seed database with sample data
```

### Code Quality

- **TypeScript**: Full type safety
- **ESLint**: Code linting and formatting
- **Prettier**: Code formatting (configure as needed)

### Testing (Recommended additions)

```bash
# Add testing dependencies
npm install --save-dev jest @testing-library/react @testing-library/jest-dom

# Add test scripts to package.json
"test": "jest",
"test:watch": "jest --watch"
```

## 🔒 Security Features

- **JWT Authentication**: Secure token-based auth
- **HTTP-only Cookies**: XSS protection
- **Rate Limiting**: Brute force protection
- **Input Validation**: Zod schema validation
- **CORS Protection**: Next.js built-in protection
- **Environment Variables**: Sensitive data protection

## 📈 Performance Optimizations

- **Image Optimization**: Next/Image with lazy loading
- **Database Indexing**: Optimized MongoDB queries
- **Caching**: Browser and CDN caching headers
- **Code Splitting**: Automatic with Next.js
- **Bundle Analysis**: Use `@next/bundle-analyzer`

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Failed**
   - Check MongoDB is running
   - Verify connection string
   - Check network connectivity

2. **Authentication Issues**
   - Verify JWT_SECRET is set
   - Check cookie settings
   - Clear browser cookies

3. **Image Upload Issues**
   - Check upload directory permissions
   - Verify file size limits
   - Check supported file types

4. **Build Errors**
   - Clear `.next` directory
   - Delete `node_modules` and reinstall
   - Check TypeScript errors

### Debug Mode

Enable debug logging by setting:
```env
NODE_ENV=development
DEBUG=emoji-site:*
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- MongoDB for the flexible database
- Vercel for seamless deployment

---

**Happy emoji browsing! 🎉**

For questions or support, please open an issue on GitHub.