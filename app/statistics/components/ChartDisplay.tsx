import React from 'react';
import { IChartDataResponse, ILineDataItem } from '@/api/newStatisticLineChartData';
import StatisticsLine from '@/entities/Chart/StatisticsLine';
import { BarChart } from '@/shared/ui/chart/Bar';
import { styles } from '../styles/styles';

interface ChartDisplayProps {
  chartData: IChartDataResponse;
  transformChartData: (chartData: IChartDataResponse) => ILineDataItem[];
  transformBarChartData: (chartData: IChartDataResponse) => { data: any[], config: any[] };
  isBarChart: (chartType: string) => boolean;
  chartTypeDisplayName: string;
}

const ChartDisplay: React.FC<ChartDisplayProps> = ({
  chartData,
  transformChartData,
  transformBarChartData,
  isBarChart,
  chartTypeDisplayName
}) => {
  return (
    <div style={styles.chartContainer}>
      <h3 style={styles.cardHeading}>📊 График данных</h3>

      {/* Chart Metadata */}
      <div style={styles.chartMetadata}>
        <div><strong>Устройство:</strong> {chartData.metadata?.deviceName}</div>
        <div><strong>Тип:</strong> {chartData.metadata?.deviceType}</div>
        <div><strong>Точек данных:</strong> {chartData.metadata?.dataPointsCount}</div>
        <div><strong>Период:</strong> {chartData.metadata?.dateRange?.from} - {chartData.metadata?.dateRange?.to}</div>
      </div>

      {/* Chart Visualization */}
      <div style={styles.chartVisualization}>
        {chartData.data && chartData.data.length > 0 ? (
          <div>
            <h4 style={styles.chartTitle}>
              График: {chartTypeDisplayName}
            </h4>

            {/* Chart Visualization */}
            <div style={styles.chartHeight}>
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
            <div style={styles.dataSummary}>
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
          <div style={styles.noDataMessage}>
            📊 Нет данных для отображения
          </div>
        )}
      </div>
    </div>
  );
};

export default ChartDisplay;