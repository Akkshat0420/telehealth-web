// src/components/dashboard/AdminHeader.tsx
'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuGroup,
} from '@/components/ui/dropdown-menu';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Search,
  Bell,
  MessageSquare,
  Settings,
  LogOut,
  User,
  Shield,
  HelpCircle,
  Moon,
  Sun,
  Globe,
  Command,
  ChevronDown,
  Menu,
  X,
  Zap,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Calendar,
  Mail,
  Activity,
  TrendingUp,
  DollarSign,
  Users,
  Stethoscope,
  FileText,
  Star,
  Heart,
  ExternalLink,
  MoreVertical,
  ArrowUpRight,
  ChevronRight,
  Filter,
  Download,
  RefreshCw,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { format, formatDistanceToNow } from 'date-fns';
import { useToast } from '@/components/ui/use-toast';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'alert' | 'success' | 'info' | 'warning';
  read: boolean;
  timestamp: string;
  actionUrl?: string;
}

interface QuickAction {
  title: string;
  icon: any;
  href: string;
  description: string;
  shortcut?: string;
}

const notifications: Notification[] = [
  {
    id: '1',
    title: 'New Doctor Registration',
    message: 'Dr. Sarah Johnson has registered and is pending approval.',
    type: 'warning',
    read: false,
    timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
    actionUrl: '/admin/doctors?status=pending',
  },
  {
    id: '2',
    title: 'System Alert',
    message: 'Server load exceeded 80% threshold. Check system health.',
    type: 'alert',
    read: false,
    timestamp: new Date(Date.now() - 15 * 60000).toISOString(),
    actionUrl: '/admin/system',
  },
  {
    id: '3',
    title: 'Payment Received',
    message: 'Monthly revenue target achieved. $180,000 collected this month.',
    type: 'success',
    read: true,
    timestamp: new Date(Date.now() - 60 * 60000).toISOString(),
    actionUrl: '/admin/analytics/revenue',
  },
  {
    id: '4',
    title: 'New Patient Milestone',
    message: 'Platform reached 75,000 active patients!',
    type: 'info',
    read: true,
    timestamp: new Date(Date.now() - 120 * 60000).toISOString(),
  },
  {
    id: '5',
    title: 'Report Generated',
    message: 'Monthly analytics report is ready for download.',
    type: 'info',
    read: true,
    timestamp: new Date(Date.now() - 240 * 60000).toISOString(),
    actionUrl: '/admin/reports',
  },
];

const quickActions: QuickAction[] = [
  {
    title: 'View Doctors',
    icon: Stethoscope,
    href: '/admin/doctors',
    description: 'Manage doctor accounts',
    shortcut: '⌘D',
  },
  {
    title: 'View Patients',
    icon: Users,
    href: '/admin/patients',
    description: 'Manage patient records',
    shortcut: '⌘P',
  },
  {
    title: 'Analytics',
    icon: TrendingUp,
    href: '/admin/analytics',
    description: 'View platform analytics',
    shortcut: '⌘A',
  },
  {
    title: 'Settings',
    icon: Settings,
    href: '/admin/settings',
    description: 'Platform configuration',
    shortcut: '⌘S',
  },
];

