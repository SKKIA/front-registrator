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

interface IGetStatisticsLineDataApiApiResponseWavelet {
	'data-by-timestamp': {
		[dateStamp: string]: {
			SDCardState: string,
			DecompositionLevels: number,
			SignalRms: number,
			ApproximationRms: number,
			DecompositionRms: number[],
		}
	}
}

export const GetStatisticsLineDataApi: IGetStatisticsLineDataApi = async (
	object,
	intervalsCategoryOptionsKey,
	intervalsOptionsKey,
	channel,
	dateInterval
) => {

	const intervalsOptionsIndex = StatisticsLineChartObjectConfigsDict["wavelet"].partitionLabels[intervalsCategoryOptionsKey]
		.indexOf(StatisticsLineChartObjectConfigsDict["wavelet"].partitionLabels![intervalsCategoryOptionsKey]
			.find(t => t.key == intervalsOptionsKey)!);
	const res = await getApi<IGetStatisticsLineDataApiApiResponseWavelet>(
		"get_wavelet_data",
		{
			id: object.id,
			target: StatisticsLineChartObjectConfigsDict["wavelet"].partitionLabels![intervalsCategoryOptionsKey][intervalsOptionsIndex].key,
			from: dateInterval[0].toISOString(),
			to: dateInterval[1].toISOString()
		}
	)
	if (res.status !== 'ok' || res.data === undefined) {
		return {status: res.status, message: res.message}
	}
	const data = [] as { date: string, value: number }[];
	for (const date in res.data["data-by-timestamp"]) {
		const item = res.data["data-by-timestamp"][date];
		let value = 0;
		switch (intervalsOptionsKey) {
			case "ОУ":
				value = item.SignalRms;
				break
			case "a7":
				value = item.ApproximationRms;
				break
			case "d7":
			case "d6":
			case "d5":
			case "d4":
			case 'd3':
			case 'd2':
			case 'd1':
				value = item.DecompositionRms[0];
				break;
		}
		data.push({date: date, value: value})
	}

	return {status: "ok", message: "", data: data}
}