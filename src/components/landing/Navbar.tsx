// src/components/landing/Navbar.tsx
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import {
  Menu,
  X,
  ChevronDown,
  Stethoscope,
  Video,
  Shield,
  Heart,
  Star,
  Phone,
  Mail,
} from 'lucide-react';

export function Navbar() {
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogin = () => {
    router.push('/login');
  };

  const handleRegister = () => {
    router.push('/register');
  };

  const navLinks = [
    {
      title: 'For Patients',
      items: [
        {
          title: 'Find Doctors',
          description: 'Search and book appointments with top doctors',
          href: '/patient/doctors',
          icon: Stethoscope,
        },
        {
          title: 'Video Consultation',
          description: 'Connect with doctors through secure video calls',
          href: '/features/video-consultation',
          icon: Video,
        },
        {
          title: 'Medical Records',
          description: 'Access and manage your health records',
          href: '/features/medical-records',
          icon: Shield,
        },
        {
          title: 'Health Tips',
          description: 'Get personalized health and wellness advice',
          href: '/blog',
          icon: Heart,
        },
      ],
    },
    {
      title: 'For Doctors',
      items: [
        {
          title: 'Join as Doctor',
          description: 'Start your online practice with us',
          href: '/register',
          icon: Stethoscope,
        },
        {
          title: 'Doctor Dashboard',
          description: 'Manage appointments and patients efficiently',
          href: '/doctor/dashboard',
          icon: Star,
        },
        {
          title: 'Practice Growth',
          description: 'Expand your reach and grow your practice',
          href: '/features/practice-growth',
          icon: Heart,
        },
      ],
    },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b'
          : 'bg-transparent'
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="relative">
              <div className="h-10 w-10 rounded-xl bg-linear-to-br from-blue-600 to-blue-700 flex items-center justify-center shadow-lg">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 h-4 w-4 bg-green-400 rounded-full border-2 border-white animate-pulse" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold bg-linear-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                TeleHealth
              </h1>
              <p className="text-xs text-gray-600 -mt-1 font-medium">Pro</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            <NavigationMenu>
              <NavigationMenuList>
                {navLinks.map((section) => (
                  <NavigationMenuItem key={section.title}>
                    <NavigationMenuTrigger className="h-10 px-3 text-sm font-medium text-gray-700 hover:text-blue-600">
                      {section.title}
                      <ChevronDown className="ml-1 h-4 w-4" />
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="grid w-100 gap-3 p-4 md:w-125 md:grid-cols-2 lg:w-150">
                        {section.items.map((item) => (
                          <li key={item.title}>
                            <NavigationMenuLink asChild>
                              <Link
                                href={item.href}
                                className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-blue-50 hover:text-blue-600"
                              >
                                <div className="flex items-center space-x-2">
                                  <item.icon className="h-5 w-5" />
                                  <div className="text-sm font-medium leading-none">
                                    {item.title}
                                  </div>
                                </div>
                                <p className="line-clamp-2 text-sm leading-snug text-gray-500 mt-2">
                                  {item.description}
                                </p>
                              </Link>
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                ))}

                <NavigationMenuItem>
                  <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                    <Link href="/how-it-works">How It Works</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                    <Link href="/pricing">Pricing</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                    <Link href="/blog">Blog</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center space-x-3">
            <Link href="/login">
              <Button variant="ghost" className="text-gray-700 hover:text-blue-600">
                Sign In
              </Button>
            </Link>
            <Link href="/register">
              <Button className="bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200">
                Get Started Free
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  {isMobileMenuOpen ? (
                    <X className="h-6 w-6" />
                  ) : (
                    <Menu className="h-6 w-6" />
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <SheetHeader>
                  <SheetTitle>
                    <Link href="/" className="flex items-center space-x-2">
                      <Heart className="h-6 w-6 text-blue-600" />
                      <span className="text-xl font-bold">TeleHealth Pro</span>
                    </Link>
                  </SheetTitle>
                  <SheetDescription>
                    Your health, our priority
                  </SheetDescription>
                </SheetHeader>

                <div className="mt-8 space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-sm font-semibold text-gray-500 uppercase">
                      For Patients
                    </h3>
                    {[
                      { name: 'Find Doctors', href: '/patient/doctors' },
                      { name: 'Book Appointment', href: '/patient/appointments' },
                      { name: 'Video Consultation', href: '/features/video-consultation' },
                      { name: 'Medical Records', href: '/features/medical-records' },
                    ].map((link) => (
                      <Link
                        key={link.name}
                        href={link.href}
                        className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-sm font-semibold text-gray-500 uppercase">
                      For Doctors
                    </h3>
                    {[
                      { name: 'Join as Doctor', href: '/register' },
                      { name: 'Doctor Dashboard', href: '/doctor/dashboard' },
                      { name: 'Practice Growth', href: '/features/practice-growth' },
                    ].map((link) => (
                      <Link
                        key={link.name}
                        href={link.href}
                        className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-sm font-semibold text-gray-500 uppercase">
                      Company
                    </h3>
                    {[
                      { name: 'About Us', href: '/about' },
                      { name: 'Blog', href: '/blog' },
                      { name: 'Contact', href: '/contact' },
                      { name: 'FAQ', href: '/faq' },
                    ].map((link) => (
                      <Link
                        key={link.name}
                        href={link.href}
                        className="block px-3 py-2 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>

                  <div className="pt-4 space-y-2 border-t">
                    <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>
                      <Button variant="outline" className="w-full">
                        Sign In
                      </Button>
                    </Link>
                    <Link href="/register" onClick={() => setIsMobileMenuOpen(false)}>
                      <Button className="w-full bg-blue-600 hover:bg-blue-700">
                        Get Started Free
                      </Button>
                    </Link>
                  </div>

                  <div className="pt-4">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Phone className="h-4 w-4" />
                      <span>+1 (555) 123-4567</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600 mt-2">
                      <Mail className="h-4 w-4" />
                      <span>support@telehealthpro.com</span>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}