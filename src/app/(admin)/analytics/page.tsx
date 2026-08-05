// src/app/(admin)/analytics/page.tsx
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  BarChart3,
  TrendingUp,
  Users,
  Calendar,
  DollarSign,
  Download,
  Filter,
  RefreshCw,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  Star,
  Clock,
  Globe,
  Smartphone,
  Monitor,
  Tablet,
} from 'lucide-react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from 'recharts';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#FF6B6B'];

const revenueData = [
  { month: 'Jan', revenue: 45000, expenses: 25000, profit: 20000 },
  { month: 'Feb', revenue: 52000, expenses: 28000, profit: 24000 },
  { month: 'Mar', revenue: 48000, expenses: 26000, profit: 22000 },
  { month: 'Apr', revenue: 61000, expenses: 30000, profit: 31000 },
  { month: 'May', revenue: 55000, expenses: 29000, profit: 26000 },
  { month: 'Jun', revenue: 67000, expenses: 32000, profit: 35000 },
  { month: 'Jul', revenue: 72000, expenses: 35000, profit: 37000 },
  { month: 'Aug', revenue: 78000, expenses: 37000, profit: 41000 },
  { month: 'Sep', revenue: 85000, expenses: 40000, profit: 45000 },
  { month: 'Oct', revenue: 82000, expenses: 39000, profit: 43000 },
  { month: 'Nov', revenue: 95000, expenses: 42000, profit: 53000 },
  { month: 'Dec', revenue: 105000, expenses: 45000, profit: 60000 },
];

const userGrowth = [
  { month: 'Jan', patients: 45000, doctors: 9000 },
  { month: 'Feb', patients: 48000, doctors: 9500 },
  { month: 'Mar', patients: 52000, doctors: 10000 },
  { month: 'Apr', patients: 55000, doctors: 11000 },
  { month: 'May', patients: 58000, doctors: 11500 },
  { month: 'Jun', patients: 62000, doctors: 12000 },
  { month: 'Jul', patients: 65000, doctors: 13000 },
  { month: 'Aug', patients: 68000, doctors: 13500 },
  { month: 'Sep', patients: 70000, doctors: 14000 },
  { month: 'Oct', patients: 72000, doctors: 14500 },
  { month: 'Nov', patients: 74000, doctors: 14800 },
  { month: 'Dec', patients: 75000, doctors: 15000 },
];

const appointmentBySpecialty = [
  { name: 'Cardiology', value: 450 },
  { name: 'Dermatology', value: 380 },
  { name: 'Neurology', value: 320 },
  { name: 'Pediatrics', value: 550 },
  { name: 'Psychiatry', value: 290 },
  { name: 'Orthopedics', value: 410 },
];

const deviceUsage = [
  { name: 'Mobile', value: 55, icon: Smartphone },
  { name: 'Desktop', value: 30, icon: Monitor },
  { name: 'Tablet', value: 15, icon: Tablet },
];

const satisfactionData = [
  { subject: 'Video Quality', A: 95, fullMark: 100 },
  { subject: 'Wait Time', A: 88, fullMark: 100 },
  { subject: 'Doctor Quality', A: 92, fullMark: 100 },
  { subject: 'Ease of Use', A: 90, fullMark: 100 },
  { subject: 'Support', A: 85, fullMark: 100 },
  { subject: 'Value', A: 89, fullMark: 100 },
];

const consultationHours = [
  { hour: '12AM', consultations: 120 },
  { hour: '2AM', consultations: 80 },
  { hour: '4AM', consultations: 60 },
  { hour: '6AM', consultations: 150 },
  { hour: '8AM', consultations: 450 },
  { hour: '10AM', consultations: 680 },
  { hour: '12PM', consultations: 720 },
  { hour: '2PM', consultations: 650 },
  { hour: '4PM', consultations: 580 },
  { hour: '6PM', consultations: 490 },
  { hour: '8PM', consultations: 380 },
  { hour: '10PM', consultations: 250 },
];

