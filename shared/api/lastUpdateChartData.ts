import {getApi, IApiResponseMessage, IApiResponseStatus} from "@/shared/api/base";
import {IObject} from "@/types/registrator/Object";

type IGetLastUpdateDataApi = {
	(object: IObject, num_intervals: number): Promise<{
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

export interface IGetLastUpdateDataApiResponseFFT {
	'data-by-timestamp': {
		[dateStamp: string]: {
			Values: number[]
		}
	}
}

const GetLastUpdateDataApiWavelet: IGetLastUpdateDataApi = async (object, num_intervals) => {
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

const GetLastUpdateDataApiFFT: IGetLastUpdateDataApi = async (object, num_intervals) => {
	const res = await getApi<IGetLastUpdateDataApiResponseFFT>(
		"get_current_data",
		{id: object.id, num_intervals: num_intervals.toString()}
	)
	if (res.status != "ok" || res.data == undefined)
		return {status: res.status, message: res.message};

	const columnsData = Object.values(res.data['data-by-timestamp'])[0].Values
	return {status: "ok", message: res.message, data: columnsData};
}


export const GetLastUpdateDataApi: IGetLastUpdateDataApi = async (object, num_intervals) => {
	if (object.type === 'wavelet') {
		return await GetLastUpdateDataApiWavelet(object, num_intervals);
	}
	if (object.type == 'fft') {
		return await GetLastUpdateDataApiFFT(object, num_intervals);
	}
	return {status: "ok", message: ""}
};