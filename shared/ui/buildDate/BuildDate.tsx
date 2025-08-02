"use client"
import React from 'react';
import { getBuildDate } from '@/helpers/getBuildDate';

/**
 * Component that displays the build date or "dev" for development mode
 */
export const BuildDate: React.FC = () => {
  const buildDate = getBuildDate();
  
  return (
    <div className="text-sm text-gray-600 font-medium">
      {buildDate}
    </div>
  );
};