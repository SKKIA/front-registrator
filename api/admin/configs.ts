import {getApi, IApiResponseMessage, IApiResponseStatus} from "@/api";
import {userStore} from "@/stores";

type GetAllConfigsApi = {
	(): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
		data?: string[]
	}>
};

/**
 * Fetches all configuration types from the admin API.
 *
 * @async
 * @function GetAllConfigsApi
 * @returns {Promise<{
 *   status: IApiResponseStatus,
 *   message?: IApiResponseMessage,
 *   data?: string[]
 * }>} A promise that resolves to an API response object containing:
 *          - status: The response status ('ok' or 'error')
 *          - message: Optional message from the API
 *          - data: Optional array of configuration type strings (filtered to remove empty values)
 *
 * @description This function makes a GET request to the 'admin/types' endpoint.
 * If the request is successful (status 'ok'), it updates the user's last check timestamp
 * in the userStore and filters out any empty/falsy values from the response data.
 *
 * @example
 * // Usage example:
 * GetAllConfigsApi().then(response => {
 *   if (response.status === 'ok') {
 *     console.log('Available config types:', response.data);
 *   } else {
 *     console.error('Error:', response.message);
 *   }
 * });
 */
export const GetAllConfigsApi: GetAllConfigsApi = async () => {
	const res = await getApi<string[]>("admin/types")
	if (res.status == 'ok') {
		userStore.updateLastCheck();
		res.data = res.data!.filter(t => t)
	}
	return res;
}

type GetConfigApi = {
	(name: string): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
		data?: string
	}>
};

/**
 * Fetches configuration info from the admin API by config/type name.
 *
 * @async
 * @returns
 * A promise that resolves to an API response object containing:
 *          - status: The response status
 *          - message: Optional message from the API
 *          - data: Optional object - present info by object
 *
 * @example
 * // Usage example:
 * GetConfigApi().then(response => {
 *   if (response.status === 'ok') {
 *     console.log('type indo:', response.data);
 *   } else {
 *     console.error('Error:', response.message);
 *   }
 * });
 */
export const GetConfigApi: GetConfigApi = async (name: string) => {
	const res = await getApi<object>(`admin/type/${name}`)
	if (res.status == 'ok') {
		userStore.updateLastCheck();
		return {status: res.status, message: res.message, data: res.data};
	}
	return {status: res.status, message: res.message};
}