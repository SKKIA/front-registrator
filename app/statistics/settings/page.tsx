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

interface AdminChartConfiguration {
    id: string;
    valDeviceType: string;
    chartName: string;
    xAxisLabel?: string;
    yAxisLabel?: string;
    measurementUnit?: string;
    chartType: string;
    active: boolean;
}

interface AllUsersSettings {
    [userId: string]: UserChartConfiguration[];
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

interface DeviceType {
    [key: string]: string;
}

interface ChartTypeOption {
    [key: string]: string;
}

export default function ChartSettingsPage() {
    const router = useRouter();
    const [configurations, setConfigurations] = useState<UserChartConfiguration[]>([]);
    const [adminConfigurations, setAdminConfigurations] = useState<AdminChartConfiguration[]>([]);
    const [allUsersSettings, setAllUsersSettings] = useState<AllUsersSettings>({});
    const [deviceTypes, setDeviceTypes] = useState<DeviceType>({});
    const [chartTypes, setChartTypes] = useState<ChartTypeOption>({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isAdmin, setIsAdmin] = useState(false);
    const [editingConfig, setEditingConfig] = useState<UserChartConfiguration | null>(null);
    const [editingAdminConfig, setEditingAdminConfig] = useState<AdminChartConfiguration | null>(null);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [formData, setFormData] = useState<CreateUserChartConfiguration>({
        chartType: '',
        deviceId: '',
        chartTitle: '',
        xAxisLabel: '',
        yAxisLabel: '',
        measurementUnit: '',
        configurationJson: ''
    });
    const [adminFormData, setAdminFormData] = useState({
        valDeviceType: '',
        chartName: '',
        xAxisLabel: '',
        yAxisLabel: '',
        measurementUnit: '',
        chartType: 'LINEAR'
    });

    useEffect(() => {
        fetchConfigurations();
    }, []);

    const fetchConfigurations = async () => {
        try {
            // Fetch device types and chart types
            const [deviceTypesResponse, chartTypesResponse] = await Promise.all([
                fetch('/api/statistics/device-types', { credentials: 'include' }),
                fetch('/api/statistics/chart-types', { credentials: 'include' })
            ]);

            if (deviceTypesResponse.ok && chartTypesResponse.ok) {
                const deviceTypesData = await deviceTypesResponse.json();
                const chartTypesData = await chartTypesResponse.json();
                setDeviceTypes(deviceTypesData);
                setChartTypes(chartTypesData);
            }

            // Fetch user's effective settings (current parameters with admin defaults)
            const userEffectiveResponse = await fetch('/api/statistics/user/effective-settings', {
                credentials: 'include'
            });
            if (userEffectiveResponse.ok) {
                const effectiveData = await userEffectiveResponse.json();
                setConfigurations(effectiveData);
            }

            // Try to fetch admin configurations to determine if user is admin
            try {
                const adminConfigResponse = await fetch('/api/statistics/admin/configurations', {
                    credentials: 'include'
                });
                if (adminConfigResponse.ok) {
                    const adminData = await adminConfigResponse.json();
                    setAdminConfigurations(adminData);
                    setIsAdmin(true);

                    // If user is admin, also fetch all users' settings
                    try {
                        const allUsersResponse = await fetch('/api/statistics/admin/users-settings', {
                            credentials: 'include'
                        });
                        if (allUsersResponse.ok) {
                            const allUsersData = await allUsersResponse.json();
                            setAllUsersSettings(allUsersData);
                        }
                    } catch (usersErr) {
                        console.error('Failed to fetch all users settings:', usersErr);
                    }
                } else if (adminConfigResponse.status === 403) {
                    // User is not admin
                    setIsAdmin(false);
                }
            } catch (adminErr) {
                // User is not admin or admin endpoints are not accessible
                setIsAdmin(false);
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

    // Admin form handling functions
    const handleSaveAdminConfiguration = async () => {
        try {
            const params = new URLSearchParams({
                chartName: adminFormData.chartName,
                chartType: adminFormData.chartType
            });
            
            if (adminFormData.xAxisLabel) params.append('xAxisLabel', adminFormData.xAxisLabel);
            if (adminFormData.yAxisLabel) params.append('yAxisLabel', adminFormData.yAxisLabel);
            if (adminFormData.measurementUnit) params.append('measurementUnit', adminFormData.measurementUnit);

            const response = await fetch(`/api/statistics/admin/configurations/${adminFormData.valDeviceType}?${params}`, {
                method: 'PUT',
                credentials: 'include'
            });

            if (response.ok) {
                await fetchConfigurations();
                setShowCreateForm(false);
                setEditingAdminConfig(null);
                resetAdminForm();
            } else {
                setError('Failed to save admin configuration');
            }
        } catch (err) {
            setError('Error saving admin configuration');
        }
    };

    const handleResetAdminConfiguration = async (valDeviceType: string) => {
        if (!confirm('Are you sure you want to reset this admin configuration to defaults?')) {
            return;
        }

        try {
            const response = await fetch(`/api/statistics/admin/configurations/${valDeviceType}/reset`, {
                method: 'POST',
                credentials: 'include'
            });

            if (response.ok) {
                await fetchConfigurations();
            } else {
                setError('Failed to reset admin configuration');
            }
        } catch (err) {
            setError('Error resetting admin configuration');
        }
    };

    const resetForm = () => {
        setFormData({
            chartType: Object.keys(deviceTypes)[0] || '',
            deviceId: '',
            chartTitle: '',
            xAxisLabel: '',
            yAxisLabel: '',
            measurementUnit: '',
            configurationJson: ''
        });
    };

    const resetAdminForm = () => {
        setAdminFormData({
            valDeviceType: '',
            chartName: '',
            xAxisLabel: '',
            yAxisLabel: '',
            measurementUnit: '',
            chartType: 'LINEAR'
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

    const startEditAdmin = (config: AdminChartConfiguration) => {
        setEditingAdminConfig(config);
        setAdminFormData({
            valDeviceType: config.valDeviceType,
            chartName: config.chartName,
            xAxisLabel: config.xAxisLabel || '',
            yAxisLabel: config.yAxisLabel || '',
            measurementUnit: config.measurementUnit || '',
            chartType: config.chartType
        });
        setShowCreateForm(true);
    };

    if (loading) {
        return <div className="p-6">Loading...</div>;
    }

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold">Chart Configuration Settings</h1>
                    {isAdmin && (
                        <p className="text-sm text-blue-600 mt-1">Administrator Mode - You can configure all chart settings</p>
                    )}
                </div>
                <div className="space-x-2">
                    <button
                        onClick={() => router.back()}
                        className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
                    >
                        Back
                    </button>
                    {isAdmin && (
                        <button
                            onClick={() => {
                                setShowCreateForm(true);
                                setEditingConfig(null);
                                setEditingAdminConfig(null);
                                resetAdminForm();
                            }}
                            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                        >
                            Configure Admin Settings
                        </button>
                    )}
                    <button
                        onClick={() => {
                            setShowCreateForm(true);
                            setEditingConfig(null);
                            setEditingAdminConfig(null);
                            resetForm();
                        }}
                        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                    >
                        Add User Configuration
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
                        {editingAdminConfig ? 'Edit Admin Configuration' : 
                         editingConfig ? 'Edit User Configuration' : 
                         (adminFormData.valDeviceType ? 'Create Admin Configuration' : 'Create User Configuration')}
                    </h2>
                    
                    {/* Admin Configuration Form */}
                    {(editingAdminConfig || adminFormData.valDeviceType) && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Device Type</label>
                                <select
                                    value={adminFormData.valDeviceType}
                                    onChange={(e) => setAdminFormData({ ...adminFormData, valDeviceType: e.target.value })}
                                    className="w-full p-2 border rounded"
                                    disabled={!!editingAdminConfig}
                                >
                                    <option value="">Select Device Type</option>
                                    {Object.entries(deviceTypes).map(([key, label]) => (
                                        <option key={key} value={key}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Chart Type</label>
                                <select
                                    value={adminFormData.chartType}
                                    onChange={(e) => setAdminFormData({ ...adminFormData, chartType: e.target.value })}
                                    className="w-full p-2 border rounded"
                                >
                                    {Object.entries(chartTypes).map(([key, label]) => (
                                        <option key={key} value={key}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Chart Name</label>
                                <input
                                    type="text"
                                    value={adminFormData.chartName}
                                    onChange={(e) => setAdminFormData({ ...adminFormData, chartName: e.target.value })}
                                    className="w-full p-2 border rounded"
                                    placeholder="Human-readable chart name"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Measurement Unit</label>
                                <input
                                    type="text"
                                    value={adminFormData.measurementUnit}
                                    onChange={(e) => setAdminFormData({ ...adminFormData, measurementUnit: e.target.value })}
                                    className="w-full p-2 border rounded"
                                    placeholder="e.g., Hz, V, A, %"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">X-Axis Label</label>
                                <input
                                    type="text"
                                    value={adminFormData.xAxisLabel}
                                    onChange={(e) => setAdminFormData({ ...adminFormData, xAxisLabel: e.target.value })}
                                    className="w-full p-2 border rounded"
                                    placeholder="X-axis label"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Y-Axis Label</label>
                                <input
                                    type="text"
                                    value={adminFormData.yAxisLabel}
                                    onChange={(e) => setAdminFormData({ ...adminFormData, yAxisLabel: e.target.value })}
                                    className="w-full p-2 border rounded"
                                    placeholder="Y-axis label"
                                />
                            </div>
                        </div>
                    )}

                    {/* User Configuration Form */}
                    {(editingConfig || (!adminFormData.valDeviceType && !editingAdminConfig)) && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Chart Type</label>
                                <select
                                    value={formData.chartType}
                                    onChange={(e) => setFormData({ ...formData, chartType: e.target.value })}
                                    className="w-full p-2 border rounded"
                                    disabled={!!editingConfig}
                                >
                                    <option value="">Select Chart Type</option>
                                    {Object.entries(deviceTypes).map(([key, label]) => (
                                        <option key={key} value={key}>
                                            {label}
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
                    )}

                    <div className="mt-4 flex space-x-2">
                        <button
                            onClick={editingAdminConfig || adminFormData.valDeviceType ? handleSaveAdminConfiguration : handleSaveConfiguration}
                            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                        >
                            Save Configuration
                        </button>
                        <button
                            onClick={() => {
                                setShowCreateForm(false);
                                setEditingConfig(null);
                                setEditingAdminConfig(null);
                                resetForm();
                                resetAdminForm();
                            }}
                            className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}

            {/* Admin Configurations List */}
            {isAdmin && (
                <div className="space-y-4 mb-8">
                    <h2 className="text-lg font-semibold text-red-600">Admin Chart Configurations</h2>
                    <p className="text-sm text-gray-600">These settings control the default appearance and behavior for all users.</p>
                    {adminConfigurations.length === 0 ? (
                        <p className="text-gray-500">No admin configurations found.</p>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {adminConfigurations.map((config) => (
                                <div key={config.id} className="p-4 bg-red-50 border border-red-200 rounded-lg shadow-sm">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-medium text-lg text-red-800">
                                            {config.chartName}
                                        </h3>
                                        <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded">
                                            {chartTypes[config.chartType] || config.chartType}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-600 mb-2">
                                        Type: {deviceTypes[config.valDeviceType] || config.valDeviceType}
                                    </p>
                                    <div className="text-sm space-y-1">
                                        {config.measurementUnit && (
                                            <div><span className="font-medium">Unit:</span> {config.measurementUnit}</div>
                                        )}
                                        {config.xAxisLabel && (
                                            <div><span className="font-medium">X-Axis:</span> {config.xAxisLabel}</div>
                                        )}
                                        {config.yAxisLabel && (
                                            <div><span className="font-medium">Y-Axis:</span> {config.yAxisLabel}</div>
                                        )}
                                    </div>
                                    <div className="flex space-x-2 mt-3">
                                        <button
                                            onClick={() => startEditAdmin(config)}
                                            className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleResetAdminConfiguration(config.valDeviceType)}
                                            className="px-3 py-1 bg-yellow-500 text-white text-sm rounded hover:bg-yellow-600"
                                        >
                                            Reset
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* All Users Settings (Admin Only) */}
            {isAdmin && Object.keys(allUsersSettings).length > 0 && (
                <div className="space-y-4 mb-8">
                    <h2 className="text-lg font-semibold text-purple-600">All Users&apos; Settings</h2>
                    <p className="text-sm text-gray-600">View and manage chart settings for all users in the system.</p>
                    {Object.entries(allUsersSettings).map(([userId, userConfigs]) => (
                        <div key={userId} className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                            <h3 className="font-medium text-lg text-purple-800 mb-3">
                                User ID: {userId} ({userConfigs.length} custom settings)
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                                {userConfigs.map((config) => (
                                    <div key={config.id} className="p-3 bg-white border border-purple-100 rounded shadow-sm">
                                        <div className="text-sm">
                                            <div className="font-medium text-purple-700">
                                                {deviceTypes[config.chartType] || config.chartType}
                                            </div>
                                            {config.deviceId && (
                                                <div className="text-gray-600">Device: {config.deviceId}</div>
                                            )}
                                            {config.chartTitle && (
                                                <div><span className="font-medium">Title:</span> {config.chartTitle}</div>
                                            )}
                                            {config.measurementUnit && (
                                                <div><span className="font-medium">Unit:</span> {config.measurementUnit}</div>
                                            )}
                                            {config.xAxisLabel && (
                                                <div><span className="font-medium">X-Axis:</span> {config.xAxisLabel}</div>
                                            )}
                                            {config.yAxisLabel && (
                                                <div><span className="font-medium">Y-Axis:</span> {config.yAxisLabel}</div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* User Configurations List */}
            <div className="space-y-4">
                <h2 className="text-lg font-semibold">Your Current Chart Settings</h2>
                <p className="text-sm text-gray-600">These are your current effective settings. Values shown are either your custom settings or admin defaults.</p>
                {configurations.length === 0 ? (
                    <p className="text-gray-500">Loading your current settings...</p>
                ) : (
                    configurations.map((config) => (
                        <div key={config.id} className="p-4 bg-white border rounded-lg shadow-sm">
                            <div className="flex justify-between items-start">
                                <div className="flex-1">
                                    <h3 className="font-medium text-lg">
                                        {deviceTypes[config.chartType] || config.chartType}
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