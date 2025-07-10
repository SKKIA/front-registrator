import React from 'react';
import { ILatestDataResponse } from '@/api/newStatisticLineChartData';
import { styles } from '../styles/styles';

interface LatestDataDisplayProps {
  latestData: ILatestDataResponse;
  onRefresh: () => void;
}

const LatestDataDisplay: React.FC<LatestDataDisplayProps> = ({
  latestData,
  onRefresh
}) => {
  return (
    <div style={{ backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', marginBottom: '30px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <h3 style={{ color: '#555', margin: 0 }}>🔄 Последние принятые данные</h3>
        <button 
          onClick={onRefresh}
          style={styles.smallButton}
        >
          🔄 Обновить
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
        <div>
          <strong>Статус:</strong> 
          <span style={styles.statusBadge(latestData.status === 'ACTIVE')}>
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
  );
};

export default LatestDataDisplay;