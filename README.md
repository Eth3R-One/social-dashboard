# Social Dashboard

A modern, responsive social dashboard application built with Next.js 15, featuring real-time data visualization, user management, and secure authentication. This application demonstrates best practices in modern web development with a focus on performance, accessibility, and user experience.

## 🚀 Features

### 📊 **Dashboard Analytics**

- **Real-time Metrics**: Live statistics with animated counters and trend indicators
- **Interactive Charts**: Beautiful data visualizations with hover effects
- **Responsive Cards**: Adaptive stat cards that work seamlessly across all devices
- **Performance Indicators**: Color-coded metrics with up/down trend arrows

### 👥 **User Management**

- **User Directory**: Complete user listing with search and filtering capabilities
- **User Profiles**: Detailed user information with contact details and company info
- **Interactive Tables**: Responsive tables with mobile-optimized layouts
- **User Details Modal**: Quick preview of user information without page navigation

### 📝 **Content Management**

- **Posts Feed**: Dynamic posts listing fetched from JSONPlaceholder API
- **Post Details**: Individual post pages with author information
- **Content Cards**: Responsive post cards with preview and interaction options
- **Real-time Updates**: Live data fetching with loading states and error handling

### 🔐 **Authentication System**

- **Google OAuth**: Secure sign-in with Google accounts using Auth.js v5
- **Protected Routes**: Middleware-based route protection for sensitive pages
- **Session Management**: Persistent user sessions with automatic token refresh
- **Profile Management**: User profile page with account settings and preferences

### 📱 **Mobile-First Design**

- **Responsive Layout**: Optimized for mobile, tablet, and desktop devices
- **Touch-Friendly**: 44px minimum touch targets for optimal mobile interaction
- **Adaptive Navigation**: Collapsible sidebar and mobile-optimized navigation
- **Progressive Enhancement**: Enhanced experience on larger screens

### 🎨 **Modern UI/UX**

- **Design System**: Consistent color palette and typography across all components
- **Smooth Animations**: Framer Motion animations for enhanced user experience
- **Loading States**: Professional skeleton loading and progress indicators
- **Error Handling**: Comprehensive error states with retry functionality

## 🛠 Technology Stack

### **Frontend Framework**

