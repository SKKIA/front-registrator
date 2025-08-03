import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { STATISTICS_SITE, CHART_SETTINGS_SITE } from '@/config/links';
import { styles } from './styles/styles';

// Custom hooks
import { useDeviceData } from './hooks/useDeviceData';
import { useChartData } from './hooks/useChartData';
import { useWebSocket } from './hooks/useWebSocket';

// Components
import DeviceSelection from './components/DeviceSelection';
import ChartTypeSelection from './components/ChartTypeSelection';
import DateRangeSelection from './components/DateRangeSelection';
import LatestDataDisplay from './components/LatestDataDisplay';
import ChartDisplay from './components/ChartDisplay';
import WaveletSpectrumDisplay from './components/WaveletSpectrumDisplay';
import SignalAnalysisComponent from './components/SignalAnalysisComponent';

interface NewChartPageProps {
    objectId?: string;
}

const NewChartPage: React.FC<NewChartPageProps> = ({ objectId }) => {
    // Date range state
    const [fromDate, setFromDate] = useState<string>('');
    const [toDate, setToDate] = useState<string>('');

    // Signal analysis visibility state
    const [isAnalysisVisible, setIsAnalysisVisible] = useState<boolean>(false);

    // Initialize device data hook
    const deviceData = useDeviceData(objectId);

    // Initialize chart data hook
    const chartData = useChartData();

    // Initialize WebSocket hook for real-time wavelet data
    const webSocket = useWebSocket(
        deviceData.selectedDevice,
        deviceData.selectedChannel,
        deviceData.selectedChartType,
        chartData.updateWaveletSpectrumData
    );

    // Combine errors from all hooks
    const error = deviceData.error || chartData.error || webSocket.error;

    // Set default date range (last 24 hours) on component mount
    useEffect(() => {
        const now = new Date();
        const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);
        setFromDate(yesterday.toISOString().slice(0, 16));
        setToDate(now.toISOString().slice(0, 16));
    }, []);

    // Handle chart data loading
    const handleLoadChartData = () => {
        chartData.loadChartData(
            deviceData.selectedDevice,
            deviceData.selectedChartType,
            deviceData.selectedChannel,
            fromDate,
            toDate
        );
    };

    return (
        <div style={styles.container}>
            {/* Back Navigation and Settings */}
            <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link href={STATISTICS_SITE} style={styles.backLink}>
                    ← Вернуться к данным
                </Link>
                <Link 
                    href={`${CHART_SETTINGS_SITE}${deviceData.selectedDevice ? `?deviceId=${deviceData.selectedDevice}` : ''}`}
                    style={{
                        ...styles.backLink,
                        backgroundColor: '#3b82f6',
                        color: 'white',
                        padding: '8px 16px',
                        borderRadius: '6px',
                        textDecoration: 'none'
                    }}
                >
                    ⚙️ Настройки графиков
                </Link>
            </div>

            <h1 style={styles.heading}>
                📊 Новая система графиков
            </h1>

            {error && (
                <div style={styles.errorContainer}>
                    ⚠️ {error}
                </div>
            )}

            <div style={styles.gridContainer}>
                {/* Device Selection */}
                <DeviceSelection
                    devices={deviceData.devices}
                    selectedDevice={deviceData.selectedDevice}
                    onDeviceChange={deviceData.setSelectedDevice}
                    getSelectedDeviceInfo={deviceData.getSelectedDeviceInfo}
                />

                {/* Chart Type Selection */}
                <ChartTypeSelection
                    chartTypes={deviceData.chartTypes}
                    selectedChartType={deviceData.selectedChartType}
                    selectedChannel={deviceData.selectedChannel}
                    onChartTypeChange={deviceData.setSelectedChartType}
                    onChannelChange={deviceData.setSelectedChannel}
                    getSelectedChartTypeInfo={deviceData.getSelectedChartTypeInfo}
                    disabled={!deviceData.selectedDevice}
                />
            </div>

            {/* Date Range Selection */}
            <DateRangeSelection
                fromDate={fromDate}
                toDate={toDate}
                onFromDateChange={setFromDate}
                onToDateChange={setToDate}
                onLoadChartData={handleLoadChartData}
                loading={chartData.loading}
                disabled={!deviceData.selectedDevice || !deviceData.selectedChartType}
                minDate={deviceData.getSelectedDeviceDateRange()?.minDate}
                maxDate={deviceData.getSelectedDeviceDateRange()?.maxDate}
            />

            {/* Latest Data Display */}
            {deviceData.latestData && (
                <LatestDataDisplay
                    latestData={deviceData.latestData}
                    onRefresh={deviceData.refreshLatestData}
                />
            )}

            {/* Chart Data Display */}
            {chartData.chartData && (
                <ChartDisplay
                    chartData={chartData.chartData}
                    transformChartData={chartData.transformChartData}
                    transformBarChartData={chartData.transformBarChartData}
                    isBarChart={chartData.isBarChart}
                    chartTypeDisplayName={deviceData.getSelectedChartTypeInfo()?.displayName || ''}
                />
            )}

            {/* Wavelet Spectrum Data Display */}
            {chartData.waveletSpectrumData && (
                <WaveletSpectrumDisplay
                    waveletSpectrumData={chartData.waveletSpectrumData}
                    transformWaveletSpectrumData={chartData.transformWaveletSpectrumData}
                    isWebSocketConnected={webSocket.isWebSocketConnected}
                    deviceName={deviceData.getSelectedDeviceInfo()?.name}
                    deviceType={deviceData.getSelectedDeviceInfo()?.type}
                    selectedChannel={deviceData.selectedChannel}
                    chartTypeDisplayName={deviceData.getSelectedChartTypeInfo()?.displayName || ''}
                />
            )}

            {/* Signal Analysis Component */}
            {chartData.chartData && (
                <SignalAnalysisComponent
                    chartData={chartData.chartData}
                    isVisible={isAnalysisVisible}
                    onToggle={() => setIsAnalysisVisible(!isAnalysisVisible)}
                />
            )}
        </div>
    );
};

export default NewChartPage;
