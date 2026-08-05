// src/app/(admin)/dashboard/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Users,
  Stethoscope,
  Calendar,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  BarChart3,
  PieChart,
  LineChart,
  Download,
  Filter,
  RefreshCw,
  Eye,
  MoreVertical,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  Shield,
  Globe,
  Star,
  Heart,
  MessageCircle,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useToast } from '@/components/ui/use-toast';
import { format, subDays, parseISO } from 'date-fns';
import Link from 'next/link';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart as RePieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

interface PlatformStats {
  totalUsers: number;
  totalDoctors: number;
  totalPatients: number;
  totalAppointments: number;
  todayAppointments: number;
  completedAppointments: number;
  cancelledAppointments: number;
  totalRevenue: number;
  monthlyRevenue: number;
  userGrowth: number;
  doctorGrowth: number;
  appointmentGrowth: number;
  revenueGrowth: number;
  averageRating: number;
  pendingApprovals: number;
  activeNow: number;
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8'];

const revenueData = [
  { name: 'Jan', revenue: 4000, appointments: 240 },
  { name: 'Feb', revenue: 3000, appointments: 139 },
  { name: 'Mar', revenue: 2000, appointments: 980 },
  { name: 'Apr', revenue: 2780, appointments: 390 },
  { name: 'May', revenue: 1890, appointments: 480 },
  { name: 'Jun', revenue: 2390, appointments: 380 },
  { name: 'Jul', revenue: 3490, appointments: 430 },
  { name: 'Aug', revenue: 4000, appointments: 240 },
  { name: 'Sep', revenue: 5000, appointments: 680 },
  { name: 'Oct', revenue: 4500, appointments: 580 },
  { name: 'Nov', revenue: 6000, appointments: 780 },
  { name: 'Dec', revenue: 7000, appointments: 980 },
];

const appointmentData = [
  { name: 'Mon', completed: 40, cancelled: 24 },
  { name: 'Tue', completed: 30, cancelled: 13 },
  { name: 'Wed', completed: 20, cancelled: 98 },
  { name: 'Thu', completed: 27, cancelled: 39 },
  { name: 'Fri', completed: 18, cancelled: 48 },
  { name: 'Sat', completed: 23, cancelled: 38 },
  { name: 'Sun', completed: 34, cancelled: 43 },
];

const userDistribution = [
  { name: 'Patients', value: 75000 },
  { name: 'Doctors', value: 15000 },
  { name: 'Admins', value: 50 },
];

const recentActivity = [
  {
    id: '1',
    action: 'New doctor registration',
    user: 'Dr. Sarah Johnson',
    time: '2 minutes ago',
    type: 'registration',
  },
  {
    id: '2',
    action: 'Appointment completed',
    user: 'John Smith with Dr. Chen',
    time: '5 minutes ago',
    type: 'appointment',
  },
  {
    id: '3',
    action: 'Payment received',
    user: '$150 from consultation',
    time: '10 minutes ago',
    type: 'payment',
  },
  {
    id: '4',
    action: 'New patient registered',
    user: 'Emma Wilson',
    time: '15 minutes ago',
    type: 'registration',
  },
  {
    id: '5',
    action: 'Report generated',
    user: 'Monthly analytics report',
    time: '30 minutes ago',
    type: 'system',
  },
];

const topDoctors = [
  { name: 'Dr. Sarah Johnson', consultations: 234, rating: 4.9, revenue: 35100 },
  { name: 'Dr. Michael Chen', consultations: 189, rating: 4.8, revenue: 34020 },
  { name: 'Dr. Emily Rodriguez', consultations: 312, rating: 4.9, revenue: 37440 },
  { name: 'Dr. James Anderson', consultations: 156, rating: 4.7, revenue: 21840 },
  { name: 'Dr. Aisha Patel', consultations: 278, rating: 4.8, revenue: 36140 },
];

export default function AdminDashboardPage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState<PlatformStats>({
    totalUsers: 90250,
    totalDoctors: 15250,
    totalPatients: 75000,
    totalAppointments: 125000,
    todayAppointments: 342,
    completedAppointments: 118000,
    cancelledAppointments: 7000,
    totalRevenue: 2500000,
    monthlyRevenue: 180000,
    userGrowth: 12.5,
    doctorGrowth: 8.3,
    appointmentGrowth: 15.2,
    revenueGrowth: 22.4,
    averageRating: 4.8,
    pendingApprovals: 23,
    activeNow: 156,
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setIsLoading(true);
      
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));
      
