import React from 'react';
import { styles } from '../styles/styles';

interface DateRangeSelectionProps {
  fromDate: string;
  toDate: string;
  onFromDateChange: (date: string) => void;
  onToDateChange: (date: string) => void;
  onLoadChartData: () => void;
  loading: boolean;
  disabled: boolean;
  minDate?: string;
  maxDate?: string;
}

const DateRangeSelection: React.FC<DateRangeSelectionProps> = ({
  fromDate,
  toDate,
  onFromDateChange,
  onToDateChange,
  onLoadChartData,
  loading,
  disabled,
  minDate,
  maxDate
}) => {
  return (
    <div style={styles.card}>
      <h3 style={styles.cardHeading}>📅 Временной промежуток</h3>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px', alignItems: 'end' }}>
        <div>
          <label style={styles.label}>
            От:
          </label>
          <input 
            type="datetime-local" 
            value={fromDate} 
            onChange={(e) => onFromDateChange(e.target.value)}
            min={minDate ? new Date(minDate).toISOString().slice(0, 16) : undefined}
            max={maxDate ? new Date(maxDate).toISOString().slice(0, 16) : undefined}
            disabled={disabled}
            style={{ 
              ...styles.input,
              opacity: disabled ? 0.6 : 1
            }}
          />
        </div>

        <div>
          <label style={styles.label}>
            До:
          </label>
          <input 
            type="datetime-local" 
            value={toDate} 
            onChange={(e) => onToDateChange(e.target.value)}
            min={minDate ? new Date(minDate).toISOString().slice(0, 16) : undefined}
            max={maxDate ? new Date(maxDate).toISOString().slice(0, 16) : undefined}
            disabled={disabled}
            style={{ 
              ...styles.input,
              opacity: disabled ? 0.6 : 1
            }}
          />
        </div>

        <button 
          onClick={onLoadChartData}
          disabled={loading || disabled}
          style={{ 
            ...styles.button,
            ...(loading || disabled ? styles.disabledButton : {})
          }}
        >
          {loading ? '⏳ Загрузка...' : '📊 Построить график'}
        </button>
      </div>
    </div>
  );
};

export default DateRangeSelection;