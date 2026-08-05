// src/components/dashboard/DoctorHeader.tsx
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
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import {
  Search,
  Bell,
  MessageSquare,
  Settings,
  LogOut,
  User,
  HelpCircle,
  Moon,
  Sun,
  ChevronDown,
  Menu,
  Video,
  Clock,
  Calendar,
  Activity,
  Star,
  Award,
  TrendingUp,
  DollarSign,
  Users,
  FileText,
  Pill,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ExternalLink,
  RefreshCw,
  Zap,
  Stethoscope,
  Heart,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { format, formatDistanceToNow, isToday, isTomorrow } from 'date-fns';
import { useToast } from '@/components/ui/use-toast';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'appointment' | 'patient' | 'system' | 'message' | 'prescription';
  read: boolean;
  timestamp: string;
  actionUrl?: string;
  priority?: 'high' | 'medium' | 'low';
}

interface QuickAction {
  title: string;
  icon: any;
  href: string;
  description: string;
  shortcut?: string;
  color?: string;
}

const notifications: Notification[] = [
  {
    id: '1',
    title: 'Appointment Starting Soon',
    message: 'Your consultation with John Smith starts in 15 minutes.',
    type: 'appointment',
    read: false,
    timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
    actionUrl: '/consultation/room-123',
    priority: 'high',
  },
  {
    id: '2',
    title: 'New Appointment Request',
    message: 'Emma Wilson requested an appointment for tomorrow at 2:00 PM.',
    type: 'appointment',
    read: false,
    timestamp: new Date(Date.now() - 15 * 60000).toISOString(),
    actionUrl: '/doctor/appointments?filter=pending',
    priority: 'high',
  },
  {
    id: '3',
    title: 'Prescription Renewal',
    message: 'Patient Michael Brown needs a prescription renewal.',
    type: 'prescription',
    read: false,
    timestamp: new Date(Date.now() - 30 * 60000).toISOString(),
    actionUrl: '/doctor/prescriptions',
    priority: 'medium',
  },
  {
    id: '4',
    title: 'New Patient Message',
    message: 'Sarah Davis sent you a message about her test results.',
    type: 'message',
    read: true,
    timestamp: new Date(Date.now() - 60 * 60000).toISOString(),
    actionUrl: '/doctor/messages',
    priority: 'medium',
  },
  {
    id: '5',
    title: 'Weekly Report Ready',
    message: 'Your weekly performance report is now available.',
    type: 'system',
    read: true,
    timestamp: new Date(Date.now() - 120 * 60000).toISOString(),
    actionUrl: '/doctor/analytics',
    priority: 'low',
  },
  {
    id: '6',
    title: 'Profile Update Required',
    message: 'Please update your availability for next week.',
    type: 'system',
    read: true,
    timestamp: new Date(Date.now() - 240 * 60000).toISOString(),
    actionUrl: '/doctor/availability',
    priority: 'low',
  },
];

const quickActions: QuickAction[] = [
  {
    title: 'Start Consultation',
    icon: Video,
    href: '/doctor/appointments',
    description: 'Join upcoming appointment',
    shortcut: '⌘J',
    color: 'text-green-600',
  },
  {
    title: 'View Schedule',
    icon: Calendar,
    href: '/doctor/appointments',
    description: "Today's appointments",
    shortcut: '⌘S',
    color: 'text-blue-600',
  },
  {
    title: 'Write Prescription',
    icon: Pill,
    href: '/doctor/prescriptions/new',
    description: 'Create new prescription',
    shortcut: '⌘P',
    color: 'text-purple-600',
  },
  {
    title: 'Patient Records',
    icon: Users,
    href: '/doctor/patients',
    description: 'Search patient history',
    shortcut: '⌘R',
    color: 'text-orange-600',
  },
];

