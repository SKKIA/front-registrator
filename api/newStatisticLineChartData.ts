import {getApi, postApi, IApiResponseMessage, IApiResponseStatus} from "@/api/base";

// Chart component interfaces
export interface ILineDataItem {
    utsDate: number;
    value: number;
}

export interface IColumn {
    name: string;
    values: { [keys: string]: number };
}

export interface IColumnsConfig {
    key: string;
    name?: string;
    color?: string;
}

// Types for the new chart API
export interface IDeviceInfo {
    id: string;
    name: string;
    type: string;
    isOnline: boolean;
}

export interface IChartTypeInfo {
    type: string;
    displayName: string;
    description: string;
    availableChannels: string[];
}

export interface INewChartDataRequest {
    deviceId: string;
    chartType: string;
    channel: string;
    fromDate: string; // ISO string
    toDate: string;   // ISO string
    additionalParams?: { [key: string]: any };
}

export interface IChartDataPoint {
    timestamp: string; // ISO string
    value: number;
    additionalData?: { [key: string]: any };
}

export interface IChartDataResponse {
    deviceId: string;
    chartType: string;
    data: IChartDataPoint[];
    metadata: { [key: string]: any };
}

export interface ILatestDataResponse {
    deviceId: string;
    lastDataTime: string; // ISO string
    latestValues: { [key: string]: any };
    status: string;
}

export interface IDeviceDataDateRange {
    deviceId: string;
    deviceName: string;
    serialNumber: string;
    minDate: string; // ISO string
    maxDate: string; // ISO string
}

// API functions for the new chart system

/**
 * Get available devices for the current user
 */
export const getAvailableDevices = async (): Promise<{
    status: IApiResponseStatus,
    message?: IApiResponseMessage,
    data?: IDeviceInfo[]
}> => {
    try {
        const response = await getApi<IDeviceInfo[]>("new-chart/available-devices", undefined);
        return {
            status: response.status,
            message: response.message,
            data: response.data
        };
    } catch (error) {
        console.error("Error getting available devices:", error);
        return {
            status: "error",
            message: "Failed to get available devices"
        };
    }
};

/**
 * Get available chart types for a specific device
 */
export const getAvailableChartTypes = async (deviceId: string): Promise<{
    status: IApiResponseStatus,
    message?: IApiResponseMessage,
    data?: IChartTypeInfo[]
}> => {
    try {
        const response = await getApi<IChartTypeInfo[]>(`new-chart/chart-types/${deviceId}`, undefined);
        return {
            status: response.status,
            message: response.message,
            data: response.data
        };
    } catch (error) {
        console.error("Error getting chart types:", error);
        return {
            status: "error",
            message: "Failed to get chart types"
        };
    }
};

/**
 * Get chart data for specified parameters
 */
export const getNewChartData = async (request: INewChartDataRequest): Promise<{
    status: IApiResponseStatus,
    message?: IApiResponseMessage,
    data?: IChartDataResponse
}> => {
    try {
        const requestBody = {
            deviceId: request.deviceId,
            chartType: request.chartType,
            channel: request.channel,
            fromDate: request.fromDate,
            toDate: request.toDate,
            additionalParams: request.additionalParams || {}
        };

        const response = await postApi<IChartDataResponse>("new-chart/chart-data", undefined, requestBody);

        return {
            status: response.status,
            message: response.message,
            data: response.data
        };
    } catch (error) {
        console.error("Error getting chart data:", error);
        return {
            status: "error",
            message: "Failed to get chart data"
        };
    }
};

/**
 * Get latest received data for a device
 */
export const getLatestData = async (deviceId: string): Promise<{
    status: IApiResponseStatus,
    message?: IApiResponseMessage,
    data?: ILatestDataResponse
}> => {
    try {
        const response = await getApi<ILatestDataResponse>(`new-chart/latest-data/${deviceId}`, undefined);
        return {
            status: response.status,
            message: response.message,
            data: response.data
        };
    } catch (error) {
        console.error("Error getting latest data:", error);
        return {
            status: "error",
            message: "Failed to get latest data"
        };
    }
};

/**
 * Get latest sensor spectrum data for wavelet bar chart
 */
export const getLatestSensorSpectrum = async (deviceId: string, channel: string = "1"): Promise<{
    status: IApiResponseStatus,
    message?: IApiResponseMessage,
    data?: number[]
}> => {
    try {
        const requestBody = {
            chanel: parseInt(channel), // Note: backend uses "chanel" (typo)
            segment: null, // Will be handled by waveletFormat logic
            waveletFormat: true
        };

        const response = await postApi<number[]>(`chart/latest_sensor_spectrum/${deviceId}`, undefined, requestBody);
        return {
            status: response.status,
            message: response.message,
            data: response.data
        };
    } catch (error) {
        console.error("Error getting latest sensor spectrum:", error);
        return {
            status: "error",
            message: "Failed to get latest sensor spectrum"
        };
    }
};

/**
 * Get available date ranges for devices belonging to the current user
 */
export const getDevicesDataDateRanges = async (): Promise<{
    status: IApiResponseStatus,
    message?: IApiResponseMessage,
    data?: IDeviceDataDateRange[]
}> => {
    try {
        const response = await getApi<IDeviceDataDateRange[]>("new-chart/devices-date-ranges", undefined);
        return {
            status: response.status,
            message: response.message,
            data: response.data
        };
    } catch (error) {
        console.error("Error getting devices date ranges:", error);
        return {
            status: "error",
            message: "Failed to get devices date ranges"
        };
    }
};
