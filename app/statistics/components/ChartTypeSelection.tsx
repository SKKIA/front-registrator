import React from 'react';
import { IChartTypeInfo } from '@/api/newStatisticLineChartData';
import { styles } from '../styles/styles';

interface ChartTypeSelectionProps {
  chartTypes: IChartTypeInfo[];
  selectedChartType: string;
  selectedChannel: string;
  onChartTypeChange: (chartType: string) => void;
  onChannelChange: (channel: string) => void;
  getSelectedChartTypeInfo: () => IChartTypeInfo | null;
  disabled: boolean;
}

const ChartTypeSelection: React.FC<ChartTypeSelectionProps> = ({
  chartTypes,
  selectedChartType,
  selectedChannel,
  onChartTypeChange,
  onChannelChange,
  getSelectedChartTypeInfo,
  disabled
}) => {
  return (
    <div style={styles.card}>
      <h3 style={styles.cardHeading}>📈 Тип графика</h3>

      <div style={styles.formGroup}>
        <label style={styles.label}>
          Тип графика:
        </label>
        <select 
          value={selectedChartType} 
          onChange={(e) => onChartTypeChange(e.target.value)}
          style={{
            ...styles.select,
            opacity: disabled ? 0.6 : 1
          }}
          disabled={disabled}
        >
          <option value="">-- Выберите тип графика --</option>
          {chartTypes.map(type => (
            <option key={type.type} value={type.type}>
              {type.displayName}
            </option>
          ))}
        </select>
      </div>

      <div style={styles.formGroup}>
        <label style={styles.label}>
          Канал:
        </label>
        <select 
          value={selectedChannel} 
          onChange={(e) => onChannelChange(e.target.value)}
          style={{
            ...styles.select,
            opacity: !selectedChartType ? 0.6 : 1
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
        <div style={styles.infoBox}>
          <strong>Описание:</strong><br/>
          {getSelectedChartTypeInfo()?.description}
        </div>
      )}
    </div>
  );
};

export default ChartTypeSelection;