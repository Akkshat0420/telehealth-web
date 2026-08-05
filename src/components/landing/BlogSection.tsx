// src/components/landing/BlogSection.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Calendar,
  Clock,
  ArrowRight,
  Search,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  Eye,
  TrendingUp,
  Sparkles,
  BookOpen,
  Tag,
  ChevronRight,
  Filter,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content?: string;
  category: string;
  author: {
    name: string;
    avatar?: string;
    role: string;
  };
  image?: string;
  readTime: number;
  publishedAt: string;
  tags: string[];
  likes: number;
  comments: number;
  views: number;
  featured?: boolean;
  trending?: boolean;
}
// const [isMounted, setIsMounted] = useState(false);
// useEffect(() => {
//   setIsMounted(true);
// }, []);

// Then in the render, use:

const categories = [
  'All Posts',
  'Health Tips',
  'Telemedicine',
  'Mental Health',
  'Nutrition',
  'Technology',
  'Patient Stories',
  'Doctor Insights',
];

const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'The Future of Telemedicine: How AI is Revolutionizing Healthcare',
    excerpt: 'Discover how artificial intelligence is transforming telemedicine, from automated diagnostics to personalized treatment plans.',
    category: 'Technology',
    author: {
      name: 'Dr. Sarah Johnson',
      role: 'Chief Medical Officer',
    },
    readTime: 5,
    publishedAt: '2024-01-15',
    tags: ['AI', 'Technology', 'Innovation'],
    likes: 234,
    comments: 45,
    views: 1200,
    featured: true,
  },
  {
    id: '2',
    title: '10 Tips for a Successful Video Consultation with Your Doctor',
    excerpt: 'Make the most of your telehealth appointment with these practical tips for patients.',
    category: 'Telemedicine',
    author: {
      name: 'Dr. Michael Chen',
      role: 'Senior Physician',
    },
    readTime: 4,
    publishedAt: '2024-01-12',
    tags: ['Tips', 'Video Call', 'Patient Guide'],
    likes: 189,
    comments: 32,
    views: 950,
    trending: true,
  },
  {
    id: '3',
    title: 'Managing Mental Health in the Digital Age',
    excerpt: 'Learn about digital tools and strategies for maintaining mental wellness in today\'s fast-paced world.',
    category: 'Mental Health',
    author: {
      name: 'Dr. Emily Rodriguez',
      role: 'Psychiatrist',
    },
    readTime: 7,
    publishedAt: '2024-01-10',
    tags: ['Mental Health', 'Wellness', 'Self-Care'],
    likes: 312,
    comments: 67,
    views: 1800,
    featured: true,
  },
  {
    id: '4',
    title: 'Nutrition Myths Debunked: What Science Really Says',
    excerpt: 'Separating fact from fiction in nutrition advice with evidence-based insights from medical experts.',
    category: 'Nutrition',
    author: {
      name: 'Dr. Aisha Patel',
      role: 'Nutritionist',
    },
    readTime: 6,
    publishedAt: '2024-01-08',
    tags: ['Nutrition', 'Diet', 'Health'],
    likes: 156,
    comments: 28,
    views: 820,
  },
  {
    id: '5',
    title: 'How TeleHealth Pro Saved a Life: A Patient\'s Journey',
    excerpt: 'Read the inspiring story of how quick access to telemedicine helped diagnose a critical condition early.',
    category: 'Patient Stories',
    author: {
      name: 'Sarah Williams',
      role: 'Patient Advocate',
    },
    readTime: 8,
    publishedAt: '2024-01-05',
    tags: ['Patient Story', 'Emergency', 'Testimonial'],
    likes: 445,
    comments: 89,
    views: 2500,
    trending: true,
  },
  {
    id: '6',
    title: 'The Rise of Remote Patient Monitoring: Devices and Best Practices',
    excerpt: 'Explore the latest in remote patient monitoring technology and how it\'s changing chronic disease management.',
    category: 'Technology',
    author: {
      name: 'Dr. James Anderson',
      role: 'Healthcare Technologist',
    },
    readTime: 6,
    publishedAt: '2024-01-03',
    tags: ['Technology', 'Monitoring', 'Devices'],
    likes: 178,
    comments: 34,
    views: 1100,
  },
];

