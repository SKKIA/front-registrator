import {getApi, IApiResponseMessage, IApiResponseStatus} from "@/api/base";

type IGetObjectStateApi = {
	(id: string): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
		state: { title: string },
	}>
}

interface IGetAllObjectsApiResponse {
	"title": string,
	"updateTime": string,
}

export const get_checker_state: IGetObjectStateApi = async (id) => {
	const res = await getApi<IGetAllObjectsApiResponse>(
		"get_checker_state",
		undefined,
		{id: id, time: new Date().toISOString()}
	);
	if (!res.data) {
		return {status: res.status, message: res.message, state: {title: ""}}
	}
	if (!res.data.title) {
		return {status: res.status, message: res.message, state: {title: "Ещё не установлен"}}
	}

	return {status: res.status, message: res.message, state: {title: res.data.title}}
};

type IUpdateObjectStateApi = {
	(id: string, state: { title: string }): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
	}>
}

export const update_checker_state: IUpdateObjectStateApi = async (id, state) => {
	return await getApi<IGetAllObjectsApiResponse>(
		"set_checker_state",
		undefined,
		{id: id, state: state.title}
	);
};