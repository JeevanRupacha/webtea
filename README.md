# Nepal Tea Exchange

A modern web application for discovering and purchasing premium teas from Nepal. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **User Authentication**: Secure login and signup with JWT tokens
- **Tea Catalog**: Browse and search through a curated collection of Nepalese teas
- **Responsive Design**: Beautiful, mobile-friendly interface
- **Search & Filter**: Find teas by name, category, origin, and more
- **Contact Form**: Get in touch with customer support
- **About Us**: Learn about our story and mission

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: JWT, bcryptjs
- **Data Storage**: JSON file-based storage (easily upgradable to database)
- **Icons**: Lucide React
- **Development**: ESLint, TypeScript

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd nepal-tea-exchange
```

2. Install dependencies:

```bash
npm install --legacy-peer-deps
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   └── auth/          # Authentication endpoints
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── login/             # Login page
│   ├── signup/            # Signup page
│   ├── teas/              # Teas catalog page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable components
│   └── Navigation.tsx     # Main navigation
├── lib/                   # Utility functions
│   ├── auth.ts           # Authentication utilities
│   └── data.ts           # Data management
└── data/                  # JSON data files (auto-generated)
    ├── users.json        # User data
    └── teas.json         # Tea catalog data
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Teas

- `GET /api/teas/search` - Search and filter teas

## Data Storage

The application uses JSON files for data storage, making it easy to get started without database setup. The data is stored in the `data/` directory:

- `users.json` - User accounts and authentication data
- `teas.json` - Tea catalog with product information

### Sample Tea Data Structure

```json
{
  "id": 1,
  "name": "Ilam Black Tea",
  "description": "Premium black tea from the Ilam region",
  "price": 25.99,
  "category": "Black Tea",
  "origin": "Ilam, Nepal",
  "imageUrl": "/teas/ilam-black.jpg",
  "stock": 50,
  "rating": 4.8,
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

## Features in Detail

### Home Page

- Hero section with call-to-action
- Featured teas showcase
- Company highlights and values
- Information about Nepal tea culture

### Teas Catalog

- Grid layout of tea products
- Search functionality
- Category filtering
- Price and rating sorting
- Product details and ratings

### User Authentication

- Secure password hashing with bcrypt
- JWT token-based sessions
- Form validation
- Responsive login/signup forms

### About Us

- Company story and mission
- Team information
- Timeline of achievements
- Core values and principles

### Contact

- Contact form with validation
- Company information
- FAQ section
- Business hours and location

## Styling

The application uses Tailwind CSS for styling with a custom color scheme focused on green tones to represent tea and nature. The design is fully responsive and follows modern UI/UX principles.

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Style

The project uses:

- TypeScript for type safety
- ESLint for code quality
- Prettier for code formatting
- Tailwind CSS for styling

## Deployment

The application can be deployed to various platforms:

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Vercel will automatically detect Next.js and deploy
3. Environment variables can be set in the Vercel dashboard

### Other Platforms

- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## Environment Variables

Create a `.env.local` file for local development:

```env
JWT_SECRET=your-secret-key-here
NODE_ENV=development
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please contact us through the contact form on the website or create an issue in the repository.

---

**Nepal Tea Exchange** - Bringing the finest Himalayan teas to the world.
