import {encodePathSegment, getApi, IApiResponseMessage, IApiResponseStatus} from "@/api/base";
import {userStore} from "@/stores";

type GetObjectStateApi = {
	(id: string): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
		state?: string,
	}>
}

interface GetAllObjectsApiResponse {
	"id": string,
	"message": string,
}

export const get_checker_state: GetObjectStateApi = async (id) => {
	const encodedId = encodePathSegment(id);
	const res = await getApi<GetAllObjectsApiResponse>(
		`object/state_for_neural_network/${encodedId}`
	);
	if (res.status == 'ok') {
		userStore.updateLastCheck();
		return {status: res.status, state: res.data?.message};
	}
	return {status: res.status, message: res.message};
};

// type IUpdateObjectStateApi = {
// 	(id: string, state: { title: string }): Promise<{
// 		status: IApiResponseStatus,
// 		message?: IApiResponseMessage,
// 	}>
// }
//
// export const update_checker_state: IUpdateObjectStateApi = async (id, state) => {
// 	return await getApi<IGetAllObjectsApiResponse>(
// 		"set_checker_state",
// 		undefined,
// 		{id: id, state: state.title}
// 	);
// };