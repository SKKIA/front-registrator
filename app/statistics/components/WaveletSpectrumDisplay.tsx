import React from 'react';
import { BarChart } from '@/shared/ui/chart/Bar';
import { styles } from '../styles/styles';

interface WaveletSpectrumDisplayProps {
  waveletSpectrumData: number[];
  transformWaveletSpectrumData: (spectrumData: number[]) => { data: any[], config: any[] };
  isWebSocketConnected: boolean;
  deviceName?: string;
  deviceType?: string;
  selectedChannel: string;
  chartTypeDisplayName: string;
}

const WaveletSpectrumDisplay: React.FC<WaveletSpectrumDisplayProps> = ({
  waveletSpectrumData,
  transformWaveletSpectrumData,
  isWebSocketConnected,
  deviceName,
  deviceType,
  selectedChannel,
  chartTypeDisplayName
}) => {
  return (
    <div style={styles.chartContainer}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h3 style={{ color: '#555', margin: 0 }}>📊 Вейвлет спектр (a7, d1-d7)</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={styles.connectionBadge(isWebSocketConnected)}>
            {isWebSocketConnected ? '🟢 Реальное время' : '🔴 Обновление вручную'}
          </span>
        </div>
      </div>

      {/* Chart Metadata */}
      <div style={styles.chartMetadata}>
        <div><strong>Устройство:</strong> {deviceName}</div>
        <div><strong>Тип:</strong> {deviceType}</div>
        <div><strong>Канал:</strong> {selectedChannel}</div>
        <div><strong>Компонентов:</strong> {waveletSpectrumData.length}</div>
      </div>

      {/* Chart Visualization */}
      <div style={styles.chartVisualization}>
        {waveletSpectrumData.length > 0 ? (
          <div>
            <h4 style={styles.chartTitle}>
              График: {chartTypeDisplayName}
            </h4>

            {/* Chart Visualization */}
            <div style={styles.chartHeight}>
              <BarChart 
                {...transformWaveletSpectrumData(waveletSpectrumData)}
                size={{ width: '100%', height: 400 }}
              />
            </div>

            {/* Data Summary */}
            <div style={styles.dataSummary}>
              <strong>Сводка данных:</strong> {waveletSpectrumData.length} компонентов вейвлет-спектра
              <br />
              <strong>Значения:</strong> {waveletSpectrumData.map((val, idx) => 
                `${['a7', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7'][idx] || `c${idx+1}`}: ${val.toFixed(4)}`
              ).join(', ')}
            </div>
          </div>
        ) : (
          <div style={styles.noDataMessage}>
            📊 Нет данных для отображения
          </div>
        )}
      </div>
    </div>
  );
};

export default WaveletSpectrumDisplay;