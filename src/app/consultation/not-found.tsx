// src/app/consultation/not-found.tsx

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Video, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function ConsultationNotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="max-w-md w-full">
        <CardContent className="p-8 text-center">
          <div className="h-16 w-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
            <Video className="h-8 w-8 text-gray-400" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Consultation Not Found
          </h2>
          <p className="text-gray-600 mb-6">
            The consultation you're looking for doesn't exist or has been removed.
          </p>
          <div className="space-y-3">
            <Link href="/patient/dashboard">
              <Button className="w-full">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Go to Dashboard
              </Button>
            </Link>
            <Link href="/patient/doctors">
              <Button variant="outline" className="w-full">
                Find a Doctor
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}