export default function AdminAnalyticsPage() {
  const [timeRange, setTimeRange] = useState('yearly');

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Platform Analytics</h1>
          <p className="text-gray-500 mt-1">
            Detailed insights and platform performance metrics
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Time range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="weekly">Weekly</SelectItem>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="quarterly">Quarterly</SelectItem>
              <SelectItem value="yearly">Yearly</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          {
            title: 'Total Revenue',
            value: '$1.05M',
            change: '+23.5%',
            trend: 'up',
            icon: DollarSign,
            color: 'text-green-600',
            bgColor: 'bg-green-100',
          },
          {
            title: 'Total Users',
            value: '90,250',
            change: '+12.5%',
            trend: 'up',
            icon: Users,
            color: 'text-blue-600',
            bgColor: 'bg-blue-100',
          },
          {
            title: 'Appointments',
            value: '125,000',
            change: '+15.2%',
            trend: 'up',
            icon: Calendar,
            color: 'text-purple-600',
            bgColor: 'bg-purple-100',
          },
          {
            title: 'Avg. Rating',
            value: '4.8/5',
            change: '+0.2',
            trend: 'up',
            icon: Star,
            color: 'text-orange-600',
            bgColor: 'bg-orange-100',
          },
        ].map((kpi, index) => (
          <Card key={kpi.title}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-lg ${kpi.bgColor}`}>
                  <kpi.icon className={`h-5 w-5 ${kpi.color}`} />
                </div>
                <Badge
                  variant={kpi.trend === 'up' ? 'default' : 'destructive'}
                  className="flex items-center"
                >
                  {kpi.trend === 'up' ? (
                    <ArrowUpRight className="h-3 w-3 mr-1" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3 mr-1" />
                  )}
                  {kpi.change}
                </Badge>
              </div>
              <p className="text-2xl font-bold">{kpi.value}</p>
              <p className="text-sm text-gray-500 mt-1">{kpi.title}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Revenue Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue & Profit Overview</CardTitle>
            <CardDescription>Monthly breakdown of revenue and profit</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#8884d8"
                  fill="#8884d8"
                  fillOpacity={0.3}
                  name="Revenue"
                />
                <Area
                  type="monotone"
                  dataKey="profit"
                  stroke="#82ca9d"
                  fill="#82ca9d"
                  fillOpacity={0.3}
                  name="Profit"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* User Growth */}
        <Card>
          <CardHeader>
            <CardTitle>User Growth</CardTitle>
            <CardDescription>Patient and doctor growth over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={userGrowth}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="patients"
                  stroke="#0088FE"
                  strokeWidth={2}
                  name="Patients"
                />
                <Line
                  type="monotone"
                  dataKey="doctors"
                  stroke="#00C49F"
                  strokeWidth={2}
                  name="Doctors"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Appointments by Specialty */}
        <Card>
          <CardHeader>
            <CardTitle>Appointments by Specialty</CardTitle>
            <CardDescription>Distribution across medical specialties</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Pie
                  data={appointmentBySpecialty}
                  cx="50%"
                  cy="50%"
                  outerRadius={120}
                  fill="#8884d8"
                  dataKey="value"
                  label
                >
                  {appointmentBySpecialty.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Satisfaction Radar */}
        <Card>
          <CardHeader>
            <CardTitle>User Satisfaction</CardTitle>
            <CardDescription>Performance across key metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <RadarChart data={satisfactionData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" />
                <PolarRadiusAxis angle={30} domain={[0, 100]} />
                <Radar
                  name="Score"
                  dataKey="A"
                  stroke="#8884d8"
                  fill="#8884d8"
                  fillOpacity={0.6}
                />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Consultation Hours */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Peak Consultation Hours</CardTitle>
            <CardDescription>When patients are most active</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={consultationHours}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="consultations" fill="#0088FE" name="Consultations" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Device Usage */}
      <Card>
        <CardHeader>
          <CardTitle>Device Usage Distribution</CardTitle>
          <CardDescription>How users access the platform</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            {deviceUsage.map((device) => (
              <div
                key={device.name}
                className="text-center p-6 bg-gray-50 rounded-xl"
              >
                <device.icon className="h-10 w-10 mx-auto mb-3 text-blue-600" />
                <p className="text-3xl font-bold">{device.value}%</p>
                <p className="text-sm text-gray-600 mt-1">{device.name}</p>
                <div className="mt-3 bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${device.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}