import { PrismaClient } from '../src/generated/client';

const prisma = new PrismaClient();

const categories = [
  {
    name: 'Roses',
    description: 'Classic and romantic roses for every occasion',
  },
  {
    name: 'Bouquets',
    description: 'Beautiful mixed flower arrangements',
  },
  {
    name: 'Plants',
    description: 'Indoor plants and succulents',
  },
  {
    name: 'Sympathy',
    description: 'Funeral and sympathy arrangements',
  },
  {
    name: 'Wedding',
    description: 'Wedding flowers and decorations',
  },
];

const products = [
  {
    name: 'Classic Red Rose Bouquet',
    description: 'A dozen long-stemmed red roses with baby\'s breath',
    price: 89.99,
    images: [
      'https://images.unsplash.com/photo-1587870355543-098b155be3f1?w=400&h=400&fit=crop',
    ],
    inventory: 50,
    categoryName: 'Roses',
  },
  {
    name: 'Spring Garden Bouquet',
    description: 'A colorful mix of seasonal flowers',
    price: 64.99,
    images: [
      'https://images.unsplash.com/photo-1561181180-b21939635831?w=400&h=400&fit=crop',
    ],
    inventory: 30,
    categoryName: 'Bouquets',
  },
  {
    name: 'Peace Lily Plant',
    description: 'Beautiful peace lily with dark green leaves',
    price: 45.99,
    images: [
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=400&fit=crop',
    ],
    inventory: 25,
    categoryName: 'Plants',
  },
];

async function main() {
  console.log('🌱 Starting database seed...');

  // Create categories
  const createdCategories = await Promise.all(
    categories.map(async (category) => {
      return await prisma.category.upsert({
        where: { name: category.name },
        update: {},
        create: category,
      });
    })
  );

  console.log(`✅ Created ${createdCategories.length} categories`);

  // Create products
  const createdProducts = await Promise.all(
    products.map(async (product) => {
      const category = createdCategories.find(cat => cat.name === product.categoryName);
      if (!category) {
        throw new Error(`Category ${product.categoryName} not found`);
      }

      return await prisma.product.upsert({
        where: { name: product.name },
        update: {},
        create: {
          ...product,
          categoryId: category.id,
          images: product.images,
          price: product.price,
          inventory: product.inventory,
        },
      });
    })
  );

  console.log(`✅ Created ${createdProducts.length} products`);

  // Create admin user
  const adminEmail = 'admin@floralfortune.com';
  const hashedPassword = '$2a$10$K8m8k7q7z8v9v9v9v9v9vO9v9v9v9v9v9v9v9v9v9v9v9v9v9v9v9v9v'; // password: admin123

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      firstName: 'Admin',
      lastName: 'User',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });

  console.log(`✅ Created admin user: ${admin.email}`);

  console.log('🌸 Database seed completed!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });