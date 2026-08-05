// src/components/dashboard/DoctorSidebar.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import {
  LayoutDashboard,
  Calendar,
  Users,
  Clock,
  FileText,
  MessageSquare,
  Bell,
  Settings,
  HelpCircle,
  LogOut,
  Stethoscope,
  Activity,
  TrendingUp,
  DollarSign,
  Star,
  Award,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Video,
  Pill,
  ClipboardList,
  BarChart3,
  Heart,
  Shield,
  UserCheck,
  BookOpen,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface NavItem {
  title: string;
  href: string;
  icon: any;
  badge?: number;
  badgeColor?: string;
  children?: NavItem[];
  disabled?: boolean;
}

const mainNavItems: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/doctor/dashboard',
    icon: LayoutDashboard,
  },
  {
    title: 'Appointments',
    href: '/doctor/appointments',
    icon: Calendar,
    badge: 8,
    badgeColor: 'bg-blue-500',
    children: [
      {
        title: 'Upcoming',
        href: '/doctor/appointments?filter=upcoming',
        icon: Clock,
        badge: 5,
      },
      {
        title: 'Pending',
        href: '/doctor/appointments?filter=pending',
        icon: Clock,
        badge: 3,
      },
      {
        title: 'Completed',
        href: '/doctor/appointments?filter=completed',
        icon: CheckCircle2,
      },
      {
        title: 'Cancelled',
        href: '/doctor/appointments?filter=cancelled',
        icon: X,
      },
    ],
  },
  {
    title: 'My Patients',
    href: '/doctor/patients',
    icon: Users,
    badge: 256,
  },
  {
    title: 'Availability',
    href: '/doctor/availability',
    icon: Clock,
  },
  {
    title: 'Consultations',
    href: '/doctor/consultations',
    icon: Video,
    badge: 2,
    badgeColor: 'bg-green-500',
  },
  {
    title: 'Prescriptions',
    href: '/doctor/prescriptions',
    icon: Pill,
  },
  {
    title: 'Clinical Notes',
    href: '/doctor/notes',
    icon: ClipboardList,
  },
  {
    title: 'Messages',
    href: '/doctor/messages',
    icon: MessageSquare,
    badge: 5,
    badgeColor: 'bg-orange-500',
  },
  {
    title: 'Analytics',
    href: '/doctor/analytics',
    icon: BarChart3,
  },
];

const secondaryNavItems: NavItem[] = [
  {
    title: 'Notifications',
    href: '/doctor/notifications',
    icon: Bell,
    badge: 3,
    badgeColor: 'bg-red-500',
  },
  {
    title: 'Resources',
    href: '/doctor/resources',
    icon: BookOpen,
  },
  {
    title: 'Profile',
    href: '/doctor/profile',
    icon: Award,
  },
  {
    title: 'Settings',
    href: '/doctor/settings',
    icon: Settings,
  },
  {
    title: 'Help & Support',
    href: '/doctor/help',
    icon: HelpCircle,
  },
];

// Need to import CheckCircle2
import { CheckCircle2 } from 'lucide-react';

