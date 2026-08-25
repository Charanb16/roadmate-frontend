import React from 'react';

export function Skeleton({ className = '' }) {
  return <div className={`bg-road-800/80 rounded-xl animate-shimmer ${className}`} />;
}
