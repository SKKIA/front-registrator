import {getApi, IApiResponseMessage, IApiResponseStatus} from "@/api";
import {userStore} from "@/stores";

type IGetAllObjectsApi = {
	(): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
		data?: string[]
	}>
};

export const GetAllObjectsApi: IGetAllObjectsApi = async () => {
	const res = await getApi<string[]>("admin/objects")
	if (res.status == 'ok') {
		userStore.updateLastCheck();
	}
	return res;
}