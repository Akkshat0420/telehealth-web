// src/components/landing/Pricing.tsx
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import {
  Check,
  X,
  Zap,
  Star,
  Crown,
  Shield,
  Video,
  Users,
  Clock,
  FileText,
  Heart,
  ChevronRight,
  HelpCircle,
  Gift,
  ArrowRight,
  Building2,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface PricingPlan {
  name: string;
  description: string;
  icon: any;
  monthlyPrice: number;
  yearlyPrice: number;
  popular?: boolean;
  badge?: string;
  features: {
    text: string;
    included: boolean;
    tooltip?: string;
  }[];
  cta: string;
  href: string;
  color: string;
}

const plans: PricingPlan[] = [
  {
    name: 'Basic',
    description: 'For individuals starting with telehealth',
    icon: Heart,
    monthlyPrice: 0,
    yearlyPrice: 0,
    badge: 'Free Forever',
    features: [
      { text: '2 consultations per month', included: true },
      { text: 'Standard video quality', included: true },
      { text: 'Basic prescription service', included: true },
      { text: 'Email support', included: true },
      { text: 'Medical records storage', included: true, tooltip: 'Up to 500MB storage' },
      { text: 'Chat with doctor', included: false },
      { text: 'Priority booking', included: false },
      { text: 'AI health insights', included: false },
      { text: 'Family account', included: false },
      { text: 'Dedicated support', included: false },
    ],
    cta: 'Get Started Free',
    href: '/register',
    color: 'from-gray-500 to-gray-600',
  },
  {
    name: 'Premium',
    description: 'For regular healthcare needs',
    icon: Star,
    monthlyPrice: 29,
    yearlyPrice: 290,
    popular: true,
    badge: 'Most Popular',
    features: [
      { text: 'Unlimited consultations', included: true },
      { text: 'HD video quality', included: true },
      { text: 'Priority prescription service', included: true },
      { text: '24/7 priority support', included: true },
      { text: 'Unlimited storage', included: true, tooltip: 'Unlimited medical records storage' },
      { text: 'Chat with doctor', included: true },
      { text: 'Priority booking', included: true },
      { text: 'AI health insights', included: true },
      { text: 'Family account (up to 4)', included: true, tooltip: 'Add up to 4 family members' },
      { text: 'Dedicated support', included: false },
    ],
    cta: 'Start Free Trial',
    href: '/register?plan=premium',
    color: 'from-blue-600 to-blue-700',
  },
  {
    name: 'Enterprise',
    description: 'For families and organizations',
    icon: Crown,
    monthlyPrice: 79,
    yearlyPrice: 790,
    badge: 'Best Value',
    features: [
      { text: 'Everything in Premium', included: true },
      { text: '4K video quality', included: true },
      { text: 'Same-day prescription delivery', included: true },
      { text: '24/7 dedicated support', included: true },
      { text: 'Unlimited everything', included: true },
      { text: 'Advanced AI analytics', included: true },
      { text: 'Unlimited family members', included: true, tooltip: 'Add unlimited family members' },
      { text: 'Health coaching', included: true },
      { text: 'Insurance integration', included: true },
      { text: 'Custom integrations', included: true },
    ],
    cta: 'Contact Sales',
    href: '/contact?plan=enterprise',
    color: 'from-purple-600 to-purple-700',
  },
];

const comparisonFeatures = [
  {
    category: 'Consultations',
    features: [
      'Monthly consultations',
      'Video quality',
      'Audio consultations',
      'Emergency consultations',
      'Multi-device support',
    ],
  },
  {
    category: 'Features',
    features: [
      'Digital prescriptions',
      'Medical records',
      'Doctor chat',
      'File sharing',
      'Appointment reminders',
    ],
  },
  {
    category: 'Support',
    features: [
      'Support type',
      'Response time',
      'Priority queue',
      'Dedicated manager',
      'Training & onboarding',
    ],
  },
  {
    category: 'Security',
    features: [
      'HIPAA compliance',
      'End-to-end encryption',
      'Two-factor authentication',
      'Audit logs',
      'Custom security policies',
    ],
  },
];

export function Pricing() {
  const [isYearly, setIsYearly] = useState(false);
  const [hoveredPlan, setHoveredPlan] = useState<string | null>(null);

  const getPrice = (plan: PricingPlan) => {
    return isYearly ? plan.yearlyPrice : plan.monthlyPrice;
  };

  const getPeriod = () => {
    return isYearly ? '/year' : '/month';
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-8"
        >
          <Badge className="bg-green-100 text-green-700 mb-4">
            Pricing Plans
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Simple, transparent
            <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              {' '}Pricing
            </span>
          </h2>
          <p className="text-lg text-gray-600">
            Choose the plan that fits your healthcare needs. No hidden fees, 
            cancel anytime.
          </p>
        </motion.div>

        {/* Billing Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-center space-x-4 mb-12"
        >
          <span
            className={cn(
              'text-sm font-medium transition-colors',
              !isYearly ? 'text-gray-900' : 'text-gray-500'
            )}
          >
            Monthly
          </span>
          <Switch
            checked={isYearly}
            onCheckedChange={setIsYearly}
            className="data-[state=checked]:bg-blue-600"
          />
          <span
            className={cn(
              'text-sm font-medium transition-colors',
              isYearly ? 'text-gray-900' : 'text-gray-500'
            )}
          >
            Yearly
          </span>
          {isYearly && (
            <Badge className="bg-green-100 text-green-700">
              <Gift className="h-3 w-3 mr-1" />
              Save 20%
            </Badge>
          )}
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              onMouseEnter={() => setHoveredPlan(plan.name)}
              onMouseLeave={() => setHoveredPlan(null)}
            >
              <Card
                className={cn(
                  'relative h-full transition-all duration-300',
                  plan.popular && 'border-blue-500 shadow-2xl scale-105',
                  hoveredPlan === plan.name && 'shadow-xl'
                )}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                    <Badge className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-1.5 shadow-lg">
                      <Star className="h-3 w-3 mr-1 fill-current" />
                      Most Popular
                    </Badge>
                  </div>
                )}

                <CardHeader className="text-center pb-0">
                  {/* Plan Icon */}
                  <div
                    className={cn(
                      'h-16 w-16 rounded-2xl bg-gradient-to-br mx-auto mb-4 flex items-center justify-center',
                      plan.color
                    )}
                  >
                    <plan.icon className="h-8 w-8 text-white" />
                  </div>

                  <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                  <p className="text-sm text-gray-600 mt-2">{plan.description}</p>

                  {/* Price */}
                  <div className="mt-6 mb-4">
                    {getPrice(plan) === 0 ? (
                      <div className="text-5xl font-bold text-gray-900">Free</div>
                    ) : (
                      <div className="flex items-baseline justify-center">
                        <span className="text-3xl font-bold text-gray-900">$</span>
                        <span className="text-6xl font-bold text-gray-900">
                          {getPrice(plan)}
                        </span>
                        <span className="text-lg text-gray-500 ml-1">{getPeriod()}</span>
                      </div>
                    )}
                    {plan.badge && (
                      <Badge variant="secondary" className="mt-2">
                        {plan.badge}
                      </Badge>
                    )}
                  </div>

                  {isYearly && getPrice(plan) > 0 && (
                    <p className="text-sm text-green-600 font-medium">
                      Save ${(plan.monthlyPrice * 12 - plan.yearlyPrice).toFixed(0)} per year
                    </p>
                  )}
                </CardHeader>

                <CardContent className="pt-6">
                  {/* Features */}
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li
                        key={feature.text}
                        className="flex items-start space-x-3"
                      >
                        {feature.included ? (
                          <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                        ) : (
                          <X className="h-5 w-5 text-gray-300 flex-shrink-0 mt-0.5" />
                        )}
                        <span
                          className={cn(
                            'text-sm',
                            feature.included ? 'text-gray-700' : 'text-gray-400'
                          )}
                        >
                          {feature.text}
                        </span>
                        {feature.tooltip && (
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger>
                                <HelpCircle className="h-4 w-4 text-gray-400 flex-shrink-0" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <p className="text-xs">{feature.tooltip}</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                        )}
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter className="px-6 pb-8">
                  <Link href={plan.href} className="w-full">
                    <Button
                      className={cn(
                        'w-full',
                        plan.popular
                          ? 'bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200'
                          : 'bg-gray-900 hover:bg-gray-800'
                      )}
                      size="lg"
                    >
                      {plan.cta}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Feature Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Compare Plans in Detail
            </h3>
            <p className="text-gray-600">
              See everything that's included in each plan
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b-2">
                  <th className="text-left p-4 text-sm font-semibold text-gray-900">
                    Features
                  </th>
                  {plans.map((plan) => (
                    <th
                      key={plan.name}
                      className={cn(
                        'p-4 text-center text-sm font-semibold',
                        plan.popular
                          ? 'text-blue-600 bg-blue-50'
                          : 'text-gray-900'
                      )}
                    >
                      {plan.name}
                      {plan.popular && (
                        <Badge className="ml-2 bg-blue-100 text-blue-700 text-xs">
                          Popular
                        </Badge>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((category) => (
                  <React.Fragment key={category.category}>
                    <tr>
                      <td
                        colSpan={4}
                        className="p-4 text-sm font-semibold text-gray-700 bg-gray-50"
                      >
                        {category.category}
                      </td>
                    </tr>
                    {category.features.map((feature, featureIndex) => (
                      <tr key={feature} className="border-b">
                        <td className="p-4 text-sm text-gray-600">{feature}</td>
                        {plans.map((plan, planIndex) => (
                          <td
                            key={plan.name}
                            className={cn(
                              'p-4 text-center',
                              plan.popular && 'bg-blue-50/50'
                            )}
                          >
                            {planIndex <= featureIndex + 1 ? (
                              <Check className="h-5 w-5 text-green-500 mx-auto" />
                            ) : featureIndex <= 1 ? (
                              <Check className="h-5 w-5 text-green-500 mx-auto" />
                            ) : (
                              <X className="h-5 w-5 text-gray-300 mx-auto" />
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Enterprise CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center p-12 bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl"
        >
          <div className="flex items-center justify-center mb-4">
            <Building2 className="h-10 w-10 text-blue-400" />
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Need a Custom Enterprise Plan?
          </h3>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            We offer tailored solutions for hospitals, clinics, and large organizations. 
            Get dedicated support, custom integrations, and volume pricing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-6"
            >
              Contact Enterprise Sales
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-white border-gray-600 hover:bg-gray-800 text-lg px-8 py-6"
            >
              Schedule a Demo
            </Button>
          </div>
        </motion.div>

        {/* Money Back Guarantee */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center space-x-2 text-sm text-gray-600">
            <Shield className="h-5 w-5 text-green-500" />
            <span>30-day money-back guarantee • No questions asked • Cancel anytime</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}