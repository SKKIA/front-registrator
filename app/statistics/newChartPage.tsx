import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
    getAvailableDevices,
    getAvailableChartTypes,
    getNewChartData,
    getLatestData,
    getLatestSensorSpectrum,
    getDevicesDataDateRanges,
    IDeviceInfo,
    IChartTypeInfo,
    IChartDataResponse,
    ILatestDataResponse,
    INewChartDataRequest,
    IDeviceDataDateRange
} from '@/api/newStatisticLineChartData';
import { STATISTICS_SITE } from '@/config/links';
import { ILineDataItem, IColumn, IColumnsConfig } from '@/shared/ui/chart/types';
import StatisticsLine from '@/entities/Chart/StatisticsLine';
import { BarChart } from '@/shared/ui/chart/Bar';

interface NewChartPageProps {
    objectId?: string;
}

const NewChartPage: React.FC<NewChartPageProps> = ({ objectId }) => {
    // State management
    const [devices, setDevices] = useState<IDeviceInfo[]>([]);
    const [selectedDevice, setSelectedDevice] = useState<string>('');
    const [chartTypes, setChartTypes] = useState<IChartTypeInfo[]>([]);
    const [selectedChartType, setSelectedChartType] = useState<string>('');
    const [selectedChannel, setSelectedChannel] = useState<string>('');
    const [fromDate, setFromDate] = useState<string>('');
    const [toDate, setToDate] = useState<string>('');
    const [chartData, setChartData] = useState<IChartDataResponse | null>(null);
    const [latestData, setLatestData] = useState<ILatestDataResponse | null>(null);
    const [waveletSpectrumData, setWaveletSpectrumData] = useState<number[] | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>('');
    const [deviceDateRanges, setDeviceDateRanges] = useState<IDeviceDataDateRange[]>([]);
    const [isWebSocketConnected, setIsWebSocketConnected] = useState<boolean>(false);
    const webSocketRef = useRef<WebSocket | null>(null);

    // Load available devices on component mount
    useEffect(() => {
        loadAvailableDevices();
        loadDeviceDateRanges();

        // Set default date range (last 24 hours)
        const now = new Date();
        const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);
        setFromDate(yesterday.toISOString().slice(0, 16));
        setToDate(now.toISOString().slice(0, 16));
    }, []);

    // Set selected device when devices are loaded and objectId is provided
    useEffect(() => {
        if (objectId && devices.length > 0) {
            // Check if the objectId exists in the devices list
            const deviceExists = devices.some(device => device.id === objectId);
            if (deviceExists) {
                setSelectedDevice(objectId);
            }
        }
    }, [objectId, devices]);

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

    // WebSocket connection for real-time wavelet data updates
    useEffect(() => {
        // Only connect WebSocket for wavelet bar chart
        if (selectedChartType === 'wavelet_bar_chart' && selectedDevice && selectedChannel) {
            connectWebSocket();
        } else {
            disconnectWebSocket();
        }

        // Cleanup on unmount
        return () => {
            disconnectWebSocket();
        };
    }, [selectedChartType, selectedDevice, selectedChannel]);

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

    const loadChartData = async () => {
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

    const refreshLatestData = () => {
        if (selectedDevice) {
            loadLatestData(selectedDevice);
        }
    };

    const connectWebSocket = () => {
        // Disconnect existing connection if any
        disconnectWebSocket();

        try {
            const wsUrl = `wss://bkmz.pro/ws/wavelet-data?deviceId=${selectedDevice}&channel=${selectedChannel}`;

            console.log('Connecting to WebSocket:', wsUrl);
            const ws = new WebSocket(wsUrl);

            ws.onopen = () => {
                console.log('WebSocket connected for wavelet data');
                setIsWebSocketConnected(true);
                setError('');
            };

            ws.onmessage = (event) => {
                try {
                    const message = JSON.parse(event.data);
                    console.log('Received wavelet data via WebSocket:', message);

                    // Update wavelet spectrum data with real-time data
                    if (message.data && Array.isArray(message.data)) {
                        setWaveletSpectrumData(message.data);
                    }
                } catch (err) {
                    console.error('Error parsing WebSocket message:', err);
                }
            };

            ws.onerror = (error) => {
                console.error('WebSocket error:', error);
                setIsWebSocketConnected(false);
                setError('WebSocket connection error');
            };

            ws.onclose = (event) => {
                console.log('WebSocket connection closed:', event.code, event.reason);
                setIsWebSocketConnected(false);

                // Attempt to reconnect after 3 seconds if it was an unexpected close
                if (event.code !== 1000 && selectedChartType === 'wavelet_bar_chart') {
                    setTimeout(() => {
                        if (selectedChartType === 'wavelet_bar_chart' && selectedDevice && selectedChannel) {
                            connectWebSocket();
                        }
                    }, 3000);
                }
            };

            webSocketRef.current = ws;
        } catch (error) {
            console.error('Error creating WebSocket connection:', error);
            setError('Failed to connect to real-time data stream');
        }
    };

    const disconnectWebSocket = () => {
        if (webSocketRef.current) {
            webSocketRef.current.close(1000, 'Component unmounting or chart type changed');
            webSocketRef.current = null;
        }
        setIsWebSocketConnected(false);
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

    return (
        <div className="new-chart-page" style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            {/* Back Navigation */}
            <div style={{ marginBottom: '20px' }}>
                <Link href={STATISTICS_SITE} 
                    style={{ 
                        display: 'inline-flex', 
                        alignItems: 'center', 
                        gap: '8px',
                        color: '#007bff', 
                        textDecoration: 'none',
                        fontSize: '14px',
                        fontWeight: '500'
                    }}>
                    ← Вернуться к данным
                </Link>
            </div>

            <h1 style={{ marginBottom: '30px', color: '#333' }}>
                📊 Новая система графиков
            </h1>

            {error && (
                <div style={{ 
                    backgroundColor: '#fee', 
                    border: '1px solid #fcc', 
                    padding: '10px', 
                    borderRadius: '4px', 
                    marginBottom: '20px',
                    color: '#c33'
                }}>
                    ⚠️ {error}
                </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '30px' }}>
                {/* Device Selection */}
                <div style={{ backgroundColor: '#f9f9f9', padding: '20px', borderRadius: '8px' }}>
                    <h3 style={{ marginBottom: '15px', color: '#555' }}>🔧 Выбор устройства</h3>

                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                            Устройство:
                        </label>
                        <select 
                            value={selectedDevice} 
                            onChange={(e) => setSelectedDevice(e.target.value)}
                            style={{ 
                                width: '100%', 
                                padding: '8px', 
                                borderRadius: '4px', 
                                border: '1px solid #ddd' 
                            }}
                        >
                            <option value="">-- Выберите устройство --</option>
                            {devices.map(device => (
                                <option key={device.id} value={device.id}>
                                    {device.name} ({device.type}) {device.isOnline ? '🟢' : '🔴'}
                                </option>
                            ))}
                        </select>
                    </div>

                    {selectedDevice && (
                        <div style={{ 
                            backgroundColor: '#e8f5e8', 
                            padding: '10px', 
                            borderRadius: '4px',
                            fontSize: '14px'
                        }}>
                            <strong>Выбранное устройство:</strong><br/>
                            {getSelectedDeviceInfo()?.name} ({getSelectedDeviceInfo()?.type})<br/>
                            Статус: {getSelectedDeviceInfo()?.isOnline ? '🟢 Онлайн' : '🔴 Офлайн'}
                        </div>
                    )}
                </div>

                {/* Chart Type Selection */}
                <div style={{ backgroundColor: '#f9f9f9', padding: '20px', borderRadius: '8px' }}>
                    <h3 style={{ marginBottom: '15px', color: '#555' }}>📈 Тип графика</h3>

                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                            Тип графика:
                        </label>
                        <select 
                            value={selectedChartType} 
                            onChange={(e) => setSelectedChartType(e.target.value)}
                            style={{ 
                                width: '100%', 
                                padding: '8px', 
                                borderRadius: '4px', 
                                border: '1px solid #ddd' 
                            }}
                            disabled={!selectedDevice}
                        >
                            <option value="">-- Выберите тип графика --</option>
                            {chartTypes.map(type => (
                                <option key={type.type} value={type.type}>
                                    {type.displayName}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                            Канал:
                        </label>
                        <select 
                            value={selectedChannel} 
                            onChange={(e) => setSelectedChannel(e.target.value)}
                            style={{ 
                                width: '100%', 
                                padding: '8px', 
                                borderRadius: '4px', 
                                border: '1px solid #ddd' 
                            }}
                            disabled={!selectedChartType}
                        >
                            <option value="">-- Выберите канал --</option>
                            {(() => {
                                const chartTypeInfo = getSelectedChartTypeInfo();
                                return chartTypeInfo?.availableChannels && chartTypeInfo.availableChannels.length > 0 
                                    ? chartTypeInfo.availableChannels.map(channel => (
                                        <option key={channel} value={channel}>
                                            Канал {channel}
                                        </option>
                                    ))
                                    : <option value="1">Канал 1</option>;
                            })()}
                        </select>
                    </div>

                    {selectedChartType && (
                        <div style={{ 
                            backgroundColor: '#e8f5e8', 
                            padding: '10px', 
                            borderRadius: '4px',
                            fontSize: '14px'
                        }}>
                            <strong>Описание:</strong><br/>
                            {getSelectedChartTypeInfo()?.description}
                        </div>
                    )}
                </div>
            </div>

            {/* Date Range Selection */}
            <div style={{ backgroundColor: '#f9f9f9', padding: '20px', borderRadius: '8px', marginBottom: '30px' }}>
                <h3 style={{ marginBottom: '15px', color: '#555' }}>📅 Временной промежуток</h3>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px', alignItems: 'end' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                            От:
                        </label>
                        <input 
                            type="datetime-local" 
                            value={fromDate} 
                            onChange={(e) => setFromDate(e.target.value)}
                            min={getSelectedDeviceDateRange()?.minDate ? new Date(getSelectedDeviceDateRange()!.minDate).toISOString().slice(0, 16) : undefined}
                            max={getSelectedDeviceDateRange()?.maxDate ? new Date(getSelectedDeviceDateRange()!.maxDate).toISOString().slice(0, 16) : undefined}
                            disabled={!selectedDevice}
                            style={{ 
                                width: '100%', 
                                padding: '8px', 
                                borderRadius: '4px', 
                                border: '1px solid #ddd',
                                opacity: !selectedDevice ? 0.6 : 1
                            }}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                            До:
                        </label>
                        <input 
                            type="datetime-local" 
                            value={toDate} 
                            onChange={(e) => setToDate(e.target.value)}
                            min={getSelectedDeviceDateRange()?.minDate ? new Date(getSelectedDeviceDateRange()!.minDate).toISOString().slice(0, 16) : undefined}
                            max={getSelectedDeviceDateRange()?.maxDate ? new Date(getSelectedDeviceDateRange()!.maxDate).toISOString().slice(0, 16) : undefined}
                            disabled={!selectedDevice}
                            style={{ 
                                width: '100%', 
                                padding: '8px', 
                                borderRadius: '4px', 
                                border: '1px solid #ddd',
                                opacity: !selectedDevice ? 0.6 : 1
                            }}
                        />
                    </div>

                    <button 
                        onClick={loadChartData}
                        disabled={loading || !selectedDevice || !selectedChartType}
                        style={{ 
                            padding: '10px 20px', 
                            backgroundColor: '#007bff', 
                            color: 'white', 
                            border: 'none', 
                            borderRadius: '4px', 
                            cursor: loading ? 'not-allowed' : 'pointer',
                            opacity: loading || !selectedDevice || !selectedChartType ? 0.6 : 1
                        }}
                    >
                        {loading ? '⏳ Загрузка...' : '📊 Построить график'}
                    </button>
                </div>
            </div>

            {/* Latest Data Display */}
            {latestData && (
                <div style={{ backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', marginBottom: '30px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                        <h3 style={{ color: '#555', margin: 0 }}>🔄 Последние принятые данные</h3>
                        <button 
                            onClick={refreshLatestData}
                            style={{ 
                                padding: '5px 10px', 
                                backgroundColor: '#28a745', 
                                color: 'white', 
                                border: 'none', 
                                borderRadius: '4px', 
                                cursor: 'pointer',
                                fontSize: '12px'
                            }}
                        >
                            🔄 Обновить
                        </button>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
                        <div>
                            <strong>Статус:</strong> 
                            <span style={{ 
                                marginLeft: '10px', 
                                padding: '2px 8px', 
                                borderRadius: '12px', 
                                backgroundColor: latestData.status === 'ACTIVE' ? '#d4edda' : '#f8d7da',
                                color: latestData.status === 'ACTIVE' ? '#155724' : '#721c24',
                                fontSize: '12px'
                            }}>
                                {latestData.status === 'ACTIVE' ? '🟢 Активно' : '🔴 Нет данных'}
                            </span>
                        </div>

                        {latestData.lastDataTime && (
                            <div>
                                <strong>Последние данные:</strong><br/>
                                <span style={{ fontSize: '14px', color: '#666' }}>
                                    {new Date(latestData.lastDataTime).toLocaleString('ru-RU')}
                                </span>
                            </div>
                        )}

                        {latestData.latestValues && Object.keys(latestData.latestValues).length > 0 && (
                            <div>
                                <strong>Значения:</strong><br/>
                                {Object.entries(latestData.latestValues).map(([key, value]) => (
                                    <div key={key} style={{ fontSize: '14px', color: '#666' }}>
                                        {key}: {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Chart Data Display */}
            {chartData && (
                <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid #ddd' }}>
                    <h3 style={{ marginBottom: '20px', color: '#555' }}>📊 График данных</h3>

                    {/* Chart Metadata */}
                    <div style={{ 
                        backgroundColor: '#f8f9fa', 
                        padding: '15px', 
                        borderRadius: '4px', 
                        marginBottom: '20px',
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '10px'
                    }}>
                        <div><strong>Устройство:</strong> {chartData.metadata?.deviceName}</div>
                        <div><strong>Тип:</strong> {chartData.metadata?.deviceType}</div>
                        <div><strong>Точек данных:</strong> {chartData.metadata?.dataPointsCount}</div>
                        <div><strong>Период:</strong> {chartData.metadata?.dateRange?.from} - {chartData.metadata?.dateRange?.to}</div>
                    </div>

                    {/* Chart Visualization */}
                    <div style={{ 
                        minHeight: '400px', 
                        backgroundColor: '#fafafa', 
                        border: '1px solid #eee', 
                        borderRadius: '4px',
                        padding: '20px',
                        position: 'relative'
                    }}>
                        {chartData.data && chartData.data.length > 0 ? (
                            <div>
                                <h4 style={{ margin: '0 0 20px 0', textAlign: 'center' }}>
                                    График: {getSelectedChartTypeInfo()?.displayName}
                                </h4>

                                {/* Chart Visualization */}
                                <div style={{ height: '400px', width: '100%' }}>
                                    {isBarChart(chartData.chartType) ? (
                                        <BarChart 
                                            {...transformBarChartData(chartData)}
                                            size={{ width: '100%', height: 400 }}
                                        />
                                    ) : (
                                        <StatisticsLine 
                                            inputData={transformChartData(chartData)}
                                            measurementUnit="единиц"
                                        />
                                    )}
                                </div>

                                {/* Data Summary */}
                                <div style={{ 
                                    marginTop: '20px', 
                                    padding: '10px', 
                                    backgroundColor: '#f8f9fa', 
                                    borderRadius: '4px',
                                    fontSize: '14px',
                                    color: '#666'
                                }}>
                                    <strong>Сводка данных:</strong> {chartData.data.length} точек данных
                                    {chartData.data.length > 0 && (
                                        <>
                                            {' | '}
                                            Период: {new Date(chartData.data[0].timestamp).toLocaleString('ru-RU')} - {' '}
                                            {new Date(chartData.data[chartData.data.length - 1].timestamp).toLocaleString('ru-RU')}
                                        </>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <div style={{ 
                                display: 'flex', 
                                alignItems: 'center', 
                                justifyContent: 'center', 
                                height: '400px',
                                color: '#666',
                                fontSize: '18px'
                            }}>
                                📊 Нет данных для отображения
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Wavelet Spectrum Data Display */}
            {waveletSpectrumData && (
                <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid #ddd' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <h3 style={{ color: '#555', margin: 0 }}>📊 Вейвлет спектр (a7, d1-d7)</h3>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span style={{ 
                                padding: '4px 8px', 
                                borderRadius: '12px', 
                                fontSize: '12px',
                                backgroundColor: isWebSocketConnected ? '#d4edda' : '#f8d7da',
                                color: isWebSocketConnected ? '#155724' : '#721c24'
                            }}>
                                {isWebSocketConnected ? '🟢 Реальное время' : '🔴 Обновление вручную'}
                            </span>
                        </div>
                    </div>

                    {/* Chart Metadata */}
                    <div style={{ 
                        backgroundColor: '#f8f9fa', 
                        padding: '15px', 
                        borderRadius: '4px', 
                        marginBottom: '20px',
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '10px'
                    }}>
                        <div><strong>Устройство:</strong> {getSelectedDeviceInfo()?.name}</div>
                        <div><strong>Тип:</strong> {getSelectedDeviceInfo()?.type}</div>
                        <div><strong>Канал:</strong> {selectedChannel}</div>
                        <div><strong>Компонентов:</strong> {waveletSpectrumData.length}</div>
                    </div>

                    {/* Chart Visualization */}
                    <div style={{ 
                        minHeight: '400px', 
                        backgroundColor: '#fafafa', 
                        border: '1px solid #eee', 
                        borderRadius: '4px',
                        padding: '20px',
                        position: 'relative'
                    }}>
                        {waveletSpectrumData.length > 0 ? (
                            <div>
                                <h4 style={{ margin: '0 0 20px 0', textAlign: 'center' }}>
                                    График: {getSelectedChartTypeInfo()?.displayName}
                                </h4>

                                {/* Chart Visualization */}
                                <div style={{ height: '400px', width: '100%' }}>
                                    <BarChart 
                                        {...transformWaveletSpectrumData(waveletSpectrumData)}
                                        size={{ width: '100%', height: 400 }}
                                    />
                                </div>

                                {/* Data Summary */}
                                <div style={{ 
                                    marginTop: '20px', 
                                    padding: '10px', 
                                    backgroundColor: '#f8f9fa', 
                                    borderRadius: '4px',
                                    fontSize: '14px',
                                    color: '#666'
                                }}>
                                    <strong>Сводка данных:</strong> {waveletSpectrumData.length} компонентов вейвлет-спектра
                                    <br />
                                    <strong>Значения:</strong> {waveletSpectrumData.map((val, idx) => `${['a7', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7'][idx] || `c${idx+1}`}: ${val.toFixed(4)}`).join(', ')}
                                </div>
                            </div>
                        ) : (
                            <div style={{ 
                                display: 'flex', 
                                alignItems: 'center', 
                                justifyContent: 'center', 
                                height: '400px',
                                color: '#666',
                                fontSize: '18px'
                            }}>
                                📊 Нет данных для отображения
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default NewChartPage;
