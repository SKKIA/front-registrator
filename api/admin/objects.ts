import {getApi, IApiResponseMessage, IApiResponseStatus} from "@/api";
import {userStore} from "@/stores";

type IGetAllObjectsApi = {
	(): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
		data?: string[]
	}>
};

/**
 * @description This function makes a GET request to the 'admin/objects' endpoint.
 * If the request is successful (status 'ok'), it updates the user's last check timestamp.
 * @return res
 * in {res.data} - array of object ids
 */
export const GetAllObjectsApi: IGetAllObjectsApi = async () => {
	const res = await getApi<string[]>("admin/objects")
	if (res.status == 'ok') {
		userStore.updateLastCheck();
	}
	return res;
}