export function BlogSection() {
  const [activeCategory, setActiveCategory] = useState('All Posts');
  const [searchTerm, setSearchTerm] = useState('');
  const [hoveredPost, setHoveredPost] = useState<string | null>(null);
  const [savedPosts, setSavedPosts] = useState<string[]>([]);

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory =
      activeCategory === 'All Posts' || post.category === activeCategory;
    const matchesSearch =
      searchTerm === '' ||
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      );
    return matchesCategory && matchesSearch;
  });

  const toggleSave = (postId: string) => {
    setSavedPosts((prev) =>
      prev.includes(postId)
        ? prev.filter((id) => id !== postId)
        : [...prev, postId]
    );
  };

  const featuredPosts = blogPosts.filter((post) => post.featured);
  const trendingPosts = blogPosts
    .sort((a, b) => b.views - a.views)
    .slice(0, 4);

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <Badge className="bg-blue-100 text-blue-700 mb-4">
            <BookOpen className="h-4 w-4 mr-2" />
            Our Blog
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Latest from
            <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              {' '}Our Blog
            </span>
          </h2>
          <p className="text-lg text-gray-600">
            Stay informed with the latest health tips, medical insights, 
            and telemedicine updates from our expert team.
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto mb-12"
        >
          <div className="relative mb-6">
            <Search className="absolute left-4 top-4 h-5 w-5 text-gray-400" />
            <Input
              placeholder="Search articles..."
              className="pl-12 py-6 text-lg rounded-xl border-2 focus:border-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Badge
                key={category}
                className={cn(
                  'cursor-pointer transition-all px-4 py-2 text-sm',
                  activeCategory === category
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-white text-gray-600 hover:bg-gray-100 border'
                )}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </Badge>
            ))}
          </div>
        </motion.div>

        {/* Featured Posts */}
        {activeCategory === 'All Posts' && searchTerm === '' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mb-16"
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 flex items-center">
                  <Sparkles className="h-6 w-6 text-yellow-500 mr-2" />
                  Featured Articles
                </h3>
              </div>
              <Link href="/blog/featured">
                <Button variant="ghost" className="text-blue-600 hover:text-blue-700">
                  View All
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {featuredPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <Card className="group h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-200 overflow-hidden">
                    <div className="relative h-48 bg-gradient-to-br from-blue-100 to-purple-100">
                      {post.image ? (
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <BookOpen className="h-16 w-16 text-blue-300" />
                        </div>
                      )}
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-blue-600 text-white">
                          Featured
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-2 mb-3">
                        <Badge variant="secondary" className="text-xs">
                          {post.category}
                        </Badge>
                        <span className="text-xs text-gray-500">
                          {post.readTime} min read
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 text-sm line-clamp-2">
                        {post.excerpt}
                      </p>
                    </CardContent>
                    <CardFooter className="px-6 pb-6 pt-0 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="text-xs bg-blue-100 text-blue-600">
                            {post.author.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">{post.author.name}</p>
                          <p className="text-xs text-gray-500">{post.publishedAt}</p>
                        </div>
                      </div>
                      <Link href={`/blog/${post.id}`}>
                        <Button variant="ghost" size="sm">
                          Read More
                          <ArrowRight className="ml-1 h-4 w-4" />
                        </Button>
                      </Link>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Blog Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredPost(post.id)}
              onMouseLeave={() => setHoveredPost(null)}
            >
              <Card className="group h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-200">
                {/* Image */}
                <div className="relative h-40 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
                  {post.image ? (
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <BookOpen className="h-12 w-12 text-gray-300" />
                    </div>
                  )}
                  
                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex space-x-2">
                    <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm">
                      {post.category}
                    </Badge>
                    {post.trending && (
                      <Badge className="bg-red-500 text-white">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        Trending
                      </Badge>
                    )}
                  </div>

                  {/* Save Button */}
                  <button
                    onClick={() => toggleSave(post.id)}
                    className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
                  >
                    <Bookmark
                      className={cn(
                        'h-4 w-4 transition-colors',
                        savedPosts.includes(post.id)
                          ? 'text-blue-600 fill-current'
                          : 'text-gray-600'
                      )}
                    />
                  </button>
                </div>

                <CardContent className="p-5">
                  {/* Meta */}
                  <div className="flex items-center space-x-3 text-xs text-gray-500 mb-3">
                    <div className="flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />
                      {post.publishedAt}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {post.readTime} min read
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-sm text-gray-600 line-clamp-2 mb-4">
                    {post.excerpt}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {post.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="text-xs bg-gray-100"
                      >
                        <Tag className="h-3 w-3 mr-1" />
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="px-5 pb-5 pt-0">
                  <div className="flex items-center justify-between w-full">
                    {/* Author */}
                    <div className="flex items-center space-x-2">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs bg-blue-100 text-blue-600">
                          {post.author.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-xs font-medium">{post.author.name}</p>
                        <p className="text-xs text-gray-500">{post.author.role}</p>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center space-x-3 text-gray-400">
                      <span className="flex items-center text-xs">
                        <Heart className="h-3 w-3 mr-1" />
                        {post.likes}
                      </span>
                      <span className="flex items-center text-xs">
                        <MessageCircle className="h-3 w-3 mr-1" />
                        {post.comments}
                      </span>
                    </div>
                  </div>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Trending Posts Sidebar (visible on larger screens) */}
        {activeCategory === 'All Posts' && searchTerm === '' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="mt-16"
          >
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-bold text-gray-900 flex items-center">
                <TrendingUp className="h-6 w-6 text-red-500 mr-2" />
                Trending Now
              </h3>
              <Link href="/blog/trending">
                <Button variant="ghost" className="text-blue-600">
                  View All
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="space-y-4">
              {trendingPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.9 + index * 0.1 }}
                >
                  <Link href={`/blog/${post.id}`}>
                    <Card className="group hover:shadow-md transition-all duration-300 border-2 hover:border-blue-200">
                      <CardContent className="p-4">
                        <div className="flex items-center space-x-4">
                          <span className="text-3xl font-bold text-gray-200">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-1">
                              {post.title}
                            </h4>
                            <div className="flex items-center space-x-3 mt-2 text-xs text-gray-500">
                              <span>{post.category}</span>
                              <span>•</span>
                              <span>{post.readTime} min read</span>
                              <span>•</span>
                              <span className="flex items-center">
                                <Eye className="h-3 w-3 mr-1" />
                                {post.views.toLocaleString()}
                              </span>
                            </div>
                          </div>
                          <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Newsletter CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
          className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 md:p-12 text-center text-white"
        >
          <BookOpen className="h-12 w-12 mx-auto mb-4 text-white/80" />
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Never Miss an Update
          </h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Subscribe to our newsletter and get the latest health tips, 
            medical insights, and platform updates delivered weekly.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              className="bg-white/10 border-white/20 text-white placeholder:text-blue-200"
            />
            <Button className="bg-white text-blue-600 hover:bg-gray-100">
              Subscribe
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
          <p className="text-blue-200 text-sm mt-4">
            Join 50,000+ subscribers • No spam, ever
          </p>
        </motion.div>
      </div>
    </section>
  );
}