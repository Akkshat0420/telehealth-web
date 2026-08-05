// src/components/dashboard/AdminSidebar.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import {
  LayoutDashboard,
  Users,
  Stethoscope,
  Calendar,
  FileText,
  Settings,
  BarChart3,
  Shield,
  Bell,
  Activity,
  DollarSign,
  MessageSquare,
  HelpCircle,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Star,
  TrendingUp,
  Globe,
  Database,
  Zap,
  AlertTriangle,
  UserCheck,
  Building2,
  ClipboardList,
  PieChart,
  Mail,
  Monitor,
  Lock,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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
    href: '/admin/dashboard',
    icon: LayoutDashboard,
  },
  {
    title: 'Doctors',
    href: '/admin/doctors',
    icon: Stethoscope,
    badge: 23,
    badgeColor: 'bg-yellow-500',
    children: [
      {
        title: 'All Doctors',
        href: '/admin/doctors',
        icon: Users,
      },
      {
        title: 'Pending Approval',
        href: '/admin/doctors?status=pending',
        icon: AlertTriangle,
        badge: 12,
      },
      {
        title: 'Verified',
        href: '/admin/doctors?status=verified',
        icon: UserCheck,
      },
    ],
  },
  {
    title: 'Patients',
    href: '/admin/patients',
    icon: Users,
    children: [
      {
        title: 'All Patients',
        href: '/admin/patients',
        icon: Users,
      },
      {
        title: 'Active',
        href: '/admin/patients?status=active',
        icon: Activity,
      },
      {
        title: 'Blocked',
        href: '/admin/patients?status=blocked',
        icon: Shield,
      },
    ],
  },
  {
    title: 'Appointments',
    href: '/admin/appointments',
    icon: Calendar,
    badge: 156,
  },
  {
    title: 'Analytics',
    href: '/admin/analytics',
    icon: BarChart3,
    children: [
      {
        title: 'Overview',
        href: '/admin/analytics',
        icon: PieChart,
      },
      {
        title: 'Revenue',
        href: '/admin/analytics/revenue',
        icon: DollarSign,
      },
      {
        title: 'Users',
        href: '/admin/analytics/users',
        icon: TrendingUp,
      },
    ],
  },
];

const secondaryNavItems: NavItem[] = [
  {
    title: 'Notifications',
    href: '/admin/notifications',
    icon: Bell,
    badge: 5,
    badgeColor: 'bg-red-500',
  },
  {
    title: 'Reports',
    href: '/admin/reports',
    icon: FileText,
  },
  {
    title: 'Messages',
    href: '/admin/messages',
    icon: MessageSquare,
    badge: 8,
  },
  {
    title: 'Audit Logs',
    href: '/admin/audit-logs',
    icon: Database,
  },
  {
    title: 'System Health',
    href: '/admin/system',
    icon: Monitor,
  },
];

const settingsNavItems: NavItem[] = [
  {
    title: 'Settings',
    href: '/admin/settings',
    icon: Settings,
  },
  {
    title: 'Security',
    href: '/admin/security',
    icon: Lock,
  },
  {
    title: 'Help & Support',
    href: '/admin/help',
    icon: HelpCircle,
  },
];

export function AdminSidebar() {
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
    if (href === '/admin/dashboard') {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  const isChildActive = (children?: NavItem[]) => {
    if (!children) return false;
    return children.some((child) => pathname === child.href);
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
                      pathname === child.href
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
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b">
          {!isCollapsed && (
            <Link href="/admin/dashboard" className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <div>
                <span className="font-bold text-lg">Admin</span>
                <span className="text-xs text-gray-500 block -mt-1">Panel</span>
              </div>
            </Link>
          )}
          {isCollapsed && (
            <div className="mx-auto">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                <Shield className="h-5 w-5 text-white" />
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

        {/* Navigation */}
        <ScrollArea className="h-[calc(100vh-12rem)] px-3 py-4">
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
                Management
              </p>
            )}
            {secondaryNavItems.map((item) => (
              <NavItemComponent key={item.title} item={item} />
            ))}
          </div>

          <Separator className="my-4" />

          {/* Settings Navigation */}
          <div className="space-y-1">
            {!isCollapsed && (
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mb-2">
                System
              </p>
            )}
            {settingsNavItems.map((item) => (
              <NavItemComponent key={item.title} item={item} />
            ))}
          </div>
        </ScrollArea>

        {/* User Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t bg-white">
          <div className={cn('flex items-center', isCollapsed ? 'justify-center' : 'justify-between')}>
            <div className="flex items-center space-x-3">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-purple-100 text-purple-600 text-xs">
                  AD
                </AvatarFallback>
              </Avatar>
              {!isCollapsed && (
                <div>
                  <p className="text-sm font-medium">Admin User</p>
                  <p className="text-xs text-gray-500">Super Admin</p>
                </div>
              )}
            </div>
            {!isCollapsed && (
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" className="text-gray-400 hover:text-red-600">
                      <LogOut className="h-4 w-4" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Logout</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}