import {getApi, IApiResponseMessage, IApiResponseStatus, postApi} from "@/shared/api/base";
import {IObject} from "@/types/registrator/Object";
import {IRegistratorState} from "@/types/registrator/state";
import moment from "moment";
import {SdStateFromDto} from "@/types/registrator/sdState";


type IGetAllObjectsApi = {
	(): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
		objects?: number[]
	}>
}

interface IGetAllObjectsApiResponse {
	"checkerIds": number[]
}

export const GetAllObjectsApi: IGetAllObjectsApi = async () => {
	const res = await getApi<IGetAllObjectsApiResponse>(
		"get_checkers", undefined
	);

	return {status: res.status, message: res.message, objects: res.data?.checkerIds}
};

type IGetObjectApi = {
	(id: string): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
		object?: IObject
	}>
}

interface IGetObjectApiResponse {
	"state": {
		"isOnline": true,
		"onlineUpdateTime": "string"
	},
	"checkerType": "string",
	"memoryUsage": 0,
	"coefficient": 0,
	"name": "string",
	"frequency": 0,
	"address": "string"
}

export const GetObjectApi: IGetObjectApi = async (id) => {
	const res = await getApi<IGetObjectApiResponse>(
		"get_checker_info", {id: id}
	);

	if (!res.data) {
		return {status: res.status, message: res.message,}
	}

	const state: IRegistratorState = {
		isOnline: res.data.state.isOnline,
		onlineUpdateTime: moment(res.data.state.onlineUpdateTime)
	}

	const object: IObject = {
		id: id,
		name: res.data.name,
		state: state,
		type: res.data.checkerType,//todo: rename

		comment: res.data.address,
		memoryResource: SdStateFromDto(res.data.memoryUsage),
		periodCollectDate: res.data.frequency,
		ratio: res.data.coefficient,

		measurementUnit: "Вт", // TODO
		graphUpdateFrequency: 60, // TODO
	}

	return {status: res.status, message: res.message, object: object}
};

export async function UpdateObjectApi(object: IObject) {
	const res = await postApi(
		"set_checker_config", {
			id: object.id,
			checkerType: object.type, //todo: rename
			coefficient: object.ratio.toString(),
			frequency: object.periodCollectDate.toString(),
		}
	);
	return {status: res.status, message: res.message}
}