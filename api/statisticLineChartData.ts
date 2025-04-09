import {IApiResponseMessage, IApiResponseStatus, postApi} from "@/api/base";
import {IObject} from "@/types/registrator/Object";
import moment from "moment";
import {userStore} from "@/stores";

type GetStatisticsLineDataApi = {
	(object: IObject, intervalsCategoryOptionsKey: string, intervalsOptionsKey: string, channel: number, dateInterval: [moment.Moment, moment.Moment]):
		Promise<{
			status: IApiResponseStatus,
			message?: IApiResponseMessage,
			data?: { date: string, value: number }[],
		}>
};

type GetStatisticsLineDataApiApiResponse = {
	"createdBy": string,
	"createdDate": string,
	"lastModifiedBy": string,
	"lastModifiedDate": string,
	"id": string,
	"valueType": string,
	"value": number[],
}[]


export const GetStatisticsLineDataApi: GetStatisticsLineDataApi = async (
	object,
	intervalsCategoryOptionsKey,
	intervalsOptionsKey,
	channel,
	dateInterval
) => {

	const res = await postApi<GetStatisticsLineDataApiApiResponse>(`chart/get_sensor_statistics/${object.id}`, undefined, {
		chanel: channel,
		segment: intervalsCategoryOptionsKey,
		interval: intervalsOptionsKey,
		from: dateInterval[0].toISOString(),
		to: dateInterval[1].toISOString(),
	})

	if (res.status !== "ok" || !res.data) {
		return {status: res.status, message: res.message};
	}
	userStore.updateLastCheck();
	const data = res.data.map(item => ({
		date: item.createdDate,
		value: item.value[0],
	}));
	return {status: "ok", data: data};
};
