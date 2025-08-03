import React, { useState, useEffect } from 'react';
import { 
    getUserEffectiveSettings, 
    saveUserConfiguration, 
    resetToDefaults,
    getDeviceTypes,
    getChartTypes,
    IUserChartConfigurationDto,
    ICreateUserChartConfigurationDto
} from '@/api/userChartConfiguration';

interface ChartSettingsProps {
    deviceId?: string;
    onClose?: () => void;
    onSave?: (settings: IUserChartConfigurationDto[]) => void;
}

const ChartSettings: React.FC<ChartSettingsProps> = ({ deviceId, onClose, onSave }) => {
    const [settings, setSettings] = useState<IUserChartConfigurationDto[]>([]);
    const [deviceTypes, setDeviceTypes] = useState<Record<string, string>>({});
    const [chartTypes, setChartTypes] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState<boolean>(true);
    const [saving, setSaving] = useState<boolean>(false);
    const [error, setError] = useState<string>('');
    const [editingConfig, setEditingConfig] = useState<IUserChartConfigurationDto | null>(null);

    // Load initial data
    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        setLoading(true);
        setError('');

        try {
            // Load effective settings, device types, and chart types in parallel
            const [settingsResponse, deviceTypesResponse, chartTypesResponse] = await Promise.all([
                getUserEffectiveSettings(),
                getDeviceTypes(),
                getChartTypes()
            ]);

            if (settingsResponse.status === 'ok' && settingsResponse.data) {
                setSettings(settingsResponse.data);
            } else {
                setError(settingsResponse.message || 'Failed to load settings');
            }

            if (deviceTypesResponse.status === 'ok' && deviceTypesResponse.data) {
                setDeviceTypes(deviceTypesResponse.data);
            }

            if (chartTypesResponse.status === 'ok' && chartTypesResponse.data) {
                setChartTypes(chartTypesResponse.data);
            }
        } catch (err) {
            setError('Error loading chart settings');
            console.error('Error loading chart settings:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (config: IUserChartConfigurationDto) => {
        setEditingConfig({ ...config });
    };

    const handleSave = async (config: IUserChartConfigurationDto) => {
        setSaving(true);
        setError('');

        try {
            const saveData: ICreateUserChartConfigurationDto = {
                chartType: config.chartType,
                deviceId: deviceId,
                chartTitle: config.chartTitle,
                xAxisLabel: config.xAxisLabel,
                yAxisLabel: config.yAxisLabel,
                measurementUnit: config.measurementUnit,
                configurationJson: config.configurationJson
            };

            const response = await saveUserConfiguration(saveData);
            
            if (response.status === 'ok') {
                // Reload settings to get updated data
                await loadData();
                setEditingConfig(null);
                
                if (onSave) {
                    onSave(settings);
                }
            } else {
                setError(response.message || 'Failed to save configuration');
            }
        } catch (err) {
            setError('Error saving configuration');
            console.error('Error saving configuration:', err);
        } finally {
            setSaving(false);
        }
    };

    const handleReset = async (chartType: string) => {
        setSaving(true);
        setError('');

        try {
            const response = await resetToDefaults(chartType, deviceId);
            
            if (response.status === 'ok') {
                // Reload settings to get updated data
                await loadData();
                
                if (onSave) {
                    onSave(settings);
                }
            } else {
                setError(response.message || 'Failed to reset to defaults');
            }
        } catch (err) {
            setError('Error resetting to defaults');
            console.error('Error resetting to defaults:', err);
        } finally {
            setSaving(false);
        }
    };

    const handleInputChange = (field: keyof IUserChartConfigurationDto, value: string) => {
        if (editingConfig) {
            setEditingConfig({
                ...editingConfig,
                [field]: value
            });
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center p-8">
                <div className="text-lg">Загрузка настроек графиков...</div>
            </div>
        );
    }

    return (
        <div className="chart-settings p-6 bg-white rounded-lg shadow-lg max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                    Настройки графиков {deviceId ? `для устройства ${deviceId}` : ''}
                </h2>
                {onClose && (
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700 text-xl font-bold"
                    >
                        ×
                    </button>
                )}
            </div>

            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    {error}
                </div>
            )}

            <div className="space-y-4">
                {settings.map((config) => (
                    <div key={config.chartType} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex justify-between items-start mb-3">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-800">
                                    {deviceTypes[config.chartType] || config.chartType}
                                </h3>
                                <p className="text-sm text-gray-600">
                                    Тип: {config.chartType}
                                </p>
                            </div>
                            <div className="flex space-x-2">
                                <button
                                    onClick={() => handleEdit(config)}
                                    className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
                                    disabled={saving}
                                >
                                    Редактировать
                                </button>
                                <button
                                    onClick={() => handleReset(config.chartType)}
                                    className="px-3 py-1 bg-gray-500 text-white rounded hover:bg-gray-600 text-sm"
                                    disabled={saving}
                                >
                                    Сбросить
                                </button>
                            </div>
                        </div>

                        {editingConfig && editingConfig.chartType === config.chartType ? (
                            <div className="space-y-3 bg-gray-50 p-4 rounded">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Название графика
                                    </label>
                                    <input
                                        type="text"
                                        value={editingConfig.chartTitle}
                                        onChange={(e) => handleInputChange('chartTitle', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Подпись оси X
                                    </label>
                                    <input
                                        type="text"
                                        value={editingConfig.xAxisLabel}
                                        onChange={(e) => handleInputChange('xAxisLabel', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Подпись оси Y
                                    </label>
                                    <input
                                        type="text"
                                        value={editingConfig.yAxisLabel}
                                        onChange={(e) => handleInputChange('yAxisLabel', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Единица измерения
                                    </label>
                                    <input
                                        type="text"
                                        value={editingConfig.measurementUnit}
                                        onChange={(e) => handleInputChange('measurementUnit', e.target.value)}
                                        className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                                <div className="flex space-x-2 pt-2">
                                    <button
                                        onClick={() => handleSave(editingConfig)}
                                        className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                                        disabled={saving}
                                    >
                                        {saving ? 'Сохранение...' : 'Сохранить'}
                                    </button>
                                    <button
                                        onClick={() => setEditingConfig(null)}
                                        className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
                                        disabled={saving}
                                    >
                                        Отмена
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <span className="font-medium text-gray-600">Название:</span>
                                    <span className="ml-2 text-gray-800">{config.chartTitle}</span>
                                </div>
                                <div>
                                    <span className="font-medium text-gray-600">Единица измерения:</span>
                                    <span className="ml-2 text-gray-800">{config.measurementUnit}</span>
                                </div>
                                <div>
                                    <span className="font-medium text-gray-600">Ось X:</span>
                                    <span className="ml-2 text-gray-800">{config.xAxisLabel}</span>
                                </div>
                                <div>
                                    <span className="font-medium text-gray-600">Ось Y:</span>
                                    <span className="ml-2 text-gray-800">{config.yAxisLabel}</span>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {settings.length === 0 && !loading && (
                <div className="text-center py-8 text-gray-500">
                    Настройки графиков не найдены
                </div>
            )}
        </div>
    );
};

export default ChartSettings;