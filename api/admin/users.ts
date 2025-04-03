import {getApi, IApiResponseMessage, IApiResponseStatus} from "@/api";
import {userStore} from "@/stores";


type IGetAllUserApi = {
	(): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
		data?: { name: string }[]
	}>
};

export const GetAllUserApi: IGetAllUserApi = async () => {
	const res = await getApi<{ name: string }[]>(
		"admin/users",
	)

	if (res.status == 'ok') {
		userStore.updateLastCheck();
	}
	return res;

}