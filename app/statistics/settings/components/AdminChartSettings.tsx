'use client'

import React, { useState, useEffect } from 'react';
import { Typography } from '@/shared/ui/typography';
import { getApi, putApi } from '@/api';
import Select from '@/shared/ui/input/Select';
import { AdminChartConfiguration, ValDeviceType, ChartType } from '../page';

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

export const AdminChartSettings: React.FC = () => {
  const [configurations, setConfigurations] = useState<AdminChartConfiguration[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingConfig, setEditingConfig] = useState<AdminChartConfiguration | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  useEffect(() => {
    loadConfigurations();
  }, []);

  const loadConfigurations = async () => {
    try {
      setIsLoading(true);
      const res = await getApi<AdminChartConfiguration[]>('statistics-settings/admin/configurations');
      if (res.status === 'ok' && res.data) {
        setConfigurations(res.data);
      } else {
        setErrorMessage('Не удалось загрузить конфигурации');
      }
    } catch (error) {
      console.error('Failed to load admin configurations:', error);
      setErrorMessage('Ошибка при загрузке конфигураций');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (config: AdminChartConfiguration) => {
    setEditingConfig({ ...config });
    setSuccessMessage('');
    setErrorMessage('');
  };

  const handleSave = async () => {
    if (!editingConfig) return;

    try {
      setIsSaving(true);
      const res = await putApi(
        `statistics-settings/admin/configurations/${editingConfig.valDeviceType}`,
        undefined,
        {
          chartName: editingConfig.chartName,
          chartType: editingConfig.chartType,
          xAxisLabel: editingConfig.xAxisLabel,
          yAxisLabel: editingConfig.yAxisLabel,
          measurementUnit: editingConfig.measurementUnit
        }
      );

      if (res.status === 'ok') {
        setSuccessMessage('Конфигурация успешно сохранена');
        setEditingConfig(null);
        await loadConfigurations(); // Reload to get updated data
      } else {
        setErrorMessage('Не удалось сохранить конфигурацию');
      }
    } catch (error) {
      console.error('Failed to save configuration:', error);
      setErrorMessage('Ошибка при сохранении конфигурации');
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
    try {
      setIsSaving(true);
      const res = await putApi(`statistics-settings/admin/configurations/${valDeviceType}/reset`);
      
      if (res.status === 'ok') {
        setSuccessMessage('Конфигурация сброшена к значениям по умолчанию');
        await loadConfigurations();
      } else {
        setErrorMessage('Не удалось сбросить конфигурацию');
      }
    } catch (error) {
      console.error('Failed to reset configuration:', error);
      setErrorMessage('Ошибка при сбросе конфигурации');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
        <Typography size="p" className="mt-4 text-gray-600">
          Загрузка конфигураций...
        </Typography>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <Typography size="h2" className="mb-2">
          Настройки графиков по умолчанию
        </Typography>
        <Typography size="p" className="text-gray-600">
          Эти настройки применяются ко всем пользователям, если они не переопределены индивидуально.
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
        {configurations.map((config) => (
          <div key={config.valDeviceType} className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <Typography size="h3" className="font-semibold">
                  {VAL_DEVICE_TYPE_LABELS[config.valDeviceType]}
                </Typography>
                <Typography size="p" className="text-gray-500 text-sm">
                  {config.valDeviceType}
                </Typography>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(config)}
                  disabled={editingConfig?.valDeviceType === config.valDeviceType}
                  className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50 text-sm"
                >
                  Редактировать
                </button>
                <button
                  onClick={() => handleReset(config.valDeviceType)}
                  disabled={isSaving}
                  className="px-3 py-1 bg-gray-500 text-white rounded hover:bg-gray-600 disabled:opacity-50 text-sm"
                >
                  Сбросить
                </button>
              </div>
            </div>

            {editingConfig?.valDeviceType === config.valDeviceType ? (
              // Edit Form
              <div className="space-y-4 bg-gray-50 p-4 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Название графика
                    </label>
                    <input
                      type="text"
                      value={editingConfig.chartName}
                      onChange={(e) => setEditingConfig({
                        ...editingConfig,
                        chartName: e.target.value
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Тип графика
                    </label>
                    <Select
                      options={CHART_TYPE_OPTIONS}
                      initValue={CHART_TYPE_OPTIONS.find(opt => opt.value === editingConfig.chartType)}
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
                      value={editingConfig.xAxisLabel}
                      onChange={(e) => setEditingConfig({
                        ...editingConfig,
                        xAxisLabel: e.target.value
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Подпись оси Y
                    </label>
                    <input
                      type="text"
                      value={editingConfig.yAxisLabel}
                      onChange={(e) => setEditingConfig({
                        ...editingConfig,
                        yAxisLabel: e.target.value
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Единица измерения
                    </label>
                    <input
                      type="text"
                      value={editingConfig.measurementUnit}
                      onChange={(e) => setEditingConfig({
                        ...editingConfig,
                        measurementUnit: e.target.value
                      })}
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
              // Display Current Values
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Название:</span>
                  <p className="text-gray-900">{config.chartName}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Тип:</span>
                  <p className="text-gray-900">
                    {CHART_TYPE_OPTIONS.find(opt => opt.value === config.chartType)?.label || config.chartType}
                  </p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Ось X:</span>
                  <p className="text-gray-900">{config.xAxisLabel}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Ось Y:</span>
                  <p className="text-gray-900">{config.yAxisLabel}</p>
                </div>
                <div className="md:col-span-2 lg:col-span-4">
                  <span className="font-medium text-gray-700">Единица измерения:</span>
                  <p className="text-gray-900">{config.measurementUnit || 'Не указана'}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};