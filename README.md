# Floral Fortune - Online Flower Shop

A full-stack online flower shop with admin and user interfaces, built with Next.js, Node.js, and PostgreSQL.

## 🏗️ Architecture

This project uses a monorepo structure with the following applications:

- **apps/web**: Next.js frontend for customers
- **apps/admin**: Next.js admin dashboard
- **apps/api**: Node.js Express API backend
- **packages/**: Shared packages (ui, types, utils, db)

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### Installation

1. Clone and install dependencies:
```bash
git clone <repository-url>
cd floral-fortune
npm install
```

2. Set up environment variables:
```bash
cp apps/api/.env.example apps/api/.env
# Edit apps/api/.env with your database URL and other secrets
```

3. Set up the database:
```bash
cd packages/db
npm run db:push  # or npm run db:migrate
npm run db:seed
```

4. Start development servers:
```bash
# Start all applications in development mode
npm run dev

# Or start individually:
npm run dev -- --filter=@floral-fortune/api
npm run dev -- --filter=@floral-fortune/web
npm run dev -- --filter=@floral-fortune/admin
```

### Access Points

- 🌐 **User Website**: http://localhost:3000
- 🔧 **Admin Dashboard**: http://localhost:3001 (if configured)
- 📡 **API**: http://localhost:3002
- 🗄️ **Database Studio**: `npx prisma studio` (from packages/db directory)

## 📦 Available Scripts

- `npm run dev` - Start all applications in development mode
- `npm run build` - Build all applications
- `npm run lint` - Run linting for all packages
- `npm run type-check` - Type check all TypeScript code
- `npm run clean` - Clean build outputs

## 🌸 Features

### Customer Features
- 🛒 Product catalog with filtering and search
- 🛍️ Shopping cart and checkout
- 👤 User accounts and order history
- 💬 Product reviews
- 📅 Delivery scheduling
- 💳 Multiple payment options

### Admin Features
- 📊 Dashboard with analytics
- 🏪 Product management
- 📦 Order processing and tracking
- 👥 Customer management
- 📈 Sales reports
- 🎨 Content management

### Technical Features
- 🏗️ Monorepo with Turborepo
- 🔒 JWT authentication
- 📱 Responsive design
- 🗄️ PostgreSQL with Prisma ORM
- 🎨 Tailwind CSS styling
- ⚡ TypeScript throughout
- 🔍 Full-text search
- 📧 Email notifications

## 🗄️ Database Schema

The application uses the following main models:
- **Users**: Customer and admin accounts
- **Products**: Flower arrangements and plants
- **Categories**: Product categorization
- **Orders**: Customer orders and tracking
- **OrderItems**: Individual order line items
- **Reviews**: Customer product reviews
- **Cart**: Shopping cart functionality

## 🚀 Deployment

### Production Build

1. Build all applications:
```bash
npm run build
```

2. Set production environment variables

3. Deploy to your preferred hosting platform (Vercel, AWS, etc.)

## 🛠️ Development

### Adding New Packages

```bash
# Add to specific app
npm install package-name -- --filter=@floral-fortune/web

# Add to all packages
npm install package-name -w
```

### Database Changes

```bash
cd packages/db

# Create new migration
npm run db:migrate -- --name <migration-name>

# Reset database
npm run db:reset

# View database
npm run db:studio
```

## 📱 API Endpoints

### Products
- `GET /api/v1/products` - List products with filtering
- `GET /api/v1/products/:id` - Get single product
- `POST /api/v1/products` - Create product (admin)
- `PUT /api/v1/products/:id` - Update product (admin)
- `DELETE /api/v1/products/:id` - Delete product (admin)

### Orders
- `GET /api/v1/orders` - List orders (with filters)
- `GET /api/v1/orders/:id` - Get single order
- `POST /api/v1/orders` - Create order
- `PATCH /api/v1/orders/:id/status` - Update order status (admin)

## 🔧 Environment Variables

### API (.env)
```
NODE_ENV=development
PORT=3002
DATABASE_URL="postgresql://username:password@localhost:5432/floral_fortune?schema=public"
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:3000
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.