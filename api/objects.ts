import {getApi, IApiResponseMessage, IApiResponseStatus, postApi} from "@/api/base";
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
	const res = await getApi<IGetAllObjectsApiResponse>(
		"objects", undefined, undefined
	);

	return {status: res.status, message: res.message, objects: res.data}
};

type IGetObjectApi = {
	(id: string): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
		object?: IObject
	}>
}

interface IGetObjectApiResponse {
	"id": string, //"10012313"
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
}

export const GetObjectApi: IGetObjectApi = async (id) => {
	const res = await getApi<IGetObjectApiResponse>(
		`object/${id}`, undefined, undefined
	);

	if (!res.data) {
		return {status: res.status, message: res.message,}
	}

	const state: IRegistratorState = {
		isOnline: res.data.onlineState.online,
		onlineUpdateTime: moment(res.data.onlineState.howLong)
	}

	const object: IObject = {
		id: res.data.id,
		name: res.data.name,
		state: state,
		type: res.data.type,

		comment: res.data.address,
		memoryState: SdStateFromDto(res.data.memoryState),
		periodCollectDate: res.data.periodCollectDate,
		ratio: res.data.ratio,

		measurementUnit: res.data.measurementUnit,
		graphUpdateFrequency: res.data.graphUpdateFrequency,
	}

	return {status: res.status, message: res.message, object: object}
};

export async function UpdateObjectApi(object: IObject) {
	const res = await postApi(
		"set_checker_config",
		undefined, {
			id: object.id,
			checkerType: object.type, //todo: rename
			coefficient: object.ratio.toString(),
			frequency: object.periodCollectDate.toString(),
		}
	);
	return {status: res.status, message: res.message}
}