      setIsLoading(false);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to load dashboard data',
        variant: 'destructive',
      });
      setIsLoading(false);
    }
  };

  const handleRefresh = () => {
    toast({
      title: 'Refreshing',
      description: 'Dashboard data is being updated',
    });
    fetchDashboardData();
  };

  const StatCard = ({ title, value, icon: Icon, change, trend, color, bgColor }: any) => (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-gray-500">{title}</CardTitle>
        <div className={`p-2 rounded-lg ${bgColor}`}>
          <Icon className={`h-4 w-4 ${color}`} />
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <>
            <Skeleton className="h-8 w-24 mb-2" />
            <Skeleton className="h-3 w-16" />
          </>
        ) : (
          <>
            <div className="text-2xl font-bold">{value}</div>
            <div className="flex items-center space-x-1 mt-1">
              {trend === 'up' ? (
                <ArrowUpRight className="h-4 w-4 text-green-500" />
              ) : (
                <ArrowDownRight className="h-4 w-4 text-red-500" />
              )}
              <span className={`text-xs ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                {change}%
              </span>
              <span className="text-xs text-gray-500">vs last month</span>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-gray-500 mt-1">
            Platform overview and analytics
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm" onClick={handleRefresh}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Users"
          value={stats.totalUsers.toLocaleString()}
          icon={Users}
          change={stats.userGrowth}
          trend="up"
          color="text-blue-600"
          bgColor="bg-blue-100"
        />
        <StatCard
          title="Total Doctors"
          value={stats.totalDoctors.toLocaleString()}
          icon={Stethoscope}
          change={stats.doctorGrowth}
          trend="up"
          color="text-green-600"
          bgColor="bg-green-100"
        />
        <StatCard
          title="Total Appointments"
          value={stats.totalAppointments.toLocaleString()}
          icon={Calendar}
          change={stats.appointmentGrowth}
          trend="up"
          color="text-purple-600"
          bgColor="bg-purple-100"
        />
        <StatCard
          title="Total Revenue"
          value={`$${(stats.totalRevenue / 1000000).toFixed(1)}M`}
          icon={DollarSign}
          change={stats.revenueGrowth}
          trend="up"
          color="text-orange-600"
          bgColor="bg-orange-100"
        />
      </div>

      {/* Additional Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Pending Approvals</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.pendingApprovals}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Active Now</p>
                <p className="text-2xl font-bold text-green-600">{stats.activeNow}</p>
              </div>
              <Activity className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Today's Appointments</p>
                <p className="text-2xl font-bold text-blue-600">{stats.todayAppointments}</p>
              </div>
              <Calendar className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Average Rating</p>
                <p className="text-2xl font-bold text-purple-600">{stats.averageRating}</p>
              </div>
              <Star className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Revenue Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
            <CardDescription>Monthly revenue and appointments</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#8884d8"
                  fill="#8884d8"
                  fillOpacity={0.2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Appointments Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Appointments Overview</CardTitle>
            <CardDescription>Weekly completed vs cancelled</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={appointmentData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="completed" fill="#00C49F" name="Completed" />
                <Bar dataKey="cancelled" fill="#FF8042" name="Cancelled" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* User Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>User Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <RePieChart>
                <Pie
                  data={userDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                  label
                >
                  {userDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </RePieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top Doctors */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Top Performing Doctors</CardTitle>
                <CardDescription>By number of consultations</CardDescription>
              </div>
              <Link href="/admin/doctors">
                <Button variant="outline" size="sm">
                  View All
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topDoctors.map((doctor, index) => (
                <div
                  key={doctor.name}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{doctor.name}</p>
                      <div className="flex items-center space-x-3 text-xs text-gray-600">
                        <span>{doctor.consultations} consultations</span>
                        <span>•</span>
                        <span className="flex items-center">
                          <Star className="h-3 w-3 text-yellow-400 fill-current mr-1" />
                          {doctor.rating}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-sm">${doctor.revenue.toLocaleString()}</p>
                    <p className="text-xs text-gray-500">revenue</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest platform activities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div
                key={activity.id}
                className="flex items-center justify-between"
              >
                <div className="flex items-center space-x-3">
                  <div
                    className={`h-2 w-2 rounded-full ${
                      activity.type === 'registration'
                        ? 'bg-green-500'
                        : activity.type === 'appointment'
                        ? 'bg-blue-500'
                        : activity.type === 'payment'
                        ? 'bg-purple-500'
                        : 'bg-gray-500'
                    }`}
                  />
                  <div>
                    <p className="text-sm font-medium">{activity.action}</p>
                    <p className="text-xs text-gray-500">{activity.user}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}