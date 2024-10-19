import {getApi, IApiResponseMessage, IApiResponseStatus} from "@/shared/api/base";
import {IObject} from "@/types/registrator/Object";

type IGetLastUpdateDataApi = {
	(object: IObject, num_intervals: number): Promise<{ status: IApiResponseStatus, message?: IApiResponseMessage, }>
};

export interface IGetLastUpdateDataApiResponse {
	'data-by-timestamp': {
		[dateStamp: string]: {
			Value: number
			SignalRms: number
			ApproximationRms: number
			DecompositionRms: number[]
		}
	}
}

export const GetLastUpdateDataApi: IGetLastUpdateDataApi = async (object, num_intervals) => {
	if (object.type === 'wavelet') {
		const res = await getApi<IGetLastUpdateDataApiResponse>(
			"get_current_data",
			{id: object.id, num_intervals: num_intervals.toString()}
		)
		if (res.status != "ok" || res.data == undefined)
			return res;

		const columnsData = [
			Object.values(res.data['data-by-timestamp'])[0].SignalRms,
			Object.values(res.data['data-by-timestamp'])[0].ApproximationRms,
			...(Object.values(res.data['data-by-timestamp'])[0].DecompositionRms as number[])
		]
		console.log(columnsData)
	}
	return {status: "ok", message: ""}
};