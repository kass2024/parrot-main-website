# Parrot Canada Visa Consultant - Next.js Website

A modern, fully-featured Next.js application for Parrot Canada Visa Consultant, providing comprehensive visa and education consultancy services.

## 🚀 Features

### Core Functionality
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **TypeScript**: Full type safety and better developer experience
- **Modern UI**: Beautiful, accessible components with smooth animations
- **SEO Optimized**: Built-in SEO optimization with Next.js
- **Performance**: Optimized images, lazy loading, and code splitting

### Pages & Features
- **Home**: Landing page with banner slider, news ticker, country selection
- **About Us**: Detailed information about visa consultant services
- **Services**: Comprehensive service offerings with detailed descriptions
- **Scholarships**: Searchable scholarship database with filtering
- **Partnership Universities**: Partner university listings with application assistance
- **E-Learning**: Online course platform with enrollment capabilities
- **Contact**: Multi-office contact information with contact form
- **Study Abroad**: Country-specific study guides (Canada, USA, Germany, etc.)
- **Payment System**: Secure payment processing with Visa card integration

### Technical Features
- **API Integration Ready**: Complete API client structure for PHP backend
- **Authentication**: Ready-to-use authentication system
- **Form Handling**: Comprehensive form validation and submission
- **State Management**: Efficient state management with React hooks
- **Internationalization**: Multi-language support structure
- **Accessibility**: WCAG compliant components

## 🛠️ Technology Stack

- **Framework**: Next.js 16.2.4 with App Router
- **Language**: TypeScript 5.x
- **Styling**: Tailwind CSS 4.x
- **Icons**: Lucide React
- **Fonts**: DM Sans & Nunito Sans (Google Fonts)
- **Build Tool**: Next.js with Webpack

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── e-learning/        # E-learning platform
│   ├── pay/              # Payment pages
│   ├── partnership-universities/ # Partner universities
│   ├── scholarship/       # Scholarship database
│   ├── services/         # Service listings
│   ├── study/            # Country-specific study guides
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Home page
│   └── globals.css       # Global styles
├── components/
│   ├── layout/           # Layout components
│   │   ├── Header.tsx    # Navigation header
│   │   └── Layout.tsx    # Main layout wrapper
│   └── ui/               # Reusable UI components
│       └── Button.tsx    # Button component
├── lib/
│   ├── api.ts           # API client and services
│   └── utils.ts         # Utility functions
└── types/
    └── index.ts         # TypeScript type definitions
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18.x or higher
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   cd C:\methode\water_level\next-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in the root directory:

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:8000/api

# Next.js Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### PHP Backend Integration

The application is designed to work with a PHP backend. The API client is configured in `src/lib/api.ts` with the following services:

- **Authentication**: Login, registration, password reset
- **User Management**: Profile management, applications, payments
- **Services**: Service listings and applications
- **Universities**: Partner university data
- **Scholarships**: Scholarship database and applications
- **Courses**: E-learning course management
- **Payments**: Payment processing and verification
- **Contact**: Contact form submissions

## 🎨 Design System

### Color Palette
- **Primary Blue**: `#2563eb` (Blue 600)
- **Secondary Blue**: `#3b82f6` (Blue 500)
- **Success Green**: `#16a34a` (Green 600)
- **Warning Orange**: `#ea580c` (Orange 600)
- **Error Red**: `#dc2626` (Red 600)
- **Neutral Grays**: Various shades from `#f9fafb` to `#111827`

### Typography
- **Display Font**: DM Sans (headings, marketing copy)
- **Body Font**: Nunito Sans (body text, forms)
- **Font Sizes**: Responsive scaling from `xs` to `4xl`

### Components
- **Buttons**: Multiple variants (default, outline, ghost, link)
- **Forms**: Styled inputs, textareas, selects
- **Cards**: Content cards with hover effects
- **Navigation**: Responsive header with dropdowns
- **Footer**: Comprehensive footer with links and contact info

## 📱 Responsive Design

The application follows a mobile-first approach with breakpoints:
- **Mobile**: `sm` (640px and up)
- **Tablet**: `md` (768px and up)
- **Desktop**: `lg` (1024px and up)
- **Large Desktop**: `xl` (1280px and up)

## 🔐 Security Features

- **CSRF Protection**: Built-in CSRF token handling
- **Input Validation**: Client-side and server-side validation
- **Secure Headers**: Proper security headers configuration
- **API Security**: JWT token-based authentication
- **Payment Security**: PCI compliant payment processing

## 🌐 SEO & Performance

- **Meta Tags**: Optimized title and description tags
- **Open Graph**: Social media sharing optimization
- **Structured Data**: JSON-LD for search engines
- **Image Optimization**: Next.js Image component with lazy loading
- **Code Splitting**: Automatic code splitting by pages
- **Caching**: Proper caching strategies for static assets

## 🧪 Testing

The application is structured to support testing:

```bash
# Run tests (when configured)
npm run test

# Run tests with coverage
npm run test:coverage
```

## 📊 Analytics & Monitoring

- **Tawk.to Integration**: Live chat support widget
- **Error Tracking**: Ready for error monitoring integration
- **Performance Monitoring**: Web Vitals tracking

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Docker
```bash
docker build -t parrot-nextjs .
docker run -p 3000:3000 parrot-nextjs
```

### Traditional Hosting
```bash
npm run build
# Deploy the 'out' folder to your hosting provider
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is proprietary to Parrot Canada Visa Consultant.

## 🆘 Support

For support and questions:
- **Email**: infos@visaconsultantcanada.com
- **Phone**: +250 788 284 544
- **Website**: www.visaconsultantcanada.com

## 🔄 Migration from CI4

This Next.js application is designed to replace the CodeIgniter 4 frontend while maintaining compatibility with the existing PHP backend. Key migration points:

- **Database**: Uses the same Parrot database
- **API Endpoints**: Compatible with existing CI4 API structure
- **Authentication**: Seamless integration with existing auth system
- **File Uploads**: Maintains compatibility with existing file handling

## 📈 Future Enhancements

- **Admin Dashboard**: Complete admin interface
- **Real-time Notifications**: WebSocket integration
- **Mobile App**: React Native companion app
- **Advanced Analytics**: Custom analytics dashboard
- **Multi-language**: Full internationalization support
- **Progressive Web App**: PWA capabilities

