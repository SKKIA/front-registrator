import {getApi, IApiResponseMessage, IApiResponseStatus} from "@/api/base";
import {IObject} from "@/types/registrator/Object";
import moment from "moment";
import {
	getIntervalsOptionsIndexForStatisticsLine,
	StatisticsLineChartObjectConfigsDict
} from "@/config/StatisticsDataSettings";

type IGetStatisticsLineDataApi = {
	(object: IObject, intervalsCategoryOptionsKey: string, intervalsOptionsKey: string, channel: number, dateInterval: [moment.Moment, moment.Moment]):
		Promise<{
			status: IApiResponseStatus,
			message?: IApiResponseMessage,
			data?: { date: string, value: number }[],
		}>
};

interface IGetStatisticsLineDataApiApiResponseWavelet {
	'data-by-timestamp': {
		[dateStamp: string]: {
			SDCardState: number,
			DecompositionLevels: number,
			SignalRms: number,
			ApproximationRms: number,
			DecompositionRms: number[],
		}
	}
}

export interface IGetStatisticsLineDataApiApiResponseFFT {
	'data-by-timestamp': {
		[dateStamp: string]: {
			NumOfIntervals: number,
			SDCardState: number,
			Value: number,
		}
	}
}

export const GetStatisticsLineDataApiWavelet: IGetStatisticsLineDataApi = async (
	object,
	intervalsCategoryOptionsKey,
	intervalsOptionsKey,
	channel,
	dateInterval
) => {
	const intervalsOptionsIndex = getIntervalsOptionsIndexForStatisticsLine(
		object.type, intervalsCategoryOptionsKey, intervalsOptionsKey);
	const res = await getApi<IGetStatisticsLineDataApiApiResponseWavelet>(
		"get_wavelet_data",
		{
			id: object.id,
			target: StatisticsLineChartObjectConfigsDict[object.type].partitionLabels![intervalsCategoryOptionsKey][intervalsOptionsIndex].key,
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

function getDataFromResFFT(
	res: { status: IApiResponseStatus, message?: string, data?: IGetStatisticsLineDataApiApiResponseFFT }
): {
	status: IApiResponseStatus, message?: string, data?: { date: string, value: number }[],
} {
	if (res.status !== 'ok' || res.data === undefined) {
		return {status: res.status, message: res.message}
	}
	const data = [] as { date: string, value: number }[];
	for (const date in res.data["data-by-timestamp"]) {
		data.push({date: date, value: res.data["data-by-timestamp"][date].Value})
	}
	return {status: "ok", message: "", data: data}
}

async function GetStatisticsLineDataApiFFT_mean(
	object: IObject, dateInterval: [moment.Moment, moment.Moment]
): Promise<{
	status: IApiResponseStatus, message?: IApiResponseMessage, data?: { date: string, value: number }[],
}> {
	const res = await getApi<IGetStatisticsLineDataApiApiResponseFFT>(
		"get_mean_data",
		{
			id: object.id,
			from: dateInterval[0].toISOString(),
			to: dateInterval[1].toISOString()
		}
	)
	return getDataFromResFFT(res);
}

export const GetStatisticsLineDataApiFFT: IGetStatisticsLineDataApi = async (
	object,
	intervalsCategoryOptionsKey,
	intervalsOptionsKey,
	channel,
	dateInterval
) => {
	if (intervalsOptionsKey === "mean_value") {
		return await GetStatisticsLineDataApiFFT_mean(object, dateInterval);
	}
	const num_intervals = StatisticsLineChartObjectConfigsDict[object.type].intervalsOptions
		.find(t => t.key == intervalsCategoryOptionsKey)!.intervalsCnt;
	const interval = parseInt(intervalsOptionsKey) + num_intervals * channel;
	const res = await getApi<IGetStatisticsLineDataApiApiResponseFFT>(
		'get_interval_data', {
			id: object.id,
			from: dateInterval[0].toISOString(),
			to: dateInterval[1].toISOString(),
			interval: interval.toString(),
			num_intervals: num_intervals.toString(),
		})
	return getDataFromResFFT(res);
}

export const GetStatisticsLineDataApi: IGetStatisticsLineDataApi = async (
	object,
	intervalsCategoryOptionsKey,
	intervalsOptionsKey,
	channel,
	dateInterval
) => {

	console.log(object,
		intervalsCategoryOptionsKey,
		intervalsOptionsKey,
		channel,
		dateInterval)

	if (object.type === 'wavelet' || object.type === 'CheckerWavelet-3ch') {
		return GetStatisticsLineDataApiWavelet(object, intervalsCategoryOptionsKey, intervalsOptionsKey, channel, dateInterval);
	}
	if (object.type === 'fft' || object.type === 'FFT_Checker' || object.type === 'fft-3ch' || object.type === 'Checker-3ch') {
		return GetStatisticsLineDataApiFFT(object, intervalsCategoryOptionsKey, intervalsOptionsKey, channel, dateInterval);
	}

	return {status: "error", message: `no type=${object.type} in system`}
}