export function AdminHeader() {
  const router = useRouter();
  const { toast } = useToast();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [notificationsList, setNotificationsList] = useState(notifications);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const unreadCount = notificationsList.filter((n) => !n.read).length;

  useEffect(() => {
    // Keyboard shortcut for search
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
        setTimeout(() => searchInputRef.current?.focus(), 100);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const markAsRead = (id: string) => {
    setNotificationsList((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotificationsList((prev) => prev.map((n) => ({ ...n, read: true })));
    toast({
      title: 'All notifications marked as read',
    });
  };

  const clearNotifications = () => {
    setNotificationsList([]);
    toast({
      title: 'Notifications cleared',
    });
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'alert':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case 'success':
        return <CheckCircle2 className="h-5 w-5 text-green-500" />;
      case 'warning':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      default:
        return <Activity className="h-5 w-5 text-blue-500" />;
    }
  };

  const handleRefresh = () => {
    toast({
      title: 'Refreshing data...',
    });
  };

  return (
    <header className="sticky top-0 z-30 h-16 border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="flex items-center justify-between h-full px-4 lg:px-6">
        {/* Left Section */}
        <div className="flex items-center space-x-4">
          {/* Mobile menu trigger */}
          <Button variant="ghost" size="icon" className="lg:hidden">
            <Menu className="h-5 w-5" />
          </Button>

          {/* Breadcrumb / Page Title */}
          <div className="hidden sm:block">
            <h2 className="text-lg font-semibold text-gray-900">
              Admin Panel
            </h2>
            <p className="text-xs text-gray-500">
              Manage your telehealth platform
            </p>
          </div>
        </div>

        {/* Center Section - Search */}
        <div className="hidden md:flex items-center flex-1 max-w-md mx-4">
          <div className="relative w-full">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <Input
              ref={searchInputRef}
              placeholder="Search anything... (⌘K)"
              className="pl-10 pr-4 bg-gray-50 border-gray-200 focus:bg-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onFocus={() => setIsSearchOpen(true)}
              onBlur={() => setTimeout(() => setIsSearchOpen(false), 200)}
            />
            <kbd className="absolute right-3 top-2.5 text-xs text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">
              ⌘K
            </kbd>

            {/* Search Results Dropdown */}
            <AnimatePresence>
              {isSearchOpen && searchTerm && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-full mt-2 w-full bg-white rounded-lg shadow-xl border z-50"
                >
                  <div className="p-2">
                    <p className="text-xs text-gray-500 px-3 py-2">
                      Quick Actions
                    </p>
                    {quickActions.map((action) => (
                      <Link
                        key={action.title}
                        href={action.href}
                        className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-center space-x-3">
                          <action.icon className="h-4 w-4 text-gray-400" />
                          <div>
                            <p className="text-sm font-medium">{action.title}</p>
                            <p className="text-xs text-gray-500">{action.description}</p>
                          </div>
                        </div>
                        <kbd className="text-xs text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">
                          {action.shortcut}
                        </kbd>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-2">
          {/* Refresh Button */}
          <TooltipWrapper title="Refresh data">
            <Button variant="ghost" size="icon" onClick={handleRefresh}>
              <RefreshCw className="h-4 w-4" />
            </Button>
          </TooltipWrapper>

          {/* Quick Actions */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <Zap className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>Quick Actions</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {quickActions.map((action) => (
                <DropdownMenuItem key={action.title} onClick={() => router.push(action.href)}>
                  <action.icon className="h-4 w-4 mr-2" />
                  <span>{action.title}</span>
                  <kbd className="ml-auto text-xs text-gray-400">{action.shortcut}</kbd>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Notifications */}
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-red-500 text-white text-xs">
                    {unreadCount}
                  </Badge>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-0" align="end">
              <div className="flex items-center justify-between p-4 border-b">
                <div>
                  <h4 className="font-semibold text-sm">Notifications</h4>
                  <p className="text-xs text-gray-500">{unreadCount} unread</p>
                </div>
                <div className="flex items-center space-x-1">
                  <Button variant="ghost" size="sm" onClick={markAllAsRead}>
                    Mark all read
                  </Button>
                  <Button variant="ghost" size="sm" onClick={clearNotifications}>
                    Clear
                  </Button>
                </div>
              </div>

              <ScrollArea className="h-80">
                {notificationsList.length === 0 ? (
                  <div className="text-center py-8">
                    <Bell className="h-12 w-12 mx-auto text-gray-300 mb-2" />
                    <p className="text-sm text-gray-500">No notifications</p>
                  </div>
                ) : (
                  <div className="divide-y">
                    {notificationsList.map((notification) => (
                      <div
                        key={notification.id}
                        className={cn(
                          'p-4 hover:bg-gray-50 transition-colors cursor-pointer',
                          !notification.read && 'bg-blue-50/50'
                        )}
                        onClick={() => {
                          markAsRead(notification.id);
                          if (notification.actionUrl) {
                            router.push(notification.actionUrl);
                          }
                        }}
                      >
                        <div className="flex items-start space-x-3">
                          {getNotificationIcon(notification.type)}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <p className="text-sm font-medium truncate">
                                {notification.title}
                              </p>
                              {!notification.read && (
                                <div className="h-2 w-2 rounded-full bg-blue-500 flex-shrink-0" />
                              )}
                            </div>
                            <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                              {notification.message}
                            </p>
                            <p className="text-xs text-gray-400 mt-1">
                              {formatDistanceToNow(new Date(notification.timestamp), {
                                addSuffix: true,
                              })}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </ScrollArea>

              <div className="p-4 border-t text-center">
                <Link
                  href="/admin/notifications"
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  View all notifications
                  <ArrowUpRight className="h-3 w-3 inline ml-1" />
                </Link>
              </div>
            </PopoverContent>
          </Popover>

          {/* Messages */}
          <TooltipWrapper title="Messages">
            <Button variant="ghost" size="icon" className="relative">
              <MessageSquare className="h-4 w-4" />
              <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-green-500 text-white text-xs">
                3
              </Badge>
            </Button>
          </TooltipWrapper>

          {/* Dark Mode Toggle */}
          <TooltipWrapper title={isDarkMode ? 'Light mode' : 'Dark mode'}>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsDarkMode(!isDarkMode)}
            >
              {isDarkMode ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>
          </TooltipWrapper>

          {/* Language */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <Globe className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>English (US)</DropdownMenuItem>
              <DropdownMenuItem>Spanish</DropdownMenuItem>
              <DropdownMenuItem>French</DropdownMenuItem>
              <DropdownMenuItem>German</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center space-x-2 px-2">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-purple-100 text-purple-600 text-xs">
                    AD
                  </AvatarFallback>
                </Avatar>
                <div className="hidden lg:block text-left">
                  <p className="text-sm font-medium">Admin User</p>
                  <p className="text-xs text-gray-500">Super Admin</p>
                </div>
                <ChevronDown className="h-4 w-4 text-gray-400 hidden lg:block" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem onClick={() => router.push('/admin/profile')}>
                  <User className="h-4 w-4 mr-2" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push('/admin/settings')}>
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push('/admin/security')}>
                  <Shield className="h-4 w-4 mr-2" />
                  Security
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => router.push('/help')}>
                <HelpCircle className="h-4 w-4 mr-2" />
                Help & Support
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-red-600"
                onClick={() => {
                  toast({
                    title: 'Logged out',
                    description: 'You have been successfully logged out.',
                  });
                  router.push('/login');
                }}
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}

// Tooltip Wrapper Component
function TooltipWrapper({
  children,
  title,
}: {
  children: React.ReactNode;
  title: string;
}) {
  return (
    <div className="relative group">
      {children}
      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
        {title}
      </div>
    </div>
  );
}