import {IApiResponseMessage, IApiResponseStatus, postApi} from "@/api/base";
import {IObject} from "@/types/registrator/Object";
import {userStore} from "@/stores";

type GetLastUpdateDataApi = {
	(object: IObject, segment: string, channel: number): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
		data?: number[]
	}>
};

export type GetLastUpdateDataApiResponse = {
	"createdBy": string,
	"createdDate": string,
	"lastModifiedBy": string,
	"lastModifiedDate": string,
	"id": string,
	"valueType": string,
	"value": number[],
}[]

/**
 * Fetches the latest sensor spectrum data for a given object, segment and channel
 * @function GetLastUpdateDataApi
 * @param {IObject} object - The target object containing the ID to query
 * @param {string} segment - The value type segment to filter results by
 * @param {number} channel - The channel number to retrieve data from
 * @returns {Promise<{status: IApiResponseStatus, message?: IApiResponseMessage, data?: number[]}>}
 *          Promise resolving to an object containing:
 *          - status: API response status ('ok' or 'error')
 *          - message: Optional message from the API
 *          - data: Optional array of numerical values if successful
 * @example
 * const response = await GetLastUpdateDataApi(object, 'temperature', 1);
 * if (response.status === 'ok') {
 *   console.log(response.data); // array of numbers
 * }
 */
export const GetLastUpdateDataApi: GetLastUpdateDataApi = async (object, segment, channel) => {
	const res = await postApi<GetLastUpdateDataApiResponse>(`chart/latest_sensor_spectrum/${object.id}`, undefined, {
		chanel: channel,
		segment: segment,
	})

	if (res.status !== "ok" || !res.data) {
		return {status: res.status, message: res.message};
	}
	userStore.updateLastCheck();

	const data = res.data.find((t) => t.valueType === segment);
	return !data || !Array.isArray(data.value)
		? {
			status: "error", message: "Invalid data format received from server",
		}
		: {status: "ok", message: res.message, data: data.value};


};