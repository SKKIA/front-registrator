'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface UserChartConfiguration {
    id: string;
    userId: string;
    chartType: string;
    deviceId?: string;
    chartTitle?: string;
    xAxisLabel?: string;
    yAxisLabel?: string;
    measurementUnit?: string;
    configurationJson?: string;
    active: boolean;
}

interface CreateUserChartConfiguration {
    chartType: string;
    deviceId?: string;
    chartTitle?: string;
    xAxisLabel?: string;
    yAxisLabel?: string;
    measurementUnit?: string;
    configurationJson?: string;
}

const CHART_TYPES = [
    { value: 'WaveletStat', label: 'Wavelet Statistics (1 Channel)' },
    { value: 'Wavelet3ChStat', label: 'Wavelet Statistics (3 Channels)' },
    { value: 'fftStat', label: 'FFT Statistics (1 Channel)' },
    { value: 'fft3chStat', label: 'FFT Statistics (3 Channels)' }
];

export default function ChartSettingsPage() {
    const router = useRouter();
    const [configurations, setConfigurations] = useState<UserChartConfiguration[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [editingConfig, setEditingConfig] = useState<UserChartConfiguration | null>(null);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [formData, setFormData] = useState<CreateUserChartConfiguration>({
        chartType: 'WaveletStat',
        deviceId: '',
        chartTitle: '',
        xAxisLabel: '',
        yAxisLabel: '',
        measurementUnit: '',
        configurationJson: ''
    });

    useEffect(() => {
        fetchConfigurations();
    }, []);

    const fetchConfigurations = async () => {
        try {
            const response = await fetch('/api/statistics/user/configurations', {
                credentials: 'include'
            });
            if (response.ok) {
                const data = await response.json();
                setConfigurations(data);
            } else {
                setError('Failed to fetch configurations');
            }
        } catch (err) {
            setError('Error fetching configurations');
        } finally {
            setLoading(false);
        }
    };

    const handleSaveConfiguration = async () => {
        try {
            const response = await fetch('/api/statistics/user/configurations', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                await fetchConfigurations();
                setShowCreateForm(false);
                setEditingConfig(null);
                resetForm();
            } else {
                setError('Failed to save configuration');
            }
        } catch (err) {
            setError('Error saving configuration');
        }
    };

    const handleDeleteConfiguration = async (configId: string) => {
        if (!confirm('Are you sure you want to delete this configuration?')) {
            return;
        }

        try {
            const response = await fetch(`/api/statistics/user/configurations/${configId}`, {
                method: 'DELETE',
                credentials: 'include'
            });

            if (response.ok) {
                await fetchConfigurations();
            } else {
                setError('Failed to delete configuration');
            }
        } catch (err) {
            setError('Error deleting configuration');
        }
    };

    const handleResetToDefaults = async (chartType: string, deviceId?: string) => {
        if (!confirm('Are you sure you want to reset this configuration to defaults?')) {
            return;
        }

        try {
            const params = new URLSearchParams({ chartType });
            if (deviceId) {
                params.append('deviceId', deviceId);
            }

            const response = await fetch(`/api/statistics/user/configurations/reset?${params}`, {
                method: 'POST',
                credentials: 'include'
            });

            if (response.ok) {
                await fetchConfigurations();
            } else {
                setError('Failed to reset configuration');
            }
        } catch (err) {
            setError('Error resetting configuration');
        }
    };

    const resetForm = () => {
        setFormData({
            chartType: 'WaveletStat',
            deviceId: '',
            chartTitle: '',
            xAxisLabel: '',
            yAxisLabel: '',
            measurementUnit: '',
            configurationJson: ''
        });
    };

    const startEdit = (config: UserChartConfiguration) => {
        setEditingConfig(config);
        setFormData({
            chartType: config.chartType,
            deviceId: config.deviceId || '',
            chartTitle: config.chartTitle || '',
            xAxisLabel: config.xAxisLabel || '',
            yAxisLabel: config.yAxisLabel || '',
            measurementUnit: config.measurementUnit || '',
            configurationJson: config.configurationJson || ''
        });
        setShowCreateForm(true);
    };

    if (loading) {
        return <div className="p-6">Loading...</div>;
    }

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Chart Configuration Settings</h1>
                <div className="space-x-2">
                    <button
                        onClick={() => router.back()}
                        className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
                    >
                        Back
                    </button>
                    <button
                        onClick={() => {
                            setShowCreateForm(true);
                            setEditingConfig(null);
                            resetForm();
                        }}
                        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                    >
                        Add Configuration
                    </button>
                </div>
            </div>

            {error && (
                <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
                    {error}
                </div>
            )}

            {/* Configuration Form */}
            {showCreateForm && (
                <div className="mb-6 p-6 bg-gray-50 rounded-lg border">
                    <h2 className="text-lg font-semibold mb-4">
                        {editingConfig ? 'Edit Configuration' : 'Create New Configuration'}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Chart Type</label>
                            <select
                                value={formData.chartType}
                                onChange={(e) => setFormData({ ...formData, chartType: e.target.value })}
                                className="w-full p-2 border rounded"
                                disabled={!!editingConfig}
                            >
                                {CHART_TYPES.map(type => (
                                    <option key={type.value} value={type.value}>
                                        {type.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Device ID (Optional)</label>
                            <input
                                type="text"
                                value={formData.deviceId}
                                onChange={(e) => setFormData({ ...formData, deviceId: e.target.value })}
                                className="w-full p-2 border rounded"
                                placeholder="Leave empty for global configuration"
                                disabled={!!editingConfig}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Chart Title</label>
                            <input
                                type="text"
                                value={formData.chartTitle}
                                onChange={(e) => setFormData({ ...formData, chartTitle: e.target.value })}
                                className="w-full p-2 border rounded"
                                placeholder="Custom chart title"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Measurement Unit</label>
                            <input
                                type="text"
                                value={formData.measurementUnit}
                                onChange={(e) => setFormData({ ...formData, measurementUnit: e.target.value })}
                                className="w-full p-2 border rounded"
                                placeholder="e.g., Hz, V, A"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">X-Axis Label</label>
                            <input
                                type="text"
                                value={formData.xAxisLabel}
                                onChange={(e) => setFormData({ ...formData, xAxisLabel: e.target.value })}
                                className="w-full p-2 border rounded"
                                placeholder="Custom X-axis label"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Y-Axis Label</label>
                            <input
                                type="text"
                                value={formData.yAxisLabel}
                                onChange={(e) => setFormData({ ...formData, yAxisLabel: e.target.value })}
                                className="w-full p-2 border rounded"
                                placeholder="Custom Y-axis label"
                            />
                        </div>
                    </div>
                    <div className="mt-4 flex space-x-2">
                        <button
                            onClick={handleSaveConfiguration}
                            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                        >
                            Save Configuration
                        </button>
                        <button
                            onClick={() => {
                                setShowCreateForm(false);
                                setEditingConfig(null);
                                resetForm();
                            }}
                            className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}

            {/* Configurations List */}
            <div className="space-y-4">
                <h2 className="text-lg font-semibold">Your Chart Configurations</h2>
                {configurations.length === 0 ? (
                    <p className="text-gray-500">No custom configurations found. Charts will use default settings.</p>
                ) : (
                    configurations.map((config) => (
                        <div key={config.id} className="p-4 bg-white border rounded-lg shadow-sm">
                            <div className="flex justify-between items-start">
                                <div className="flex-1">
                                    <h3 className="font-medium text-lg">
                                        {CHART_TYPES.find(t => t.value === config.chartType)?.label || config.chartType}
                                    </h3>
                                    {config.deviceId && (
                                        <p className="text-sm text-gray-600">Device: {config.deviceId}</p>
                                    )}
                                    <div className="mt-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 text-sm">
                                        {config.chartTitle && (
                                            <div>
                                                <span className="font-medium">Title:</span> {config.chartTitle}
                                            </div>
                                        )}
                                        {config.measurementUnit && (
                                            <div>
                                                <span className="font-medium">Unit:</span> {config.measurementUnit}
                                            </div>
                                        )}
                                        {config.xAxisLabel && (
                                            <div>
                                                <span className="font-medium">X-Axis:</span> {config.xAxisLabel}
                                            </div>
                                        )}
                                        {config.yAxisLabel && (
                                            <div>
                                                <span className="font-medium">Y-Axis:</span> {config.yAxisLabel}
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className="flex space-x-2 ml-4">
                                    <button
                                        onClick={() => startEdit(config)}
                                        className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleResetToDefaults(config.chartType, config.deviceId)}
                                        className="px-3 py-1 bg-yellow-500 text-white text-sm rounded hover:bg-yellow-600"
                                    >
                                        Reset
                                    </button>
                                    <button
                                        onClick={() => handleDeleteConfiguration(config.id)}
                                        className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}