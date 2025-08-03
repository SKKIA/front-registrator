'use client'

import React from 'react';
import Link from 'next/link';
import { STATISTICS_SITE, NEW_CHARTS_SITE } from '@/config/links';
import ChartSettings from '../components/ChartSettings';
import { useSearchParams } from 'next/navigation';

export default function SettingsPage() {
    const searchParams = useSearchParams();
    const deviceId = searchParams.get('deviceId');

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="container mx-auto px-4">
                {/* Back Navigation */}
                <div className="mb-6">
                    <Link 
                        href={deviceId ? `${NEW_CHARTS_SITE}/${deviceId}` : NEW_CHARTS_SITE}
                        className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium"
                    >
                        ← Вернуться к графикам
                    </Link>
                </div>

                {/* Settings Component */}
                <ChartSettings 
                    deviceId={deviceId || undefined}
                    onSave={() => {
                        // Optional: Show success message or redirect
                        console.log('Settings saved successfully');
                    }}
                />
            </div>
        </div>
    );
}