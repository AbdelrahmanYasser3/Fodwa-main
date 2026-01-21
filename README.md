<div align="center">

![FODWA Logo](public/Fodwa%20name%202%201.png)

**A Modern Multi-Platform Authentication & User Management System**

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=flat&logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com/)

</div>

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Key Components](#key-components)
- [Internationalization](#internationalization)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

**FODWA Connect** is a comprehensive authentication and user management platform built with modern web technologies. The application provides a seamless user experience with support for multiple authentication methods, internationalization, and a rich set of UI components.

The platform features advanced user registration with detailed profile management, location-based services with 200+ countries and major cities, job specializations across 12 career categories, and intelligent form validation.

---

## ✨ Features

### 🔐 Authentication & Authorization
- **Multi-method Login**: Email and phone number authentication
- **Comprehensive Registration**: Full profile creation with avatar and banner uploads
- **Password Recovery**: Complete forgot password flow with OTP verification
- **Session Management**: Remember me functionality and secure token handling

### 🌍 Global Coverage
- **200+ Countries**: Full country selector with searchable dropdown
- **Major Cities Database**: Dynamic city selection based on country
- **International Phone Numbers**: Support for all country dial codes with SVG flag icons
- **Multi-language Support**: English and Arabic (RTL) with i18next

### 👤 Profile Management
- **Rich User Profiles**: Personal information, contact details, and location
- **Professional Details**: Job type and specialization selection (200+ options)
- **Skills Management**: Tag-based skills input system
- **Business Information**: Tax numbers, business sectors, and service offerings
- **Media Uploads**: Profile avatar and cover banner with preview

### 🎨 User Interface
- **Modern Design**: Clean, responsive interface built with shadcn/ui
- **Dark Mode Ready**: Theme system for light/dark modes
- **Accessible**: WCAG compliant components with keyboard navigation
- **Responsive**: Mobile-first design that works on all devices
- **Animated**: Smooth transitions and micro-interactions

### 🔧 Developer Experience
- **TypeScript**: Full type safety and IntelliSense support
- **Component Library**: Reusable UI components with shadcn/ui
- **State Management**: React hooks and context for efficient state handling
- **Form Validation**: React Hook Form with Zod schema validation
- **Code Quality**: ESLint configuration for consistent code style

---

## 🛠 Tech Stack

### Core Technologies
- **[React 18.3](https://reactjs.org/)** - UI library with latest features
- **[TypeScript 5.6](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Vite 6.0](https://vitejs.dev/)** - Next-generation frontend tooling
- **[Tailwind CSS 4.0](https://tailwindcss.com/)** - Utility-first CSS framework

### UI Components & Design
- **[shadcn/ui](https://ui.shadcn.com/)** - Re-usable component library
- **[Radix UI](https://www.radix-ui.com/)** - Unstyled, accessible components
- **[Lucide React](https://lucide.dev/)** - Beautiful & consistent icons
- **[React Country Flag](https://www.npmjs.com/package/react-country-flag)** - SVG country flags

### Form Management
- **[React Hook Form](https://react-hook-form.com/)** - Performant form handling
- **[Zod](https://zod.dev/)** - TypeScript-first schema validation
- **[@hookform/resolvers](https://github.com/react-hook-form/resolvers)** - Form validation resolvers

### Internationalization
- **[i18next](https://www.i18next.com/)** - Internationalization framework
- **[react-i18next](https://react.i18next.com/)** - React bindings for i18next

### State & Data Management
- **[TanStack Query](https://tanstack.com/query)** - Powerful async state management
- **[React Router DOM](https://reactrouter.com/)** - Client-side routing

### Utilities
- **[date-fns](https://date-fns.org/)** - Modern date utility library
- **[clsx](https://github.com/lukeed/clsx)** - Conditional className utility
- **[class-variance-authority](https://cva.style/)** - Component variants

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.x or higher
- **npm** 9.x or higher (or **yarn** / **pnpm** / **bun**)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/A-Hemeda/Fodwa.git
   cd fodwa-connect
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:5173
   ```

### Build for Production

```bash
# Production build
npm run build

# Preview production build
npm run preview
```

### Development Builds

```bash
# Development mode build (with source maps)
npm run build:dev
```

---

## 📁 Project Structure

```
fodwa-connect/
├── public/                    # Static assets
│   ├── robots.txt
│   └── *.png, *.svg          # Images and icons
├── src/
│   ├── components/           # React components
│   │   ├── auth/            # Authentication components
│   │   │   ├── AuthLayout.tsx
│   │   │   ├── AuthTabs.tsx
│   │   │   ├── SignUpModal.tsx
│   │   │   └── ...
│   │   ├── ui/              # Reusable UI components
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── phone-input.tsx
│   │   │   └── ...
│   │   └── NavLink.tsx
│   ├── hooks/               # Custom React hooks
│   │   ├── use-mobile.tsx
│   │   └── use-toast.ts
│   ├── i18n/                # Internationalization
│   │   ├── config.ts
│   │   └── locales/
│   │       ├── en.json
│   │       └── ar.json
│   ├── lib/                 # Utilities & data
│   │   ├── utils.ts
│   │   ├── countries.ts     # 200+ countries data
│   │   ├── cities.ts        # Cities by country
│   │   └── jobs.ts          # Job types & specializations
│   ├── pages/               # Page components
│   │   ├── Login.tsx
│   │   ├── SignUp.tsx
│   │   ├── ProfileSettings.tsx
│   │   └── ...
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
├── components.json          # shadcn/ui config
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite configuration
└── package.json             # Dependencies & scripts
```

---

## 🔑 Key Components

### Authentication System
- **AuthLayout**: Responsive authentication page wrapper
- **AuthTabs**: Email/Phone login switcher
- **SignUpModal**: Comprehensive user registration modal
- **ForgotPasswordModal**: Password recovery flow
- **OTPVerificationModal**: SMS/Email OTP verification
- **ResetPasswordModal**: New password setup

### Form Components
- **PhoneInput**: International phone number input with country selector
- **Custom Selects**: Searchable dropdowns for countries, cities, jobs, and specializations
- **File Uploads**: Avatar and banner image upload with preview

### Profile Management
- **ProfileSettings**: Complete profile editing interface
- **Account Management**: Personal information, contact details, location
- **Professional Information**: Job type, specialization, skills
- **Business Details**: Tax information, business sectors

---

## 🌐 Internationalization

The application supports multiple languages with full RTL (Right-to-Left) support:

- **English (en)** - Default language
- **Arabic (ar)** - Full RTL support

### Adding a New Language

1. Create a new locale file in `src/i18n/locales/`
2. Add translations following the structure in `en.json`
3. Register the language in `src/i18n/config.ts`

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Style

- Follow the existing code style
- Use TypeScript for type safety
- Write meaningful commit messages
- Add comments for complex logic
- Test your changes thoroughly

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 👥 Authors

- **Ahmed Hemeda** - [@A-Hemeda](https://github.com/A-Hemeda)

---

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for the beautiful component library
- [Radix UI](https://www.radix-ui.com/) for accessible primitives
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- All contributors and supporters of this project

---

<div align="center">

**[⬆ back to top](#fodwa-connect)**

Made with ❤️ by the FODWA team

</div>
