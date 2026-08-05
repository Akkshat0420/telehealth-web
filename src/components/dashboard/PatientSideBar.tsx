// src/components/dashboard/PatientSidebar.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  LayoutDashboard,
  Calendar,
  Search,
  FileText,
  Pill,
  MessageSquare,
  Bell,
  Settings,
  HelpCircle,
  LogOut,
  Heart,
  Activity,
  ChevronLeft,
  Menu,
  X,
  Upload,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  {
    title: 'Dashboard',
    href: '/patient/dashboard',
    icon: LayoutDashboard,
  },
  {
    title: 'Find Doctors',
    href: '/patient/doctors',
    icon: Search,
  },
  {
    title: 'Appointments',
    href: '/patient/appointments',
    icon: Calendar,
    badge: 2,
  },
  {
    title: 'Prescriptions',
    href: '/patient/prescriptions',
    icon: Pill,
  },
  {
    title: 'Medical Records',
    href: '/patient/medical-records',
    icon: FileText,
  },
  {
    title: 'Messages',
    href: '/patient/messages',
    icon: MessageSquare,
    badge: 3,
  },
  {
    title: 'Notifications',
    href: '/patient/notifications',
    icon: Bell,
  },
  {
    title: 'Settings',
    href: '/patient/settings',
    icon: Settings,
  },
];

export function PatientSidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Mobile toggle */}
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
            <Link href="/patient/dashboard" className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center">
                <Heart className="h-5 w-5 text-white" />
              </div>
              <span className="font-bold text-lg">TeleHealth Pro</span>
            </Link>
          )}
        </div>

        {/* User Profile */}
        <div className="p-4 border-b">
          <div className="flex items-center space-x-3">
            <Avatar>
              <AvatarFallback className="bg-blue-100 text-blue-600">JD</AvatarFallback>
            </Avatar>
            {!isCollapsed && (
              <div>
                <p className="font-medium text-sm">John Doe</p>
                <p className="text-xs text-gray-500">Patient</p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <ScrollArea className="h-[calc(100vh-16rem)] px-3 py-4">
          <div className="space-y-1">
            {navItems.map((item) => (
              <Link key={item.title} href={item.href}>
                <div
                  className={cn(
                    'flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors',
                    pathname === item.href || pathname.startsWith(item.href + '/')
                      ? 'bg-blue-50 text-blue-700 font-medium'
                      : 'text-gray-700 hover:bg-gray-100'
                  )}
                >
                  <item.icon className="h-5 w-5 flex-shrink-0" />
                  {!isCollapsed && (
                    <>
                      <span className="text-sm">{item.title}</span>
                      {item.badge && (
                        <Badge className="ml-auto bg-blue-500 text-xs">
                          {item.badge}
                        </Badge>
                      )}
                    </>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </ScrollArea>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t">
          <Link href="/patient/help">
            <div className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors">
              <HelpCircle className="h-5 w-5" />
              {!isCollapsed && <span className="text-sm">Help & Support</span>}
            </div>
          </Link>
        </div>
      </aside>
    </>
  );
}