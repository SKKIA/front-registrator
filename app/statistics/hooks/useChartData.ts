import { useState } from 'react';
import {
  getNewChartData,
  getLatestSensorSpectrum,
  IChartDataResponse,
  INewChartDataRequest,
  ILineDataItem,
  IColumn,
  IColumnsConfig
} from '@/api/newStatisticLineChartData';

export const useChartData = () => {
  const [chartData, setChartData] = useState<IChartDataResponse | null>(null);
  const [waveletSpectrumData, setWaveletSpectrumData] = useState<number[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const loadChartData = async (
    selectedDevice: string,
    selectedChartType: string,
    selectedChannel: string,
    fromDate: string,
    toDate: string
  ) => {
    if (!selectedDevice || !selectedChartType) {
      setError('Please select device and chart type');
      return;
    }

    if (!selectedChannel) {
      setError('Please select a channel');
      return;
    }

    // For wavelet bar chart, we don't need date range, just get latest spectrum data
    if (selectedChartType === 'wavelet_bar_chart') {
      setLoading(true);
      setError('');
      setChartData(null); // Clear regular chart data

      try {
        const response = await getLatestSensorSpectrum(selectedDevice, selectedChannel);
        if (response.status === 'ok' && response.data) {
          setWaveletSpectrumData(response.data);
        } else {
          setError(response.message || 'Failed to load wavelet spectrum data');
        }
      } catch (err) {
        setError('Error loading wavelet spectrum data');
        console.error('Error loading wavelet spectrum data:', err);
      } finally {
        setLoading(false);
      }
      return;
    }

    // For other chart types, require date range
    if (!fromDate || !toDate) {
      setError('Please select device, chart type, and date range');
      return;
    }

    setLoading(true);
    setError('');
    setWaveletSpectrumData(null); // Clear wavelet data

    try {
      const request: INewChartDataRequest = {
        deviceId: selectedDevice,
        chartType: selectedChartType,
        channel: selectedChannel,
        fromDate: new Date(fromDate).toISOString(),
        toDate: new Date(toDate).toISOString()
      };

      const response = await getNewChartData(request);
      if (response.status === 'ok' && response.data) {
        setChartData(response.data);
      } else {
        setError(response.message || 'Failed to load chart data');
      }
    } catch (err) {
      setError('Error loading chart data');
      console.error('Error loading chart data:', err);
    } finally {
      setLoading(false);
    }
  };

  // Transform chart data to ILineDataItem format for the chart component
  const transformChartData = (chartData: IChartDataResponse): ILineDataItem[] => {
    if (!chartData.data) return [];

    return chartData.data
      .map(point => ({
        utsDate: new Date(point.timestamp).getTime(),
        value: point.value || 0
      }))
      .sort((a, b) => a.utsDate - b.utsDate);
  };

  // Transform chart data to IColumn format for bar charts
  const transformBarChartData = (chartData: IChartDataResponse): { data: IColumn[], config: IColumnsConfig[] } => {
    if (!chartData.data) return { data: [], config: [] };

    const data: IColumn[] = chartData.data.map(point => ({
      name: point.additionalData?.label || point.timestamp,
      values: {
        value: point.value || 0
      }
    }));

    const config: IColumnsConfig[] = [{
      key: 'value',
      name: 'Значение',
      color: '#007bff'
    }];

    return { data, config };
  };

  // Transform wavelet spectrum data to IColumn format for wavelet bar chart
  const transformWaveletSpectrumData = (spectrumData: number[]): { data: IColumn[], config: IColumnsConfig[] } => {
    if (!spectrumData || spectrumData.length === 0) return { data: [], config: [] };

    // Wavelet spectrum should have 8 values: a7, d1, d2, d3, d4, d5, d6, d7
    const labels = ['a7', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7'];

    const data: IColumn[] = spectrumData.map((value, index) => ({
      name: labels[index] || `Component ${index + 1}`,
      values: {
        value: value
      }
    }));

    const config: IColumnsConfig[] = [{
      key: 'value',
      name: 'Амплитуда',
      color: '#007bff'
    }];

    return { data, config };
  };

  // Check if the current chart type is a bar chart
  const isBarChart = (chartType: string): boolean => {
    return chartType === 'wavelet_bar_chart';
  };

  // Update wavelet spectrum data (used by WebSocket)
  const updateWaveletSpectrumData = (data: number[]) => {
    setWaveletSpectrumData(data);
  };

  return {
    chartData,
    waveletSpectrumData,
    loading,
    error,
    setError,
    loadChartData,
    transformChartData,
    transformBarChartData,
    transformWaveletSpectrumData,
    isBarChart,
    updateWaveletSpectrumData
  };
};