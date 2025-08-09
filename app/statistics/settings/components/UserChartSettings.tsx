'use client'

import React, { useState, useEffect } from 'react';
import { Typography } from '@/shared/ui/typography';
import { getApi, postApi, putApi, deleteApi } from '@/api';
import Select from '@/shared/ui/input/Select';
import { AdminChartConfiguration, ValDeviceType, ChartType, UserInfo } from '../page';

const CHART_TYPE_OPTIONS = [
  { label: 'Линейный график', value: 'LINEAR' },
  { label: 'Столбчатая диаграмма', value: 'BAR' },
  { label: 'Круговая диаграмма', value: 'PIE' },
  { label: 'Диаграмма с областями', value: 'AREA' },
  { label: 'Точечная диаграмма', value: 'SCATTER' }
];

const VAL_DEVICE_TYPE_LABELS: Record<ValDeviceType, string> = {
  signalRms: 'Среднеквадратичное значение сигнала',
  intervalRms: 'СКЗ по интервалам',
  intervalQuantile: 'Квантили по интервалам',
  CHECKER: 'Проверочное устройство',
  COMBINED: 'Комбинированные данные',
  sd_card_state: 'Состояние SD карты',
  interval_count: 'Количество интервалов',
  interval_width_hz: 'Ширина интервала (Гц)',
  decompositionLevels: 'Уровни декомпозиции',
  approximationRms: 'СКЗ аппроксимации',
  decompositionRms: 'СКЗ декомпозиции',
  signalQuantile: 'Квантиль сигнала',
  approximationQuantile: 'Квантиль аппроксимации',
  decompositionQuantile: 'Квантили декомпозиции'
};

type UserChartConfiguration = {
  id: number;
  chartType: string;
  deviceId?: string;
  configurationJson: string;
  active: boolean;
};

type UserChartOverride = {
  valDeviceType: ValDeviceType;
  chartName?: string;
  chartType?: ChartType;
  xAxisLabel?: string;
  yAxisLabel?: string;
  measurementUnit?: string;
  isOverridden: boolean;
};

interface UserChartSettingsProps {
  userInfo: UserInfo | null;
}

