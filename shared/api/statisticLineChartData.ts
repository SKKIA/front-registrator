import {getApi, IApiResponseMessage, IApiResponseStatus} from "@/shared/api/base";
import {IObject} from "@/types/registrator/Object";
import moment from "moment";
import {StatisticsLineChartObjectConfigsDict} from "@/config/StatisticsDataSettings";

type IGetStatisticsLineDataApi = {
	(object: IObject, intervalsCategoryOptionsKey: string, intervalsOptionsKey: string, channel: number, dateInterval: [moment.Moment, moment.Moment]): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
		data?: { date: string, value: number }[],
	}>
};

export const GetStatisticsLineDataApi: IGetStatisticsLineDataApi = async (
	object,
	intervalsCategoryOptionsKey,
	intervalsOptionsKey,
	channel,
	dateInterval
) => {
	const intervalsOptionsIndex = 0;//todo
	const res = await getApi<undefined>(
		"get_wavelet_data",
		{
			id: object.id,
			target: StatisticsLineChartObjectConfigsDict["wavelet"].partitionLabels![intervalsCategoryOptionsKey][intervalsOptionsIndex].key,
			from: dateInterval[0].toISOString(),
			to: dateInterval[1].toISOString()
		}
	)
	console.log(res)
	return {status: "ok", message: ""}
}