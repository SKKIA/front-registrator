import {getApi, IApiResponseMessage, IApiResponseStatus} from "@/shared/api/base";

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
		"get_checkers", {id: id}
	);
	if (!res.data) {
		return {status: res.status, message: res.message, state: {title: ""}}
	}
	if (!res.data.title) {
		return {status: res.status, message: res.message, state: {title: "Ещё не установлен"}}
	}

	return {status: res.status, message: res.message, state: {title: res.data.title}}
};