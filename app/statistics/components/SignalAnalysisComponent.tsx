import React, { useState, useMemo } from 'react';

interface SignalMetrics {
  signalRms: number;
  intervalRms: number[];
  intervalQuantile: number;
  approximationRms: number;
  decompositionRms: number[];
  signalQuantile: number;
  approximationQuantile: number;
  decompositionQuantile: number[];
}

interface SignalAnalysisProps {
  chartData: any;
  isVisible: boolean;
  onToggle: () => void;
}

const SignalAnalysisComponent: React.FC<SignalAnalysisProps> = ({
  chartData,
  isVisible,
  onToggle
}) => {
  const [intervalSize, setIntervalSize] = useState<number>(40);
  const [quantileFactor, setQuantileFactor] = useState<number>(0.8);
  const [waveletLevels, setWaveletLevels] = useState<number>(7);

  // Extract signal data from chart data
  const signalData = useMemo(() => {
    if (!chartData?.data) return [];
    return chartData.data.map((point: any) => point.value || 0);
  }, [chartData]);

  // Compute signal RMS
  const computeSignalRms = (signal: number[]): number => {
    if (!signal || signal.length === 0) return 0;
    const sumSquares = signal.reduce((sum, x) => sum + x * x, 0);
    return Math.sqrt(sumSquares / signal.length);
  };

  // Compute interval RMS values
  const computeIntervalRms = (signal: number[], intervalSize: number): number[] => {
    if (!signal || signal.length === 0 || intervalSize <= 0) return [];
    
    const intervalRms: number[] = [];
    const numIntervals = Math.floor(signal.length / intervalSize);
    
    for (let i = 0; i < numIntervals; i++) {
      const startIdx = i * intervalSize;
      const endIdx = Math.min(startIdx + intervalSize, signal.length);
      const interval = signal.slice(startIdx, endIdx);
      const rms = computeSignalRms(interval);
      intervalRms.push(rms);
    }
    
    return intervalRms;
  };

  // Compute quantile from array of values
  const computeQuantile = (values: number[], quantile: number): number => {
    if (!values || values.length === 0) return 0;
    
    const sorted = [...values].sort((a, b) => a - b);
    const index = Math.min(Math.floor(quantile * sorted.length), sorted.length - 1);
    return sorted[index];
  };

  // Simplified wavelet decomposition
  const performWaveletDecomposition = (signal: number[], levels: number) => {
    if (!signal || signal.length === 0 || levels <= 0) {
      return { approximation: [], details: [] };
    }
    
    let approximation = [...signal];
    const details: number[][] = [];
    
    for (let level = 0; level < levels; level++) {
      const newApproximation: number[] = [];
      const detail: number[] = [];
      
      // Simple averaging for approximation (low-pass filter simulation)
      for (let i = 0; i < approximation.length - 1; i += 2) {
        const avg = (approximation[i] + approximation[i + 1]) / 2.0;
        const diff = (approximation[i] - approximation[i + 1]) / 2.0;
        newApproximation.push(avg);
        detail.push(diff);
      }
      
      approximation = newApproximation;
      details.push(detail);
      
      if (approximation.length < 2) break;
    }
    
    return { approximation, details };
  };

  // Compute all metrics
  const metrics = useMemo((): SignalMetrics => {
    if (!signalData || signalData.length === 0) {
      return {
        signalRms: 0,
        intervalRms: [],
        intervalQuantile: 0,
        approximationRms: 0,
        decompositionRms: [],
        signalQuantile: 0,
        approximationQuantile: 0,
        decompositionQuantile: []
      };
    }

    // Basic signal metrics
    const signalRms = computeSignalRms(signalData);
    const signalQuantile = computeQuantile(signalData, quantileFactor);
    
    // Interval-based metrics
    const intervalRms = computeIntervalRms(signalData, intervalSize);
    const intervalQuantile = computeQuantile(intervalRms, quantileFactor);
    
    // Wavelet-based metrics
    const decomposition = performWaveletDecomposition(signalData, waveletLevels);
    const approximationRms = computeSignalRms(decomposition.approximation);
    const approximationQuantile = computeQuantile(decomposition.approximation, quantileFactor);
    
    const decompositionRms = decomposition.details.map(detail => computeSignalRms(detail));
    const decompositionQuantile = decomposition.details.map(detail => computeQuantile(detail, quantileFactor));

    return {
      signalRms,
      intervalRms,
      intervalQuantile,
      approximationRms,
      decompositionRms,
      signalQuantile,
      approximationQuantile,
      decompositionQuantile
    };
  }, [signalData, intervalSize, quantileFactor, waveletLevels]);

  const containerStyle: React.CSSProperties = {
    backgroundColor: '#f8f9fa',
    border: '1px solid #dee2e6',
    borderRadius: '8px',
    padding: '20px',
    marginTop: '20px'
  };

  const headerStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px',
    cursor: 'pointer'
  };

  const titleStyle: React.CSSProperties = {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#333'
  };

  const toggleButtonStyle: React.CSSProperties = {
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    padding: '5px 10px',
    cursor: 'pointer'
  };

  const parameterStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '10px',
    gap: '10px'
  };

  const inputStyle: React.CSSProperties = {
    padding: '5px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    width: '80px'
  };

  const metricsGridStyle: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '15px',
    marginTop: '15px'
  };

  const metricCardStyle: React.CSSProperties = {
    backgroundColor: 'white',
    border: '1px solid #e0e0e0',
    borderRadius: '6px',
    padding: '15px'
  };

  const metricTitleStyle: React.CSSProperties = {
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#555',
    marginBottom: '8px'
  };

  const metricValueStyle: React.CSSProperties = {
    fontSize: '16px',
    color: '#333',
    fontFamily: 'monospace'
  };

  const arrayValueStyle: React.CSSProperties = {
    fontSize: '12px',
    color: '#666',
    fontFamily: 'monospace',
    maxHeight: '100px',
    overflowY: 'auto',
    backgroundColor: '#f5f5f5',
    padding: '5px',
    borderRadius: '3px'
  };

  return (
    <div style={containerStyle}>
      <div style={headerStyle} onClick={onToggle}>
        <h3 style={titleStyle}>📊 Анализ сигнала</h3>
        <button style={toggleButtonStyle}>
          {isVisible ? 'Скрыть' : 'Показать'}
        </button>
      </div>

      {isVisible && (
        <>
          <div style={{ marginBottom: '20px' }}>
            <h4 style={{ marginBottom: '10px' }}>Параметры анализа:</h4>
            
            <div style={parameterStyle}>
              <label>Размер интервала:</label>
              <input
                type="number"
                value={intervalSize}
                onChange={(e) => setIntervalSize(Number(e.target.value))}
                min="1"
                style={inputStyle}
              />
            </div>
            
            <div style={parameterStyle}>
              <label>Квантиль (0-1):</label>
              <input
                type="number"
                value={quantileFactor}
                onChange={(e) => setQuantileFactor(Number(e.target.value))}
                min="0"
                max="1"
                step="0.1"
                style={inputStyle}
              />
            </div>
            
            <div style={parameterStyle}>
              <label>Уровни вейвлет-декомпозиции:</label>
              <input
                type="number"
                value={waveletLevels}
                onChange={(e) => setWaveletLevels(Number(e.target.value))}
                min="1"
                max="10"
                style={inputStyle}
              />
            </div>
          </div>

          <div style={metricsGridStyle}>
            <div style={metricCardStyle}>
              <div style={metricTitleStyle}>Signal RMS</div>
              <div style={metricValueStyle}>{metrics.signalRms.toFixed(6)}</div>
            </div>

            <div style={metricCardStyle}>
              <div style={metricTitleStyle}>Signal Quantile</div>
              <div style={metricValueStyle}>{metrics.signalQuantile.toFixed(6)}</div>
            </div>

            <div style={metricCardStyle}>
              <div style={metricTitleStyle}>Interval Quantile</div>
              <div style={metricValueStyle}>{metrics.intervalQuantile.toFixed(6)}</div>
            </div>

            <div style={metricCardStyle}>
              <div style={metricTitleStyle}>Approximation RMS</div>
              <div style={metricValueStyle}>{metrics.approximationRms.toFixed(6)}</div>
            </div>

            <div style={metricCardStyle}>
              <div style={metricTitleStyle}>Approximation Quantile</div>
              <div style={metricValueStyle}>{metrics.approximationQuantile.toFixed(6)}</div>
            </div>

            <div style={metricCardStyle}>
              <div style={metricTitleStyle}>Interval RMS ({metrics.intervalRms.length} values)</div>
              <div style={arrayValueStyle}>
                {metrics.intervalRms.map((val, idx) => (
                  <div key={idx}>[{idx}]: {val.toFixed(6)}</div>
                ))}
              </div>
            </div>

            <div style={metricCardStyle}>
              <div style={metricTitleStyle}>Decomposition RMS ({metrics.decompositionRms.length} levels)</div>
              <div style={arrayValueStyle}>
                {metrics.decompositionRms.map((val, idx) => (
                  <div key={idx}>Level {idx + 1}: {val.toFixed(6)}</div>
                ))}
              </div>
            </div>

            <div style={metricCardStyle}>
              <div style={metricTitleStyle}>Decomposition Quantile ({metrics.decompositionQuantile.length} levels)</div>
              <div style={arrayValueStyle}>
                {metrics.decompositionQuantile.map((val, idx) => (
                  <div key={idx}>Level {idx + 1}: {val.toFixed(6)}</div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ marginTop: '15px', fontSize: '12px', color: '#666' }}>
            <p><strong>Примечание:</strong> Анализ выполняется на основе данных графика. 
            Вейвлет-декомпозиция использует упрощенный алгоритм для демонстрации.</p>
            <p><strong>Количество точек данных:</strong> {signalData.length}</p>
          </div>
        </>
      )}
    </div>
  );
};

export default SignalAnalysisComponent;