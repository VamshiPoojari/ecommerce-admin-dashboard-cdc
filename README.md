DEPLOYED LIVE PROJECT LINK: https://ecommerce-admin-dashboard-cdc-rr6o.vercel.app/products

# E-commerce Admin Dashboard

A server-side rendered (SSR) admin dashboard for managing e-commerce products, orders, and analytics.

## 🚀 Features

- **Server-Side Rendering** with Next.js 15
- **Product Management** - Full CRUD operations
- **Form Validation** - Zod schema validation
- **Image Upload** - Cloudinary integration
- **Data Visualization** - Interactive charts with Recharts
- **Orders Management** - Track customer orders
- **Analytics Dashboard** - Sales and inventory insights
- **Responsive Design** - Tailwind CSS

## 🛠️ Tech Stack

- **Frontend/Backend**: Next.js 15
- **Database**: MongoDB with Mongoose
- **Data Fetching**: React Query (TanStack Query)
- **Validation**: Zod
- **Charts**: Recharts
- **Image Storage**: Cloudinary
- **Styling**: Tailwind CSS

## 📦 Installation

```bash
# Clone repository
git clone https://github.com/Raakshass/cdc_project_vamshi.git
cd cdc_project_vamshi

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env.local
# Add your MongoDB URI and Cloudinary credentials

# Run development server
npm run dev
```
## 🔐 Environment Variables
Create a .env.local file:

text
```
MONGODB_URI=your_mongodb_connection_string
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
```

📝 Project Structure
text
```
├── app/
│   ├── api/          # API routes
│   ├── products/     # Products page
│   ├── orders/       # Orders page
│   ├── analytics/    # Analytics page
│   └── page.tsx      # Dashboard homepage
├── lib/
│   ├── models/       # MongoDB models
│   └── api.ts        # API functions
└── context/          # React Context
```
📄 License
MIT License
