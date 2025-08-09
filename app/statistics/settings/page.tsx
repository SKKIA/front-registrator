'use client'

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Typography } from '@/shared/ui/typography';
import { getApi } from '@/api';
import { AdminChartSettings } from './components/AdminChartSettings';
import { UserChartSettings } from './components/UserChartSettings';

// Types for chart configurations
export type ValDeviceType = 
  | 'signalRms'
  | 'intervalRms' 
  | 'intervalQuantile'
  | 'CHECKER'
  | 'COMBINED'
  | 'sd_card_state'
  | 'interval_count'
  | 'interval_width_hz'
  | 'decompositionLevels'
  | 'approximationRms'
  | 'decompositionRms'
  | 'signalQuantile'
  | 'approximationQuantile'
  | 'decompositionQuantile';

export type ChartType = 'LINEAR' | 'BAR' | 'PIE' | 'AREA' | 'SCATTER';

export type AdminChartConfiguration = {
  id: number;
  valDeviceType: ValDeviceType;
  chartName: string;
  chartType: ChartType;
  xAxisLabel: string;
  yAxisLabel: string;
  measurementUnit: string;
  active: boolean;
};

export type UserInfo = {
  id: string;
  username: string;
  roles: string[];
};

export default function SettingsPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'user' | 'admin'>('user');
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUserInfo();
  }, []);

  const loadUserInfo = async () => {
    try {
      // Try to get current user info to determine if they have admin role
      const res = await getApi<UserInfo>('auth/me');
      if (res.status === 'ok' && res.data) {
        setUserInfo(res.data);
        // If user is admin, default to admin tab
        if (res.data.roles.includes('ROLE_ADMIN')) {
          setActiveTab('admin');
        }
      }
    } catch (error) {
      console.error('Failed to load user info:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const isAdmin = userInfo?.roles.includes('ROLE_ADMIN') || false;

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        <Typography size="p" className="mt-4 text-gray-600">
          Загрузка настроек...
        </Typography>
      </div>
    );
  }

  return (
    <main className="flex flex-col w-full px-5 md:px-[100px] py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
          >
            ← Назад
          </button>
          <Typography size="h1">Настройки графиков</Typography>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex border-b border-gray-200 mb-6">
        <button
          onClick={() => setActiveTab('user')}
          className={`px-6 py-3 font-medium text-sm border-b-2 transition-colors ${
            activeTab === 'user'
              ? 'border-blue-500 text-blue-600'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Пользовательские настройки
        </button>
        {isAdmin && (
          <button
            onClick={() => setActiveTab('admin')}
            className={`px-6 py-3 font-medium text-sm border-b-2 transition-colors ${
              activeTab === 'admin'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Настройки по умолчанию (Админ)
          </button>
        )}
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        {activeTab === 'user' && (
          <UserChartSettings userInfo={userInfo} />
        )}
        {activeTab === 'admin' && isAdmin && (
          <AdminChartSettings />
        )}
      </div>
    </main>
  );
}