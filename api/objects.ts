import {getApi, IApiResponseMessage, IApiResponseStatus, putApi} from "@/api/base";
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

		// Guard against missing onlineState from backend
		const os = res.data.onlineState ?? { online: false, howLong: 0 } as { online: boolean, howLong: number };
		const state: IRegistratorState = {
			isOnline: os.online,
			onlineUpdateTime: moment(os.howLong)
		}

		const object: IObject = {
			id: id,
			name: res.data.name,
			state: state,
			type: res.data.type,

			comment: res.data.comment,
			address: res.data.address,
			memoryState: SdStateFromDto(res.data.memoryState),
			periodCollectDate: res.data.periodCollectDate,
			ratio: res.data.ratio,

			measurementUnit: res.data.measurementUnit,
			graphUpdateFrequency: res.data.graphUpdateFrequency,
		}

		return {status: res.status, message: res.message, object: object}
	};

export async function UpdateObjectApi(object: IObject) {
	const res = await putApi(
		`object/${object.id}`,
		undefined, {
			name: object.name,
			comment: object.comment,
			address: object.address,

			periodCollectDate: object.periodCollectDate,
			ratio: object.ratio,
			measurementUnit: object.measurementUnit,
			graphUpdateFrequency: object.graphUpdateFrequency,
		}
	);
	return {status: res.status, message: res.message}
}