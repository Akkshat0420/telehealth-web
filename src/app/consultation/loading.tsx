// src/app/consultation/loading.tsx

import React from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { Loader2 } from 'lucide-react';

export default function ConsultationLoading() {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="text-center">
        <Loader2 className="h-16 w-16 animate-spin text-blue-500 mx-auto mb-6" />
        <h2 className="text-2xl font-semibold text-white mb-3">
          Loading Consultation
        </h2>
        <p className="text-gray-400 mb-8">
          Preparing your secure video consultation room
        </p>
        <div className="space-y-3 max-w-md mx-auto">
          <Skeleton className="h-3 w-full bg-gray-700" />
          <Skeleton className="h-3 w-3/4 bg-gray-700 mx-auto" />
          <Skeleton className="h-3 w-1/2 bg-gray-700 mx-auto" />
        </div>
        <div className="flex items-center justify-center space-x-3 mt-8">
          <div className="h-3 w-3 bg-blue-500 rounded-full animate-bounce" />
          <div className="h-3 w-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
          <div className="h-3 w-3 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
        </div>
      </div>
    </div>
  );
}