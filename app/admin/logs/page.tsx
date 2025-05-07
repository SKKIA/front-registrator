'use client'

import React, { useEffect, useState } from "react";
import { Typography } from "@/shared/ui/typography";
import { CButton } from "@/shared/ui/button";
import ErrorMessage from "@/shared/message/error";
import { getApi, IApiResponseStatus } from "@/api";

// Define log level type and colors
type LogLevel = 'info' | 'warning' | 'error' | 'debug';

const LOG_LEVEL_COLORS: Record<LogLevel, string> = {
  info: 'bg-blue-100 text-blue-800',
  warning: 'bg-yellow-100 text-yellow-800',
  error: 'bg-red-100 text-red-800',
  debug: 'bg-gray-100 text-gray-800'
};

// Define log entry interface
interface LogEntry {
  id: string;
  timestamp: string;
  level: LogLevel;
  message: string;
  source: string;
  details?: string;
}

// Mock API function for getting logs (to be replaced with actual API)
const GetSystemLogsApi = async (
  limit: number = 100, 
  offset: number = 0, 
  level?: LogLevel,
  startDate?: string,
  endDate?: string,
  source?: string
): Promise<{
  status: IApiResponseStatus,
  message?: string,
  data?: LogEntry[]
}> => {
  try {
    // This would be replaced with an actual API call
    // For now, we'll return mock data
    return {
      status: "ok",
      data: [
        {
          id: "1",
          timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(), // 5 minutes ago
          level: "info",
          message: "User login successful",
          source: "auth-service"
        },
        {
          id: "2",
          timestamp: new Date(Date.now() - 1000 * 60 * 10).toISOString(), // 10 minutes ago
          level: "warning",
          message: "High CPU usage detected",
          source: "monitoring-service",
          details: "CPU usage at 85% for more than 5 minutes"
        },
        {
          id: "3",
          timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(), // 15 minutes ago
          level: "error",
          message: "Database connection failed",
          source: "data-service",
          details: "Connection timeout after 30 seconds"
        },
        {
          id: "4",
          timestamp: new Date(Date.now() - 1000 * 60 * 20).toISOString(), // 20 minutes ago
          level: "debug",
          message: "Cache refresh completed",
          source: "cache-service",
          details: "Refreshed 1245 items in 3.2 seconds"
        }
      ]
    };
  } catch (error) {
    return {
      status: "error",
      message: "Failed to fetch system logs"
    };
  }
};

export default function AdminLogsPage() {
  // State for logs data
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [loadingErrorMessage, setLoadingErrorMessage] = useState<string>();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  
  // Filter state
  const [levelFilter, setLevelFilter] = useState<LogLevel | ''>('');
  const [sourceFilter, setSourceFilter] = useState<string>('');
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [limit, setLimit] = useState<number>(100);
  const [offset, setOffset] = useState<number>(0);
  
  // Load logs data
  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    setIsLoading(true);
    try {
      const result = await GetSystemLogsApi(
        limit,
        offset,
        levelFilter as LogLevel | undefined,
        startDate || undefined,
        endDate || undefined,
        sourceFilter || undefined
      );
      
      if (result.status === "ok" && result.data) {
        setLogs(result.data);
      } else {
        setLoadingErrorMessage(result.message);
      }
    } catch (error) {
      setLoadingErrorMessage("Ошибка при загрузке логов");
    } finally {
      setIsLoading(false);
    }
  };

  // Format timestamp for display
  const formatTimestamp = (timestamp: string): string => {
    const date = new Date(timestamp);
    return date.toLocaleString('ru-RU', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  // Handle filter application
  const applyFilters = () => {
    setOffset(0); // Reset offset when applying new filters
    loadLogs();
  };

  // Handle filter reset
  const resetFilters = () => {
    setLevelFilter('');
    setSourceFilter('');
    setStartDate('');
    setEndDate('');
    setOffset(0);
    loadLogs();
  };

  // Handle pagination
  const loadMore = () => {
    setOffset(offset + limit);
    loadLogs();
  };

  return (
    <main className="flex flex-col container">
      <Typography size={"h1"}>Системные логи</Typography>
      
      {/* Error message */}
      {loadingErrorMessage && <ErrorMessage text={loadingErrorMessage}/>}
      
      {/* Filters */}
      <div className="bg-gray-50 p-4 rounded-lg mb-4 mt-4">
        <Typography size={"h3"} className="mb-2">Фильтры</Typography>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Уровень</label>
            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value as LogLevel | '')}
              className="w-full border rounded px-2 py-1"
            >
              <option value="">Все уровни</option>
              <option value="info">Информация</option>
              <option value="warning">Предупреждение</option>
              <option value="error">Ошибка</option>
              <option value="debug">Отладка</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Источник</label>
            <input
              type="text"
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value)}
              placeholder="Фильтр по источнику"
              className="w-full border rounded px-2 py-1"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Начальная дата</label>
            <input
              type="datetime-local"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full border rounded px-2 py-1"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Конечная дата</label>
            <input
              type="datetime-local"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full border rounded px-2 py-1"
            />
          </div>
        </div>
        
        <div className="flex justify-end mt-4 gap-2">
          <CButton size="sm" onClick={resetFilters}>Сбросить</CButton>
          <CButton size="sm" onClick={applyFilters}>Применить</CButton>
        </div>
      </div>
      
      {/* Logs table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2 text-left">Время</th>
              <th className="border p-2 text-left">Уровень</th>
              <th className="border p-2 text-left">Источник</th>
              <th className="border p-2 text-left">Сообщение</th>
              <th className="border p-2 text-left">Действия</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id} className="hover:bg-gray-50">
                <td className="border p-2">{formatTimestamp(log.timestamp)}</td>
                <td className="border p-2">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${LOG_LEVEL_COLORS[log.level]}`}>
                    {log.level === 'info' && 'Информация'}
                    {log.level === 'warning' && 'Предупреждение'}
                    {log.level === 'error' && 'Ошибка'}
                    {log.level === 'debug' && 'Отладка'}
                  </span>
                </td>
                <td className="border p-2">{log.source}</td>
                <td className="border p-2">{log.message}</td>
                <td className="border p-2">
                  <CButton 
                    size="sm" 
                    onClick={() => {
                      // Show details in a modal or expandable section
                      alert(log.details || 'Нет дополнительных деталей');
                    }}
                  >
                    Детали
                  </CButton>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Show message if no logs */}
      {logs.length === 0 && !isLoading && (
        <div className="text-center py-4">
          <Typography size="p">Нет логов, соответствующих фильтрам</Typography>
        </div>
      )}
      
      {/* Loading indicator */}
      {isLoading && (
        <div className="text-center py-4">
          <Typography size="p">Загрузка логов...</Typography>
        </div>
      )}
      
      {/* Pagination */}
      {logs.length > 0 && (
        <div className="flex justify-center mt-4">
          <CButton size="sm" onClick={loadMore} disabled={isLoading}>
            Загрузить еще
          </CButton>
        </div>
      )}
    </main>
  );
}