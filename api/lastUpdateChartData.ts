import {IApiResponseMessage, IApiResponseStatus, postApi} from "@/api/base";
import {IObject} from "@/types/registrator/Object";
import {userStore} from "@/stores";

type IGetLastUpdateDataApi = {
	(object: IObject, segment: string, channel: number): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
		data?: number[]
	}>
};

export type IGetLastUpdateDataApiResponse = {
	"createdBy": string,
	"createdDate": string,
	"lastModifiedBy": string,
	"lastModifiedDate": string,
	"id": string,
	"valueType": string,
	"value": number[],
}[]


export const GetLastUpdateDataApi: IGetLastUpdateDataApi = async (object, segment, channel) => {
	const res = await postApi<IGetLastUpdateDataApiResponse>(`chart/latest_sensor_spectrum/${object.id}`, undefined, {
		chanel: channel,
		segment: segment,
	})
	if (res.status == 'ok') {
		userStore.updateLastCheck();
		const data = res.data!.find(t => t.valueType == segment)!.value
		return {status: res.status, message: res.message, data: data}
	}
	return {status: res.status, message: res.message};
};