- **[Next.js 15.5.3](https://nextjs.org/)** - React framework with App Router
- **[React 19.1.0](https://react.dev/)** - Latest React with concurrent features
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe development

### **Styling & Design**

- **[Tailwind CSS v4](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Framer Motion](https://www.framer.com/motion/)** - Production-ready motion library
- **[Lucide React](https://lucide.dev/)** - Beautiful & consistent icon library

### **Authentication**

- **[Auth.js v5 (NextAuth.js)](https://authjs.dev/)** - Complete authentication solution
- **Google OAuth** - Secure social authentication

### **Data & API**

- **[JSONPlaceholder](https://jsonplaceholder.typicode.com/)** - Fake REST API for testing
- **Custom Hooks** - Reusable data fetching with error handling
- **SWR Pattern** - Stale-while-revalidate data fetching strategy

### **Development Tools**

- **[ESLint](https://eslint.org/)** - Code linting and quality assurance
- **[Prettier](https://prettier.io/)** - Code formatting
- **[Turbopack](https://turbo.build/pack)** - Fast bundler for development

## 📦 Installation

### **Prerequisites**

- Node.js 18.17 or later
- npm, yarn, or pnpm package manager
- Google Cloud Console account (for OAuth setup)

### **1. Clone the Repository**

```bash
git clone <repository-url>
cd social-dashboard
```

### **2. Install Dependencies**

```bash
# Using npm
npm install

# Using yarn
yarn install

# Using pnpm (recommended)
pnpm install
```

### **3. Environment Setup**

Copy the environment example file and configure your variables:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# API Configuration
NEXT_PUBLIC_BASE_URL=https://jsonplaceholder.typicode.com

# Auth.js Configuration
AUTH_SECRET=your-auth-secret-here
NEXTAUTH_URL=http://localhost:3000

# Google OAuth Configuration
GOOGLE_CLIENT_ID=your-google-client-id-here
GOOGLE_CLIENT_SECRET=your-google-client-secret-here
```

## 🔧 Environment Configuration

### **Google OAuth Setup**

1. **Create Google Cloud Project**

   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select an existing one
   - Enable the Google+ API

2. **Configure OAuth Consent Screen**

   - Go to "APIs & Services" > "OAuth consent screen"
   - Configure your application details
   - Add authorized domains

3. **Create OAuth 2.0 Credentials**

   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "OAuth 2.0 Client IDs"
   - Set application type to "Web application"
   - Add authorized redirect URIs:
     - `http://localhost:3000/api/auth/callback/google` (development)
     - `https://yourdomain.com/api/auth/callback/google` (production)

4. **Update Environment Variables**
   - Copy the Client ID to `GOOGLE_CLIENT_ID`
   - Copy the Client Secret to `GOOGLE_CLIENT_SECRET`

### **Generate AUTH_SECRET**

```bash
# Generate a secure random secret
openssl rand -base64 32
```

## 🚀 Development Commands

### **Start Development Server**

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

### **Build for Production**

```bash
npm run build
# or
yarn build
# or
pnpm build
```

### **Start Production Server**

```bash
npm start
# or
yarn start
# or
pnpm start
```

### **Code Quality**

```bash
# Run ESLint
npm run lint

# Run type checking
npm run type-check
```

## 📁 Project Structure

```
social-dashboard/
├── app/                          # Next.js App Router
│   ├── api/auth/[...nextauth]/   # Auth.js API routes
│   ├── auth/signin/              # Authentication pages
│   ├── posts/                    # Posts pages
│   │   ├── [id]/                 # Dynamic post detail pages
│   │   └── page.tsx              # Posts listing page
│   ├── users/                    # Users pages
│   │   ├── [id]/                 # Dynamic user detail pages
│   │   └── page.tsx              # Users listing page
│   ├── profile/                  # Protected profile page
│   ├── layout.tsx                # Root layout component
│   ├── page.tsx                  # Dashboard home page
│   └── globals.css               # Global styles
├── components/                   # Reusable UI components
│   ├── AuthProvider.tsx          # Authentication context provider
│   ├── AuthStatus.tsx            # Authentication status indicator
│   ├── Card.tsx                  # Card component system
│   ├── Layout.tsx                # Main layout wrapper
│   ├── LoadingSkeleton.tsx       # Loading state components
│   ├── Modal.tsx                 # Modal component system
│   ├── Navbar.tsx                # Navigation bar
│   ├── Sidebar.tsx               # Sidebar navigation
│   ├── SignInButton.tsx          # Authentication buttons
│   ├── SignOutButton.tsx         # Sign out functionality
│   └── StatCard.tsx              # Statistics display cards
├── hooks/                        # Custom React hooks
│   └── useFetch.ts               # Data fetching hook
├── auth.ts                       # Auth.js configuration
├── middleware.ts                 # Route protection middleware
├── tailwind.config.ts            # Tailwind CSS configuration
├── next.config.ts                # Next.js configuration
├── .env.example                  # Environment variables template
├── AUTHENTICATION.md             # Authentication setup guide
└── README.md                     # Project documentation
```

## 🎯 Key Features Deep Dive

### **Responsive Design System**

The application implements a comprehensive responsive design system:

- **Mobile-First Approach**: All components start with mobile styles and enhance for larger screens
- **Breakpoint Strategy**:
  - Mobile: 320px - 767px
  - Tablet: 768px - 1023px
  - Desktop: 1024px and above
- **Touch Targets**: Minimum 44px touch targets for optimal mobile interaction
- **Adaptive Layouts**: Components automatically adjust layout based on screen size

### **Authentication Flow**

Secure authentication powered by Auth.js v5:

1. **Sign-In Process**: Users click "Sign In" → Redirected to Google OAuth → Authenticated → Redirected to profile
2. **Session Management**: Persistent sessions with automatic token refresh
3. **Route Protection**: Middleware automatically protects sensitive routes
4. **Sign-Out**: Secure sign-out with session cleanup

### **Data Management**

Efficient data fetching and state management:

- **Custom useFetch Hook**: Centralized data fetching with loading, error, and success states
- **Error Handling**: Comprehensive error states with retry functionality
- **Loading States**: Professional skeleton loading components
- **Real-time Updates**: Live data synchronization with API endpoints

### **Performance Optimizations**

Built for speed and efficiency:

- **Next.js 15**: Latest performance optimizations and App Router
- **Turbopack**: Fast bundler for development
- **Image Optimization**: Automatic image optimization with Next.js Image component
- **Code Splitting**: Automatic code splitting for optimal loading
- **Lazy Loading**: Components and routes loaded on demand

## 🔐 Authentication Setup

For detailed authentication setup instructions, see [AUTHENTICATION.md](./AUTHENTICATION.md).

### **Quick Setup**

1. **Google Cloud Console**: Create OAuth 2.0 credentials
2. **Environment Variables**: Configure `.env` with your OAuth credentials
3. **Test Authentication**: Visit `/auth/signin` to test the flow

### **Protected Routes**

The following routes require authentication:

- `/profile` - User profile and account settings
- Any route matching `/users/:path*` (configurable in middleware)

## 🚀 Deployment Guide

### **Vercel (Recommended)**

1. **Connect Repository**

   ```bash
   # Push to GitHub/GitLab/Bitbucket
   git push origin main
   ```

2. **Deploy to Vercel**

   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Import your repository
   - Configure environment variables
   - Deploy

3. **Environment Variables**
   Set the following in Vercel dashboard:
   ```env
   AUTH_SECRET=your-production-auth-secret
   NEXTAUTH_URL=https://your-domain.vercel.app
   GOOGLE_CLIENT_ID=your-google-client-id
   GOOGLE_CLIENT_SECRET=your-google-client-secret
   NEXT_PUBLIC_BASE_URL=https://jsonplaceholder.typicode.com
   ```

### **Other Platforms**

The application can be deployed to any platform that supports Node.js:

- **Netlify**: Use `npm run build` and deploy the `out` folder
- **Railway**: Connect repository and set environment variables
- **DigitalOcean App Platform**: Use the web interface or doctl CLI
- **AWS Amplify**: Connect repository and configure build settings

### **Docker Deployment**

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🤝 Contributing Guidelines

### **Code Standards**

- **TypeScript**: All code must be written in TypeScript with proper type definitions
- **ESLint**: Follow the configured ESLint rules
- **Prettier**: Use Prettier for consistent code formatting
- **Component Structure**: Follow the established component patterns

### **Development Workflow**

1. **Fork the Repository**
2. **Create Feature Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Make Changes**: Implement your feature with tests
4. **Run Quality Checks**
   ```bash
   npm run lint
   npm run type-check
   npm run build
   ```
5. **Commit Changes**: Use conventional commit messages
6. **Create Pull Request**: Describe your changes and link any issues

### **Commit Message Convention**

```
type(scope): description

feat(auth): add Google OAuth integration
fix(ui): resolve mobile navigation issues
docs(readme): update installation instructions
style(components): improve button hover states
refactor(hooks): optimize useFetch performance
test(auth): add authentication flow tests
```

### **Pull Request Guidelines**

- **Clear Description**: Explain what changes were made and why
- **Screenshots**: Include before/after screenshots for UI changes
- **Testing**: Ensure all tests pass and add new tests for new features
- **Documentation**: Update documentation for any API or feature changes

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Next.js Team** - For the amazing React framework
- **Vercel** - For hosting and deployment platform
- **Auth.js Team** - For the comprehensive authentication solution
- **Tailwind CSS** - For the utility-first CSS framework
- **Framer Motion** - For beautiful animations and interactions
- **JSONPlaceholder** - For the fake REST API for testing

## 📞 Support

If you encounter any issues or have questions:

1. **Check Documentation**: Review this README and [AUTHENTICATION.md](./AUTHENTICATION.md)
2. **Search Issues**: Look through existing GitHub issues
3. **Create Issue**: Open a new issue with detailed information
4. **Community**: Join our community discussions

---

**Built with ❤️ using Next.js 15, TypeScript, and Tailwind CSS**
