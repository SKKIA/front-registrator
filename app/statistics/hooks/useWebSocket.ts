import { useState, useEffect, useRef } from 'react';

export const useWebSocket = (
  selectedDevice: string,
  selectedChannel: string,
  selectedChartType: string,
  onMessage: (data: number[]) => void
) => {
  const [isWebSocketConnected, setIsWebSocketConnected] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const webSocketRef = useRef<WebSocket | null>(null);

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
            onMessage(message.data);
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

  return {
    isWebSocketConnected,
    error,
    setError,
    connectWebSocket,
    disconnectWebSocket
  };
};