export const UserChartSettings: React.FC<UserChartSettingsProps> = ({ userInfo }) => {
  const [defaultConfigurations, setDefaultConfigurations] = useState<AdminChartConfiguration[]>([]);
  const [userOverrides, setUserOverrides] = useState<UserChartOverride[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingConfig, setEditingConfig] = useState<UserChartOverride | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  useEffect(() => {
    if (userInfo) {
      loadConfigurations();
    }
  }, [userInfo]);

  const loadConfigurations = async () => {
    try {
      setIsLoading(true);
      
      // Load default admin configurations
      const adminRes = await getApi<AdminChartConfiguration[]>('statistics-settings/admin/configurations');
      if (adminRes.status === 'ok' && adminRes.data) {
        setDefaultConfigurations(adminRes.data);
        
        // Load user overrides
        const userRes = await getApi<UserChartConfiguration[]>('statistics-settings/user/configurations');
        if (userRes.status === 'ok' && userRes.data) {
          // Convert user configurations to overrides format
          const overrides = adminRes.data.map(adminConfig => {
            const userConfig = userRes.data!.find(uc => uc.chartType === adminConfig.valDeviceType);
            
            if (userConfig) {
              try {
                const parsedConfig = JSON.parse(userConfig.configurationJson);
                return {
                  valDeviceType: adminConfig.valDeviceType,
                  chartName: parsedConfig.chartName || adminConfig.chartName,
                  chartType: parsedConfig.chartType || adminConfig.chartType,
                  xAxisLabel: parsedConfig.xAxisLabel || adminConfig.xAxisLabel,
                  yAxisLabel: parsedConfig.yAxisLabel || adminConfig.yAxisLabel,
                  measurementUnit: parsedConfig.measurementUnit || adminConfig.measurementUnit,
                  isOverridden: true
                };
              } catch (e) {
                console.error('Failed to parse user configuration:', e);
                return {
                  valDeviceType: adminConfig.valDeviceType,
                  chartName: adminConfig.chartName,
                  chartType: adminConfig.chartType,
                  xAxisLabel: adminConfig.xAxisLabel,
                  yAxisLabel: adminConfig.yAxisLabel,
                  measurementUnit: adminConfig.measurementUnit,
                  isOverridden: false
                };
              }
            } else {
              return {
                valDeviceType: adminConfig.valDeviceType,
                chartName: adminConfig.chartName,
                chartType: adminConfig.chartType,
                xAxisLabel: adminConfig.xAxisLabel,
                yAxisLabel: adminConfig.yAxisLabel,
                measurementUnit: adminConfig.measurementUnit,
                isOverridden: false
              };
            }
          });
          
          setUserOverrides(overrides);
        }
      } else {
        setErrorMessage('Не удалось загрузить конфигурации');
      }
    } catch (error) {
      console.error('Failed to load configurations:', error);
      setErrorMessage('Ошибка при загрузке конфигураций');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (override: UserChartOverride) => {
    setEditingConfig({ ...override });
    setSuccessMessage('');
    setErrorMessage('');
  };

  const handleSave = async () => {
    if (!editingConfig || !userInfo) return;

    try {
      setIsSaving(true);
      
      const configData = {
        chartType: editingConfig.valDeviceType,
        deviceId: null, // Global user setting
        configurationJson: JSON.stringify({
          chartName: editingConfig.chartName,
          chartType: editingConfig.chartType,
          xAxisLabel: editingConfig.xAxisLabel,
          yAxisLabel: editingConfig.yAxisLabel,
          measurementUnit: editingConfig.measurementUnit
        })
      };

      const res = await postApi('statistics-settings/user/configurations', undefined, configData);

      if (res.status === 'ok') {
        setSuccessMessage('Персональные настройки успешно сохранены');
        setEditingConfig(null);
        await loadConfigurations(); // Reload to get updated data
      } else {
        setErrorMessage('Не удалось сохранить настройки');
      }
    } catch (error) {
      console.error('Failed to save user configuration:', error);
      setErrorMessage('Ошибка при сохранении настроек');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setEditingConfig(null);
    setSuccessMessage('');
    setErrorMessage('');
  };

  const handleReset = async (valDeviceType: ValDeviceType) => {
    if (!userInfo) return;

    try {
      setIsSaving(true);
      
      // Delete user override to fall back to admin default
      const res = await deleteApi(`statistics-settings/user/configurations/by-type/${valDeviceType}`);
      
      if (res.status === 'ok') {
        setSuccessMessage('Настройки сброшены к значениям по умолчанию');
        await loadConfigurations();
      } else {
        setErrorMessage('Не удалось сбросить настройки');
      }
    } catch (error) {
      console.error('Failed to reset user configuration:', error);
      setErrorMessage('Ошибка при сбросе настроек');
    } finally {
      setIsSaving(false);
    }
  };

  if (!userInfo) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <Typography size="p" className="text-gray-600">
          Необходимо войти в систему для управления персональными настройками
        </Typography>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
        <Typography size="p" className="mt-4 text-gray-600">
          Загрузка настроек...
        </Typography>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <Typography size="h2" className="mb-2">
          Персональные настройки графиков
        </Typography>
        <Typography size="p" className="text-gray-600">
          Здесь вы можете переопределить настройки графиков только для себя. 
          Если настройка не переопределена, используется значение по умолчанию.
        </Typography>
      </div>

      {/* Success/Error Messages */}
      {successMessage && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
          {successMessage}
        </div>
      )}
      {errorMessage && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {errorMessage}
        </div>
      )}

      {/* Configuration List */}
      <div className="space-y-4">
        {userOverrides.map((override) => {
          const defaultConfig = defaultConfigurations.find(dc => dc.valDeviceType === override.valDeviceType);
          
          return (
            <div key={override.valDeviceType} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <Typography size="h3" className="font-semibold">
                      {VAL_DEVICE_TYPE_LABELS[override.valDeviceType]}
                    </Typography>
                    {override.isOverridden && (
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                        Переопределено
                      </span>
                    )}
                  </div>
                  <Typography size="p" className="text-gray-500 text-sm">
                    {override.valDeviceType}
                  </Typography>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(override)}
                    disabled={editingConfig?.valDeviceType === override.valDeviceType}
                    className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50 text-sm"
                  >
                    {override.isOverridden ? 'Изменить' : 'Переопределить'}
                  </button>
                  {override.isOverridden && (
                    <button
                      onClick={() => handleReset(override.valDeviceType)}
                      disabled={isSaving}
                      className="px-3 py-1 bg-gray-500 text-white rounded hover:bg-gray-600 disabled:opacity-50 text-sm"
                    >
                      Сбросить
                    </button>
                  )}
                </div>
              </div>

              {editingConfig?.valDeviceType === override.valDeviceType ? (
                // Edit Form
                <div className="space-y-4 bg-gray-50 p-4 rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Название графика
                      </label>
                      <input
                        type="text"
                        value={editingConfig.chartName || ''}
                        onChange={(e) => setEditingConfig({
                          ...editingConfig,
                          chartName: e.target.value
                        })}
                        placeholder={defaultConfig?.chartName}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Тип графика
                      </label>
                      <Select
                        options={CHART_TYPE_OPTIONS}
                        initValue={CHART_TYPE_OPTIONS.find(opt => opt.value === (editingConfig.chartType || defaultConfig?.chartType || 'LINEAR'))}
                        onChange={(option) => setEditingConfig({
                          ...editingConfig,
                          chartType: option.value as ChartType
                        })}
                        className="w-full"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Подпись оси X
                      </label>
                      <input
                        type="text"
                        value={editingConfig.xAxisLabel || ''}
                        onChange={(e) => setEditingConfig({
                          ...editingConfig,
                          xAxisLabel: e.target.value
                        })}
                        placeholder={defaultConfig?.xAxisLabel}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Подпись оси Y
                      </label>
                      <input
                        type="text"
                        value={editingConfig.yAxisLabel || ''}
                        onChange={(e) => setEditingConfig({
                          ...editingConfig,
                          yAxisLabel: e.target.value
                        })}
                        placeholder={defaultConfig?.yAxisLabel}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Единица измерения
                      </label>
                      <input
                        type="text"
                        value={editingConfig.measurementUnit || ''}
                        onChange={(e) => setEditingConfig({
                          ...editingConfig,
                          measurementUnit: e.target.value
                        })}
                        placeholder={defaultConfig?.measurementUnit}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <button
                      onClick={handleSave}
                      disabled={isSaving}
                      className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50"
                    >
                      {isSaving ? 'Сохранение...' : 'Сохранить'}
                    </button>
                    <button
                      onClick={handleCancel}
                      disabled={isSaving}
                      className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 disabled:opacity-50"
                    >
                      Отмена
                    </button>
                  </div>
                </div>
              ) : (
                // Display Current Values with Default Comparison
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-700">Название:</span>
                      <p className="text-gray-900">{override.chartName}</p>
                      {!override.isOverridden && (
                        <p className="text-gray-500 text-xs">(по умолчанию)</p>
                      )}
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Тип:</span>
                      <p className="text-gray-900">
                        {CHART_TYPE_OPTIONS.find(opt => opt.value === override.chartType)?.label || override.chartType}
                      </p>
                      {!override.isOverridden && (
                        <p className="text-gray-500 text-xs">(по умолчанию)</p>
                      )}
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Ось X:</span>
                      <p className="text-gray-900">{override.xAxisLabel}</p>
                      {!override.isOverridden && (
                        <p className="text-gray-500 text-xs">(по умолчанию)</p>
                      )}
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Ось Y:</span>
                      <p className="text-gray-900">{override.yAxisLabel}</p>
                      {!override.isOverridden && (
                        <p className="text-gray-500 text-xs">(по умолчанию)</p>
                      )}
                    </div>
                    <div className="md:col-span-2 lg:col-span-4">
                      <span className="font-medium text-gray-700">Единица измерения:</span>
                      <p className="text-gray-900">{override.measurementUnit || 'Не указана'}</p>
                      {!override.isOverridden && (
                        <p className="text-gray-500 text-xs">(по умолчанию)</p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};