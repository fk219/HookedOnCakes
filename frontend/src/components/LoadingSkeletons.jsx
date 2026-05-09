import React from 'react';

// Product skeleton for product listing pages
export const ProductSkeleton = () => (
  <div className="animate-pulse">
    <div className="bg-gray-200 rounded-lg aspect-square mb-3"></div>
    <div className="h-4 bg-gray-200 rounded mb-2"></div>
    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
  </div>
);

// Product grid skeleton
export const ProductGridSkeleton = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full">
      {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <div key={i} className="animate-pulse">
          <div className="bg-gray-200 rounded-3xl aspect-[4/5] mb-4"></div>
          <div className="flex flex-col items-center">
            <div className="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-1/4"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

// Stats card skeleton for dashboard
export const StatsCardSkeleton = () => (
  <div className="animate-pulse">
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
        <div className="h-6 w-16 bg-gray-200 rounded"></div>
      </div>
      <div className="h-8 bg-gray-200 rounded mb-2"></div>
      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
    </div>
  </div>
);

// Dashboard skeleton
export const DashboardSkeleton = () => (
  <div className="p-6 space-y-6">
    {/* Stats grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatsCardSkeleton />
      <StatsCardSkeleton />
      <StatsCardSkeleton />
      <StatsCardSkeleton />
    </div>
    
    {/* Charts */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="animate-pulse">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="h-6 bg-gray-200 rounded mb-4"></div>
          <div className="h-64 bg-gray-200 rounded"></div>
        </div>
      </div>
      <div className="animate-pulse">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="h-6 bg-gray-200 rounded mb-4"></div>
          <div className="h-48 bg-gray-200 rounded"></div>
        </div>
      </div>
    </div>
  </div>
);

// Order skeleton
export const OrderSkeleton = () => (
  <div className="animate-pulse border-b pb-4">
    <div className="flex items-center justify-between mb-2">
      <div className="h-4 w-20 bg-gray-200 rounded"></div>
      <div className="h-6 w-16 bg-gray-200 rounded-full"></div>
    </div>
    <div className="h-4 bg-gray-200 rounded mb-1"></div>
    <div className="flex items-center justify-between">
      <div className="h-4 w-24 bg-gray-200 rounded"></div>
      <div className="h-3 w-16 bg-gray-200 rounded"></div>
    </div>
  </div>
);

// Recent orders skeleton
export const RecentOrdersSkeleton = () => (
  <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
    <div className="h-6 bg-gray-200 rounded mb-4"></div>
    <div className="space-y-4">
      <OrderSkeleton />
      <OrderSkeleton />
      <OrderSkeleton />
    </div>
  </div>
);

// Review skeleton
export const ReviewSkeleton = () => (
  <div className="animate-pulse border-b pb-4">
    <div className="flex items-center gap-2 mb-2">
      <div className="flex gap-1">
        {[1,2,3,4,5].map((star) => (
          <div key={star} className="w-4 h-4 bg-gray-200 rounded"></div>
        ))}
      </div>
      <div className="h-4 w-20 bg-gray-200 rounded"></div>
    </div>
    <div className="h-4 bg-gray-200 rounded mb-1"></div>
    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
  </div>
);

// Product reviews skeleton
export const ProductReviewsSkeleton = () => (
  <div className="space-y-4">
    <div className="animate-pulse flex items-center gap-4 mb-6">
      <div className="flex gap-1">
        {[1,2,3,4,5].map((star) => (
          <div key={star} className="w-6 h-6 bg-gray-200 rounded"></div>
        ))}
      </div>
      <div className="h-8 w-16 bg-gray-200 rounded"></div>
      <div className="h-4 w-32 bg-gray-200 rounded"></div>
    </div>
    <div className="space-y-4">
      <ReviewSkeleton />
      <ReviewSkeleton />
      <ReviewSkeleton />
    </div>
  </div>
);

// Address skeleton
export const AddressSkeleton = () => (
  <div className="animate-pulse border border-gray-200 rounded-lg p-4">
    <div className="flex items-center justify-between mb-3">
      <div className="h-5 w-24 bg-gray-200 rounded"></div>
      <div className="flex gap-2">
        <div className="h-8 w-20 bg-gray-200 rounded"></div>
        <div className="h-8 w-20 bg-gray-200 rounded"></div>
      </div>
    </div>
    <div className="space-y-2">
      <div className="h-4 bg-gray-200 rounded"></div>
      <div className="h-4 bg-gray-200 rounded w-4/5"></div>
      <div className="h-4 bg-gray-200 rounded w-3/5"></div>
    </div>
  </div>
);

// Addresses list skeleton
export const AddressesListSkeleton = () => (
  <div className="space-y-4">
    <AddressSkeleton />
    <AddressSkeleton />
    <div className="animate-pulse border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
      <div className="h-5 w-32 bg-gray-200 rounded mx-auto mb-2"></div>
      <div className="h-4 w-48 bg-gray-200 rounded mx-auto"></div>
    </div>
  </div>
);

// User profile skeleton
export const ProfileSkeleton = () => (
  <div className="animate-pulse">
    <div className="bg-white rounded-lg p-6 shadow-sm border">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-20 h-20 bg-gray-200 rounded-full"></div>
        <div className="space-y-2">
          <div className="h-5 w-32 bg-gray-200 rounded"></div>
          <div className="h-4 w-48 bg-gray-200 rounded"></div>
        </div>
      </div>
      <div className="space-y-4">
        <div>
          <div className="h-4 w-16 bg-gray-200 rounded mb-2"></div>
          <div className="h-10 w-full bg-gray-200 rounded"></div>
        </div>
        <div>
          <div className="h-4 w-20 bg-gray-200 rounded mb-2"></div>
          <div className="h-10 w-full bg-gray-200 rounded"></div>
        </div>
      </div>
    </div>
  </div>
);

// Loading spinner component
export const LoadingSpinner = ({ size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12'
  };

  return (
    <div className={`animate-spin ${sizeClasses[size]}`}>
      <svg className="w-full h-full text-dark-choco" fill="none" viewBox="0 0 24 24">
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        ></circle>
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        ></path>
      </svg>
    </div>
  );
};

// Full page loader
export const FullPageLoader = () => (
  <div className="fixed inset-0 bg-white bg-opacity-75 flex items-center justify-center z-50">
    <div className="text-center">
      <LoadingSpinner size="xl" />
      <p className="mt-4 text-gray-600">Loading...</p>
    </div>
  </div>
);

export default {
  ProductSkeleton,
  ProductGridSkeleton,
  StatsCardSkeleton,
  DashboardSkeleton,
  OrderSkeleton,
  RecentOrdersSkeleton,
  ReviewSkeleton,
  ProductReviewsSkeleton,
  AddressSkeleton,
  AddressesListSkeleton,
  ProfileSkeleton,
  LoadingSpinner,
  FullPageLoader
};
