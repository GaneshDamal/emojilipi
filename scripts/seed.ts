import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import connectDB from '../src/lib/db';
import Admin from '../src/models/Admin';
import Emoji from '../src/models/Emoji';

const sampleEmojis = [
  {
    name: 'Grinning Face',
    unicode: '😀',
    category: 'Smileys',
    description: 'A yellow face with simple, open eyes and a broad, open smile, showing upper teeth and tongue on some platforms. Often conveys general happiness and good-natured amusement.',
    keywords: ['happy', 'smile', 'grin', 'joy', 'cheerful'],
    imageUrl: '',
  },
  {
    name: 'Face with Tears of Joy',
    unicode: '😂',
    category: 'Smileys',
    description: 'A yellow face with a big grin, uplifted eyebrows, and smiling eyes, each shedding a tear from laughing so hard. Widely used to show something is funny or pleasing.',
    keywords: ['laugh', 'crying', 'tears', 'joy', 'funny', 'lol'],
    imageUrl: '',
  },
  {
    name: 'Red Heart',
    unicode: '❤️',
    category: 'Symbols',
    description: 'A classic red heart emoji, used for expressions of love, passion, and romance. Also used as a general symbol of love and affection.',
    keywords: ['love', 'heart', 'romance', 'passion', 'affection'],
    imageUrl: '',
  },
  {
    name: 'Thumbs Up',
    unicode: '👍',
    category: 'People',
    description: 'A thumbs-up gesture indicating approval, satisfaction, or encouragement. Often used to show agreement or that something is good.',
    keywords: ['thumbs up', 'approval', 'good', 'like', 'agree', 'yes'],
    imageUrl: '',
  },
  {
    name: 'Fire',
    unicode: '🔥',
    category: 'Objects',
    description: 'A flame, as produced when something is on fire. Depicted as a red, orange, and yellow flickering flame. Used to convey various metaphorical senses of fire.',
    keywords: ['fire', 'flame', 'hot', 'burn', 'lit', 'awesome'],
    imageUrl: '',
  },
  {
    name: 'Pizza',
    unicode: '🍕',
    category: 'Food',
    description: 'A slice of pizza, showing a triangular piece with cheese and toppings. Often used in the context of food, hunger, or Italian cuisine.',
    keywords: ['pizza', 'food', 'italian', 'cheese', 'slice', 'hungry'],
    imageUrl: '',
  },
  {
    name: 'Dog Face',
    unicode: '🐶',
    category: 'Animals',
    description: 'The face of a dog, generally depicted as a friendly, cartoon-styled golden or brown dog face with a pink tongue hanging out.',
    keywords: ['dog', 'puppy', 'pet', 'animal', 'cute', 'loyal'],
    imageUrl: '',
  },
  {
    name: 'Airplane',
    unicode: '✈️',
    category: 'Travel',
    description: 'An airplane, shown facing left in a blue or gray color on most platforms. Used in the context of travel, flying, or transportation.',
    keywords: ['airplane', 'plane', 'travel', 'flight', 'vacation', 'transport'],
    imageUrl: '',
  },
  {
    name: 'United States Flag',
    unicode: '🇺🇸',
    category: 'Flags',
    description: 'The flag of the United States of America, featuring red and white stripes with a blue canton containing white stars.',
    keywords: ['usa', 'america', 'flag', 'united states', 'american'],
    imageUrl: '',
  },
  {
    name: 'Party Popper',
    unicode: '🎉',
    category: 'Objects',
    description: 'A party popper, as explodes in a shower of confetti and streamers at a celebration. Used to convey congratulations and celebration.',
    keywords: ['party', 'celebration', 'confetti', 'congratulations', 'festive'],
    imageUrl: '',
  },
];

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seeding...');
    
    // Connect to database
    await connectDB();
    console.log('✅ Connected to database');

    // Clear existing data
    await Admin.deleteMany({});
    await Emoji.deleteMany({});
    console.log('🗑️ Cleared existing data');

    // Create admin user
    const adminPassword = 'Admin@123';
    const hashedPassword = await bcrypt.hash(adminPassword, 12);
    
    const admin = new Admin({
      email: 'admin@example.com',
      passwordHash: hashedPassword,
      role: 'admin',
    });
    
    await admin.save();
    console.log('👤 Created admin user: admin@example.com / Admin@123');

    // Create sample emojis
    const emojis = await Emoji.insertMany(sampleEmojis);
    console.log(`😀 Created ${emojis.length} sample emojis`);

    console.log('✅ Database seeding completed successfully!');
    console.log('\n📝 You can now:');
    console.log('   1. Start the development server: npm run dev');
    console.log('   2. Visit http://localhost:3000 to see the site');
    console.log('   3. Login to admin at http://localhost:3000/admin/login');
    console.log('   4. Use credentials: admin@example.com / Admin@123');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Database connection closed');
  }
}

// Run the seed function
if (require.main === module) {
  seedDatabase();
}

export default seedDatabase;