export function DoctorSidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const toggleExpand = (title: string) => {
    setExpandedItems((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title]
    );
  };

  const isActive = (href: string) => {
    if (href === '/doctor/dashboard') {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  const isChildActive = (children?: NavItem[]) => {
    if (!children) return false;
    return children.some((child) => pathname === child.href || pathname.startsWith(child.href + '/'));
  };

  const NavItemComponent = ({ item, depth = 0 }: { item: NavItem; depth?: number }) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems.includes(item.title);
    const active = isActive(item.href);
    const childActive = isChildActive(item.children);

    if (item.disabled) {
      return (
        <div className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-400 cursor-not-allowed opacity-50">
          <item.icon className="h-5 w-5 flex-shrink-0" />
          {!isCollapsed && <span className="text-sm font-medium">{item.title}</span>}
        </div>
      );
    }

    return (
      <div>
        {hasChildren ? (
          <button
            onClick={() => toggleExpand(item.title)}
            className={cn(
              'w-full flex items-center justify-between px-3 py-2 rounded-lg transition-colors',
              (active || childActive)
                ? 'bg-blue-50 text-blue-700'
                : 'text-gray-700 hover:bg-gray-100'
            )}
          >
            <div className="flex items-center space-x-3">
              <item.icon className="h-5 w-5 flex-shrink-0" />
              {!isCollapsed && (
                <>
                  <span className="text-sm font-medium">{item.title}</span>
                  {item.badge && (
                    <Badge className={cn('text-xs', item.badgeColor || 'bg-blue-500')}>
                      {item.badge}
                    </Badge>
                  )}
                </>
              )}
            </div>
            {!isCollapsed && hasChildren && (
              <ChevronRight
                className={cn(
                  'h-4 w-4 transition-transform',
                  isExpanded && 'rotate-90'
                )}
              />
            )}
          </button>
        ) : (
          <Link href={item.href}>
            <div
              className={cn(
                'flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors',
                active
                  ? 'bg-blue-50 text-blue-700 font-medium'
                  : 'text-gray-700 hover:bg-gray-100'
              )}
            >
              <item.icon className="h-5 w-5 flex-shrink-0" />
              {!isCollapsed && (
                <>
                  <span className="text-sm">{item.title}</span>
                  {item.badge && (
                    <Badge className={cn('text-xs ml-auto', item.badgeColor || 'bg-blue-500')}>
                      {item.badge}
                    </Badge>
                  )}
                </>
              )}
              {isCollapsed && item.badge && (
                <Badge className="absolute top-0 right-0 h-4 w-4 flex items-center justify-center p-0 text-xs bg-red-500">
                  {item.badge}
                </Badge>
              )}
            </div>
          </Link>
        )}

        {/* Children */}
        <AnimatePresence>
          {hasChildren && isExpanded && !isCollapsed && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="ml-6 mt-1 space-y-1"
            >
              {item.children!.map((child) => (
                <Link key={child.href} href={child.href}>
                  <div
                    className={cn(
                      'flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors text-sm',
                      pathname === child.href || pathname.startsWith(child.href + '/')
                        ? 'bg-blue-50 text-blue-700 font-medium'
                        : 'text-gray-600 hover:bg-gray-100'
                    )}
                  >
                    <child.icon className="h-4 w-4 flex-shrink-0" />
                    <span>{child.title}</span>
                    {child.badge && (
                      <Badge className={cn('text-xs ml-auto', child.badgeColor || 'bg-red-500')}>
                        {child.badge}
                      </Badge>
                    )}
                  </div>
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setIsMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile toggle button */}
      <Button
        variant="outline"
        size="icon"
        className="fixed top-4 left-4 z-50 lg:hidden"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        {isMobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      </Button>

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed top-0 left-0 z-40 h-screen bg-white border-r transition-all duration-300',
          isCollapsed ? 'w-20' : 'w-64',
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Logo & Brand */}
        <div className="h-16 flex items-center justify-between px-4 border-b">
          {!isCollapsed && (
            <Link href="/doctor/dashboard" className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-green-600 flex items-center justify-center">
                <Stethoscope className="h-5 w-5 text-white" />
              </div>
              <div>
                <span className="font-bold text-lg">TeleHealth</span>
                <span className="text-xs text-blue-600 block -mt-1">Doctor Portal</span>
              </div>
            </Link>
          )}
          {isCollapsed && (
            <div className="mx-auto">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-green-600 flex items-center justify-center">
                <Stethoscope className="h-5 w-5 text-white" />
              </div>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="hidden lg:flex"
            onClick={() => setIsCollapsed(!isCollapsed)}
          >
            {isCollapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </Button>
        </div>

        {/* Doctor Profile Summary */}
        {!isCollapsed && (
          <div className="p-4 border-b bg-gradient-to-r from-blue-50 to-green-50">
            <div className="flex items-center space-x-3 mb-3">
              <Avatar className="h-10 w-10 ring-2 ring-white">
                <AvatarFallback className="bg-blue-100 text-blue-600">DS</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium text-sm">Dr. Sarah Johnson</p>
                <p className="text-xs text-gray-600">Cardiologist</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-600">Profile Completeness</span>
                <span className="font-medium text-green-600">85%</span>
              </div>
              <Progress value={85} className="h-1.5" />
            </div>
            <div className="flex items-center justify-between mt-3 text-xs">
              <div className="flex items-center space-x-1">
                <Star className="h-3 w-3 text-yellow-500 fill-current" />
                <span className="font-medium">4.9</span>
                <span className="text-gray-500">(234)</span>
              </div>
              <div className="flex items-center space-x-1">
                <Activity className="h-3 w-3 text-green-500" />
                <span className="text-green-600 font-medium">Available</span>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <ScrollArea className="h-[calc(100vh-20rem)] px-3 py-4">
          {/* Main Navigation */}
          <div className="space-y-1">
            {!isCollapsed && (
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mb-2">
                Main Menu
              </p>
            )}
            {mainNavItems.map((item) => (
              <NavItemComponent key={item.title} item={item} />
            ))}
          </div>

          <Separator className="my-4" />

          {/* Secondary Navigation */}
          <div className="space-y-1">
            {!isCollapsed && (
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mb-2">
                Account
              </p>
            )}
            {secondaryNavItems.map((item) => (
              <NavItemComponent key={item.title} item={item} />
            ))}
          </div>
        </ScrollArea>

        {/* Today's Stats */}
        {!isCollapsed && (
          <div className="absolute bottom-16 left-0 right-0 p-4 border-t bg-gray-50">
            <div className="grid grid-cols-2 gap-2">
              <div className="text-center p-2 bg-white rounded-lg border">
                <p className="text-lg font-bold text-blue-600">8</p>
                <p className="text-xs text-gray-500">Today's</p>
              </div>
              <div className="text-center p-2 bg-white rounded-lg border">
                <p className="text-lg font-bold text-green-600">$1.2K</p>
                <p className="text-xs text-gray-500">Revenue</p>
              </div>
            </div>
          </div>
        )}

        {/* Logout Button */}
        <div className="absolute bottom-0 left-0 right-0 p-3 border-t bg-white">
          <button
            className={cn(
              'flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors w-full',
              isCollapsed && 'justify-center'
            )}
          >
            <LogOut className="h-5 w-5 flex-shrink-0" />
            {!isCollapsed && <span className="text-sm font-medium">Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
}