import React from 'react';
import { IDeviceInfo } from '@/api/newStatisticLineChartData';
import { styles } from '../styles/styles';

interface DeviceSelectionProps {
  devices: IDeviceInfo[];
  selectedDevice: string;
  onDeviceChange: (deviceId: string) => void;
  getSelectedDeviceInfo: () => IDeviceInfo | null;
}

const DeviceSelection: React.FC<DeviceSelectionProps> = ({
  devices,
  selectedDevice,
  onDeviceChange,
  getSelectedDeviceInfo
}) => {
  return (
    <div style={styles.card}>
      <h3 style={styles.cardHeading}>🔧 Выбор устройства</h3>

      <div style={styles.formGroup}>
        <label style={styles.label}>
          Устройство:
        </label>
        <select 
          value={selectedDevice} 
          onChange={(e) => onDeviceChange(e.target.value)}
          style={styles.select}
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
        <div style={styles.infoBox}>
          <strong>Выбранное устройство:</strong><br/>
          {getSelectedDeviceInfo()?.name} ({getSelectedDeviceInfo()?.type})<br/>
          Статус: {getSelectedDeviceInfo()?.isOnline ? '🟢 Онлайн' : '🔴 Офлайн'}
        </div>
      )}
    </div>
  );
};

export default DeviceSelection;