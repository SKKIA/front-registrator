import {encodePathSegment, getApi, IApiResponseMessage, IApiResponseStatus, putApi} from "@/api/base";
import {IObject} from "@/types/registrator/Object";
import {IRegistratorState} from "@/types/registrator/state";
import moment from "moment";
import {IMemoryStateDTO, SdStateFromDto} from "@/types/registrator/sdState";


type IGetAllObjectsApi = {
	(): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
		objects?: string[]
	}>
}

type IGetAllObjectsApiResponse = string[];


export const GetAllObjectsApi: IGetAllObjectsApi = async () => {
	const res = await getApi<{data: string[], status: string, message?: string}>("objects");

	return {status: res.status, message: res.message, objects: Array.isArray(res.data?.data) ? res.data.data : []}
};

type IGetObjectApi = {
	(id: string): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
		object?: IObject
	}>
}

interface IGetObjectApiResponse {
	"name": string, //"Подсобка 3"
	"type": string, //"fft"
	"comment": string,// "В подвале кирпичного завода"
	"address": string, // "улица Софьи Ковалевской, 12, Екатеринбург, Свердловская область, 620049"
	"onlineState": {
		"howLong": number,// 3600
		"online": boolean
	},
	"memoryState": IMemoryStateDTO,
	"periodCollectDate": number, // 60
	"ratio": number, // 10,
	"measurementUnit": string, // "Вт",
	"graphUpdateFrequency": number, // 30
	"channelCount"?: number,
	"intervalCount"?: number,
}

export const GetObjectApi: IGetObjectApi = async (id) => {
	const encodedId = encodePathSegment(id);
	const res = await getApi<{data: IGetObjectApiResponse, status: string, message?: string}>(
		`object/${encodedId}`, undefined, undefined
	);

	if (!res.data?.data) {
		return {status: res.status, message: res.message,}
	}

	const objectData = res.data.data;

	const state: IRegistratorState = {
		isOnline: objectData.onlineState?.online ?? false,
		onlineUpdateTime: moment(objectData.onlineState?.howLong ?? 0)
	}

	const object: IObject = {
		id: id,
		name: objectData.name,
		state: state,
		type: objectData.type,

		comment: objectData.comment,
		address: objectData.address,
		memoryState: SdStateFromDto(objectData.memoryState),
		periodCollectDate: objectData.periodCollectDate,
		ratio: objectData.ratio,

		measurementUnit: objectData.measurementUnit,
		graphUpdateFrequency: objectData.graphUpdateFrequency,
		channelCount: objectData.channelCount ?? 1,
		intervalCount: objectData.intervalCount ?? 40,
	}

	return {status: res.status, message: res.message, object: object}
};

export async function UpdateObjectApi(object: IObject) {
	const encodedId = encodePathSegment(object.id);
	const res = await putApi(
		`object/${encodedId}`,
		undefined, {
			name: object.name,
			comment: object.comment,
			address: object.address,

			periodCollectDate: object.periodCollectDate,
			ratio: object.ratio,
			measurementUnit: object.measurementUnit,
			graphUpdateFrequency: object.graphUpdateFrequency,
			channelCount: object.channelCount,
			intervalCount: object.intervalCount,
		}
	);
	return {status: res.status, message: res.message}
}