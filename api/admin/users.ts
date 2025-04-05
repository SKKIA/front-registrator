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
	const res = await getApi<{ name: string }[]>("admin/users")
	if (res.status == 'ok') {
		userStore.updateLastCheck();
	}
	return res;
}

type IGetAllUserInfoApi = {
	(): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
		data?: { id: string, login: string, email: string }[]
	}>
};

export const GetAllUserInfoApi: IGetAllUserInfoApi = async () => {
	const res = await getApi<{ id: string, login: string, email: string }[]>("admin/users/info")
	if (res.status == 'ok') {
		userStore.updateLastCheck();
	}
	return res;
}

type IGetUserObjectsApi = {
	(name: string): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
		data?: string[]
	}>
};

export const GetUserObjectsApi: IGetUserObjectsApi = async (name) => {
	const res = await getApi<string[]>("admin/user/objectIds", {name: name}, undefined)
	if (res.status == 'ok') {
		userStore.updateLastCheck();
	}
	return res;
}