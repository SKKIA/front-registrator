import {getApi, IApiResponseMessage, IApiResponseStatus} from "@/api";
import {userStore} from "@/stores";

type IGetAllConfigsApi = {
	(): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
		data?: string[]
	}>
};

export const GetAllConfigsApi: IGetAllConfigsApi = async () => {
	const res = await getApi<string[]>("admin/types")
	if (res.status == 'ok') {
		userStore.updateLastCheck();
		res.data = res.data!.filter(t => t)
	}
	return res;
}