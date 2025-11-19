import {encodePathSegment, IApiResponseMessage, IApiResponseStatus, postApi} from "@/api/base";
import {IObject} from "@/types/registrator/Object";
import moment from "moment";
import {userStore} from "@/stores";

type GetStatisticsLineDataApi = {
	(object: IObject, intervalsCategoryOptionsKey: string, intervalsOptionsKey: string, channel: number, dateInterval: [moment.Moment, moment.Moment], disableCompression?: boolean):
		Promise<{
			status: IApiResponseStatus,
			message?: IApiResponseMessage,
			data?: { date: string, value: number }[],
		}>
};

type GetStatisticsLineDataApiApiResponse = {
	"datetime": string,
	"val": number,
}[]


export const GetStatisticsLineDataApi: GetStatisticsLineDataApi = async (
	object,
	intervalsCategoryOptionsKey,
	intervalsOptionsKey,
	channel,
	dateInterval,
	disableCompression = false
) => {

	const encodedId = encodePathSegment(object.id);
	const res = await postApi<GetStatisticsLineDataApiApiResponse>(`chart/get_sensor_statistics/${encodedId}`, undefined, {
		chanel: channel,
		segment: intervalsCategoryOptionsKey,
		interval: object.type == "fft" ? parseInt(intervalsOptionsKey) : intervalsOptionsKey,
		from: dateInterval[0].toISOString(),
		to: dateInterval[1].toISOString(),
		disableCompression,
	})

	if (res.status !== "ok" || !res.data) {
		return {status: res.status, message: res.message};
	}
	userStore.updateLastCheck();
	const data = res.data.map(item => ({
		date: item.datetime,
		value: item.val,
	}));
	return {status: "ok", data: data};
};
