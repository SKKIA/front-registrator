import { useState, useEffect } from 'react';
import {
  getAvailableDevices,
  getAvailableChartTypes,
  getLatestData,
  getDevicesDataDateRanges,
  IDeviceInfo,
  IChartTypeInfo,
  ILatestDataResponse,
  IDeviceDataDateRange
} from '@/api/newStatisticLineChartData';

export const useDeviceData = (initialDeviceId?: string) => {
  // State for device data
  const [devices, setDevices] = useState<IDeviceInfo[]>([]);
  const [selectedDevice, setSelectedDevice] = useState<string>(initialDeviceId || '');
  const [chartTypes, setChartTypes] = useState<IChartTypeInfo[]>([]);
  const [selectedChartType, setSelectedChartType] = useState<string>('');
  const [selectedChannel, setSelectedChannel] = useState<string>('');
  const [latestData, setLatestData] = useState<ILatestDataResponse | null>(null);
  const [deviceDateRanges, setDeviceDateRanges] = useState<IDeviceDataDateRange[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  // Load available devices on hook initialization
  useEffect(() => {
    loadAvailableDevices();
    loadDeviceDateRanges();
  }, []);

  // Set selected device when devices are loaded and initialDeviceId is provided
  useEffect(() => {
    if (initialDeviceId && devices.length > 0) {
      // Check if the initialDeviceId exists in the devices list
      const deviceExists = devices.some(device => device.id === initialDeviceId);
      if (deviceExists) {
        setSelectedDevice(initialDeviceId);
      }
    }
  }, [initialDeviceId, devices]);

  // Load chart types when device is selected
  useEffect(() => {
    if (selectedDevice) {
      loadChartTypes(selectedDevice);
      loadLatestData(selectedDevice);
    }
  }, [selectedDevice]);

  // Auto-select first available channel when chart type is selected
  useEffect(() => {
    if (selectedChartType) {
      const chartTypeInfo = chartTypes.find(type => type.type === selectedChartType);
      if (chartTypeInfo?.availableChannels && chartTypeInfo.availableChannels.length > 0) {
        setSelectedChannel(chartTypeInfo.availableChannels[0]);
      } else {
        // Default to channel 1 if no available channels are specified
        setSelectedChannel('1');
      }
    }
  }, [selectedChartType, chartTypes]);

  const loadAvailableDevices = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await getAvailableDevices();
      if (response.status === 'ok' && response.data) {
        setDevices(response.data);
      } else {
        setError(response.message || 'Failed to load devices');
      }
    } catch (err) {
      setError('Error loading devices');
      console.error('Error loading devices:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadChartTypes = async (deviceId: string) => {
    try {
      const response = await getAvailableChartTypes(deviceId);
      if (response.status === 'ok' && response.data) {
        setChartTypes(response.data);
        // Auto-select first chart type
        if (response.data.length > 0) {
          setSelectedChartType(response.data[0].type);
        }
      } else {
        setError(response.message || 'Failed to load chart types');
      }
    } catch (err) {
      setError('Error loading chart types');
      console.error('Error loading chart types:', err);
    }
  };

  const loadLatestData = async (deviceId: string) => {
    try {
      const response = await getLatestData(deviceId);
      if (response.status === 'ok' && response.data) {
        setLatestData(response.data);
      }
    } catch (err) {
      console.error('Error loading latest data:', err);
    }
  };

  const loadDeviceDateRanges = async () => {
    try {
      const response = await getDevicesDataDateRanges();
      if (response.status === 'ok' && response.data) {
        setDeviceDateRanges(response.data);
      }
    } catch (err) {
      console.error('Error loading device date ranges:', err);
    }
  };

  const refreshLatestData = () => {
    if (selectedDevice) {
      loadLatestData(selectedDevice);
    }
  };

  const getSelectedDeviceInfo = (): IDeviceInfo | null => {
    return devices.find(device => device.id === selectedDevice) || null;
  };

  const getSelectedChartTypeInfo = (): IChartTypeInfo | null => {
    return chartTypes.find(type => type.type === selectedChartType) || null;
  };

  const getSelectedDeviceDateRange = (): IDeviceDataDateRange | null => {
    return deviceDateRanges.find(range => range.deviceId === selectedDevice) || null;
  };

  return {
    // State
    devices,
    selectedDevice,
    chartTypes,
    selectedChartType,
    selectedChannel,
    latestData,
    deviceDateRanges,
    loading,
    error,
    
    // Setters
    setSelectedDevice,
    setSelectedChartType,
    setSelectedChannel,
    setError,
    
    // Methods
    loadAvailableDevices,
    loadChartTypes,
    loadLatestData,
    refreshLatestData,
    getSelectedDeviceInfo,
    getSelectedChartTypeInfo,
    getSelectedDeviceDateRange
  };
};