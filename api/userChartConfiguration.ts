import {getApi, postApi, deleteApi, IApiResponseMessage, IApiResponseStatus} from "@/api/base";

// Types for User Chart Configuration
export interface IUserChartConfigurationDto {
    id?: string;
    userId: string;
    chartType: string;
    deviceId?: string;
    chartTitle: string;
    xAxisLabel: string;
    yAxisLabel: string;
    measurementUnit: string;
    configurationJson?: string;
    active: boolean;
}

export interface ICreateUserChartConfigurationDto {
    chartType: string;
    deviceId?: string;
    chartTitle: string;
    xAxisLabel: string;
    yAxisLabel: string;
    measurementUnit: string;
    configurationJson?: string;
}

/**
 * Get all user chart configurations
 */
export const getUserConfigurations = async (): Promise<{
    status: IApiResponseStatus,
    message?: IApiResponseMessage,
    data?: IUserChartConfigurationDto[]
}> => {
    try {
        const response = await getApi<IUserChartConfigurationDto[]>(`statistics/user/configurations`, undefined);
        return {
            status: response.status,
            message: response.message,
            data: response.data
        };
    } catch (error) {
        console.error("Error getting user configurations:", error);
        return {
            status: "error",
            message: "Failed to get user configurations"
        };
    }
};

/**
 * Get user's effective settings - combines user overrides with admin defaults
 */
export const getUserEffectiveSettings = async (): Promise<{
    status: IApiResponseStatus,
    message?: IApiResponseMessage,
    data?: IUserChartConfigurationDto[]
}> => {
    try {
        const response = await getApi<IUserChartConfigurationDto[]>(`statistics/user/effective-settings`, undefined);
        return {
            status: response.status,
            message: response.message,
            data: response.data
        };
    } catch (error) {
        console.error("Error getting user effective settings:", error);
        return {
            status: "error",
            message: "Failed to get user effective settings"
        };
    }
};

/**
 * Create or update user chart configuration
 */
export const saveUserConfiguration = async (config: ICreateUserChartConfigurationDto): Promise<{
    status: IApiResponseStatus,
    message?: IApiResponseMessage,
    data?: IUserChartConfigurationDto
}> => {
    try {
        const response = await postApi<IUserChartConfigurationDto>(`statistics/user/configurations`, undefined, config);
        return {
            status: response.status,
            message: response.message,
            data: response.data
        };
    } catch (error) {
        console.error("Error saving user configuration:", error);
        return {
            status: "error",
            message: "Failed to save user configuration"
        };
    }
};

/**
 * Delete user chart configuration
 */
export const deleteUserConfiguration = async (configId: string): Promise<{
    status: IApiResponseStatus,
    message?: IApiResponseMessage
}> => {
    try {
        const response = await deleteApi(`statistics/user/configurations/${configId}`, undefined);
        return {
            status: response.status,
            message: response.message
        };
    } catch (error) {
        console.error("Error deleting user configuration:", error);
        return {
            status: "error",
            message: "Failed to delete user configuration"
        };
    }
};

/**
 * Reset user configuration to defaults
 */
export const resetToDefaults = async (chartType: string, deviceId?: string): Promise<{
    status: IApiResponseStatus,
    message?: IApiResponseMessage
}> => {
    try {
        const params = new URLSearchParams({ chartType });
        if (deviceId) {
            params.append('deviceId', deviceId);
        }
        
        const response = await postApi(`statistics/user/configurations/reset?${params.toString()}`, undefined, {});
        return {
            status: response.status,
            message: response.message
        };
    } catch (error) {
        console.error("Error resetting to defaults:", error);
        return {
            status: "error",
            message: "Failed to reset to defaults"
        };
    }
};

/**
 * Get available ValDeviceType options with human-readable names
 */
export const getDeviceTypes = async (): Promise<{
    status: IApiResponseStatus,
    message?: IApiResponseMessage,
    data?: Record<string, string>
}> => {
    try {
        const response = await getApi<Record<string, string>>(`statistics/device-types`, undefined);
        return {
            status: response.status,
            message: response.message,
            data: response.data
        };
    } catch (error) {
        console.error("Error getting device types:", error);
        return {
            status: "error",
            message: "Failed to get device types"
        };
    }
};

/**
 * Get available ChartType options
 */
export const getChartTypes = async (): Promise<{
    status: IApiResponseStatus,
    message?: IApiResponseMessage,
    data?: Record<string, string>
}> => {
    try {
        const response = await getApi<Record<string, string>>(`statistics/chart-types`, undefined);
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