export function DoctorHeader() {
  const router = useRouter();
  const { toast } = useToast();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isAvailable, setIsAvailable] = useState(true);
  const [notificationsList, setNotificationsList] = useState(notifications);
  const [onlineStatus, setOnlineStatus] = useState<'online' | 'away' | 'busy'>('online');
  const searchInputRef = useRef<HTMLInputElement>(null);

  const unreadCount = notificationsList.filter((n) => !n.read).length;
  const highPriorityCount = notificationsList.filter((n) => !n.read && n.priority === 'high').length;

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

  const handleToggleAvailability = () => {
    setIsAvailable(!isAvailable);
    toast({
      title: isAvailable ? 'You are now offline' : 'You are now available',
      description: isAvailable
        ? 'Patients cannot book new appointments'
        : 'Patients can now book appointments',
    });
  };

  const handleRefresh = () => {
    toast({
      title: 'Refreshing data...',
    });
  };

  const getNotificationIcon = (type: string, priority?: string) => {
    const iconClass = cn(
      'h-5 w-5',
      priority === 'high' && 'animate-pulse'
    );

    switch (type) {
      case 'appointment':
        return <Calendar className={cn(iconClass, 'text-blue-500')} />;
      case 'patient':
        return <Users className={cn(iconClass, 'text-green-500')} />;
      case 'message':
        return <MessageSquare className={cn(iconClass, 'text-purple-500')} />;
      case 'prescription':
        return <Pill className={cn(iconClass, 'text-orange-500')} />;
      case 'system':
        return <Activity className={cn(iconClass, 'text-gray-500')} />;
      default:
        return <Bell className={cn(iconClass, 'text-gray-500')} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
        return 'bg-green-500';
      case 'away':
        return 'bg-yellow-500';
      case 'busy':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'online':
        return 'Online';
      case 'away':
        return 'Away';
      case 'busy':
        return 'In Consultation';
      default:
        return 'Offline';
    }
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

          {/* Online Status Indicator */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="flex items-center space-x-2">
                <div className="relative">
                  <div className={cn('h-3 w-3 rounded-full', getStatusColor(onlineStatus))} />
                  {onlineStatus === 'online' && (
                    <div className="absolute inset-0 h-3 w-3 rounded-full bg-green-500 animate-ping opacity-75" />
                  )}
                </div>
                <span className="text-sm font-medium hidden sm:block">
                  {getStatusText(onlineStatus)}
                </span>
                <ChevronDown className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem onClick={() => setOnlineStatus('online')}>
                <div className="flex items-center space-x-2">
                  <div className="h-2 w-2 rounded-full bg-green-500" />
                  <span>Online</span>
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setOnlineStatus('away')}>
                <div className="flex items-center space-x-2">
                  <div className="h-2 w-2 rounded-full bg-yellow-500" />
                  <span>Away</span>
                </div>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setOnlineStatus('busy')}>
                <div className="flex items-center space-x-2">
                  <div className="h-2 w-2 rounded-full bg-red-500" />
                  <span>In Consultation</span>
                </div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Quick Stats - Today */}
          <div className="hidden md:flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-1">
              <Calendar className="h-4 w-4 text-gray-400" />
              <span className="font-medium">8</span>
              <span className="text-gray-500">today</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4 text-gray-400" />
              <span className="font-medium">3</span>
              <span className="text-gray-500">pending</span>
            </div>
            <div className="flex items-center space-x-1">
              <DollarSign className="h-4 w-4 text-gray-400" />
              <span className="font-medium">$1.2K</span>
              <span className="text-gray-500">earned</span>
            </div>
          </div>
        </div>

        {/* Center Section - Search */}
        <div className="hidden lg:flex items-center flex-1 max-w-md mx-4">
          <div className="relative w-full">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <Input
              ref={searchInputRef}
              placeholder="Search patients, appointments... (⌘K)"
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
                          <action.icon className={cn('h-4 w-4', action.color || 'text-gray-400')} />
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

          {/* Quick Actions Dropdown */}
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
                <DropdownMenuItem
                  key={action.title}
                  onClick={() => router.push(action.href)}
                >
                  <action.icon className={cn('h-4 w-4 mr-2', action.color || 'text-gray-400')} />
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
            <PopoverContent className="w-96 p-0" align="end">
              <div className="flex items-center justify-between p-4 border-b">
                <div>
                  <h4 className="font-semibold text-sm">Notifications</h4>
                  <p className="text-xs text-gray-500">
                    {unreadCount} unread • {highPriorityCount} high priority
                  </p>
                </div>
                <div className="flex items-center space-x-1">
                  <Button variant="ghost" size="sm" onClick={markAllAsRead}>
                    Mark all read
                  </Button>
                </div>
              </div>

              <ScrollArea className="h-96">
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
                          !notification.read && 'bg-blue-50/50',
                          notification.priority === 'high' && !notification.read && 'border-l-4 border-red-500'
                        )}
                        onClick={() => {
                          markAsRead(notification.id);
                          if (notification.actionUrl) {
                            router.push(notification.actionUrl);
                          }
                        }}
                      >
                        <div className="flex items-start space-x-3">
                          {getNotificationIcon(notification.type, notification.priority)}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-2">
                                <p className="text-sm font-medium truncate">
                                  {notification.title}
                                </p>
                                {notification.priority === 'high' && (
                                  <Badge className="bg-red-100 text-red-700 text-xs">
                                    High Priority
                                  </Badge>
                                )}
                              </div>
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
                  href="/doctor/notifications"
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  View all notifications
                  <ExternalLink className="h-3 w-3 inline ml-1" />
                </Link>
              </div>
            </PopoverContent>
          </Popover>

          {/* Messages */}
          <TooltipWrapper title="Messages">
            <Button variant="ghost" size="icon" className="relative">
              <MessageSquare className="h-4 w-4" />
              <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-orange-500 text-white text-xs">
                5
              </Badge>
            </Button>
          </TooltipWrapper>

          {/* Availability Toggle */}
          <div className="hidden md:flex items-center space-x-2 px-2">
            <Switch
              checked={isAvailable}
              onCheckedChange={handleToggleAvailability}
              className="data-[state=checked]:bg-green-500"
            />
            <Label className="text-xs text-gray-600">
              {isAvailable ? 'Available' : 'Offline'}
            </Label>
          </div>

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

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center space-x-2 px-2">
                <div className="relative">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-blue-100 text-blue-600 text-xs">
                      DS
                    </AvatarFallback>
                  </Avatar>
                  <div className={cn(
                    'absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white',
                    getStatusColor(onlineStatus)
                  )} />
                </div>
                <div className="hidden lg:block text-left">
                  <p className="text-sm font-medium">Dr. Sarah Johnson</p>
                  <p className="text-xs text-gray-500">Cardiologist</p>
                </div>
                <ChevronDown className="h-4 w-4 text-gray-400 hidden lg:block" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>
                <div className="flex items-center space-x-2">
                  <div className={cn('h-2 w-2 rounded-full', getStatusColor(onlineStatus))} />
                  <span>{getStatusText(onlineStatus)}</span>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem onClick={() => router.push('/doctor/profile')}>
                  <User className="h-4 w-4 mr-2" />
                  View Profile
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push('/doctor/analytics')}>
                  <TrendingUp className="h-4 w-4 mr-2" />
                  My Analytics
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push('/doctor/settings')}>
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem onClick={() => router.push('/doctor/help')}>
                  <HelpCircle className="h-4 w-4 mr-2" />
                  Help & Support
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push('/doctor/resources')}>
                  <FileText className="h-4 w-4 mr-2" />
                  Resources
                </DropdownMenuItem>
              </DropdownMenuGroup>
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
      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
        {title}
      </div>
    </div>
  );
}