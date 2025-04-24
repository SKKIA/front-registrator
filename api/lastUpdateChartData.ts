import {getApi, IApiResponseMessage, IApiResponseStatus} from "@/api/base";
import {IObject} from "@/types/registrator/Object";
import {LastUpdateChartObjectConfigsDict} from "@/config/NowBarSettings";

type IGetLastUpdateDataApi = {
	(object: IObject, num_intervals: number, channel: number): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
		data?: number[]
	}>
};

export interface IGetLastUpdateDataApiResponseWavelet {
	'data-by-timestamp': {
		[dateStamp: string]: {
			Value: number
			SignalRms: number
			ApproximationRms: number
			DecompositionRms: number[]
		}
	}
}

export interface IGetLastUpdateDataApiResponseWavelet3ch {
	'data-by-timestamp': {
		[dateStamp: string]: {
			SDCardState: number;
			DecompositionLevels: number;
			ChannelData: {
				SignalRms: number;
				ApproximationRms: number;
				DecompositionRms: number[];
				SignalQuantile: number;
				ApproximationQuantile: number;
				DecompositionQuantile: number[];
			}[]
		}
	}
}

export interface IGetLastUpdateDataApiResponseFFT {
	'data-by-timestamp': {
		[dateStamp: string]: {
			Values: number[]
		}
	}
}

const GetLastUpdateDataApiWavelet: IGetLastUpdateDataApi = async (object, num_intervals, chanel) => {
	const res = await getApi<IGetLastUpdateDataApiResponseWavelet>(
		"get_current_data",
		{id: object.id, num_intervals: num_intervals.toString()}
	)
	if (res.status != "ok" || res.data == undefined)
		return {status: res.status, message: res.message};

	const columnsData = [
		Object.values(res.data['data-by-timestamp'])[0].SignalRms,
		Object.values(res.data['data-by-timestamp'])[0].ApproximationRms,
		...(Object.values(res.data['data-by-timestamp'])[0].DecompositionRms as number[])
	]
	return {status: "ok", message: res.message, data: columnsData};
}

const GetLastUpdateDataApiWavelet3ch: IGetLastUpdateDataApi = async (object, num_intervals, chanel) => {
	const res = await getApi<IGetLastUpdateDataApiResponseWavelet3ch>(
		"get_current_data",
		{id: object.id, num_intervals: num_intervals.toString()}
	)
	if (res.status != "ok" || res.data == undefined)
		return {status: res.status, message: res.message};

	const columnsData = [
		Object.values(res.data['data-by-timestamp'])[0].ChannelData[chanel].SignalRms,
		Object.values(res.data['data-by-timestamp'])[0].ChannelData[chanel].ApproximationRms,
		...(Object.values(res.data['data-by-timestamp'])[0].ChannelData[chanel].DecompositionRms as number[])
	]
	return {status: "ok", message: res.message, data: columnsData};
}


const GetLastUpdateDataApiFFT: IGetLastUpdateDataApi = async (object, num_intervals, chanel) => {
	const res = await getApi<IGetLastUpdateDataApiResponseFFT>(
		"get_current_data",
		{id: object.id, num_intervals: num_intervals.toString()}
	)
	if (res.status != "ok" || res.data == undefined)
		return {status: res.status, message: res.message};

	const columnsData = Object.values(res.data['data-by-timestamp'])[0].Values
	return {status: "ok", message: res.message, data: columnsData};
}

const GetLastUpdateDataApiFFT3Ch: IGetLastUpdateDataApi = async (object, num_intervals, channel) => {
	const res = await getApi<IGetLastUpdateDataApiResponseFFT>(
		"get_current_data",
		{id: object.id, num_intervals: num_intervals.toString()}
	)

	const totalChannels = LastUpdateChartObjectConfigsDict[object.type].channelsCnt;

	if (res.status != "ok" || res.data == undefined)
		return {status: res.status, message: res.message};

	let columnsData = Object.values(res.data['data-by-timestamp'])[0].Values
	const blockLen = Math.floor(columnsData.length / totalChannels)
	const startIndex = blockLen * (channel);
	const endIndex = blockLen * (channel + 1);

	columnsData = columnsData.slice(startIndex, endIndex);

	return {status: "ok", message: res.message, data: columnsData};
}


export const GetLastUpdateDataApi: IGetLastUpdateDataApi = async (object, num_intervals, channel) => {
	if (object.type === 'wavelet') {
		return await GetLastUpdateDataApiWavelet(object, num_intervals, channel);
	}
	if (object.type === 'CheckerWavelet-3ch') {
		return await GetLastUpdateDataApiWavelet3ch(object, num_intervals, channel);
	}
	if (object.type == 'fft' || object.type == 'FFT_Checker') {
		return await GetLastUpdateDataApiFFT(object, num_intervals, channel);
	}
	if (object.type == 'fft-3ch' || object.type == 'Checker-3ch') {
		return await GetLastUpdateDataApiFFT3Ch(object, num_intervals, channel);
	}
	return {status: "ok", message: ""}
};