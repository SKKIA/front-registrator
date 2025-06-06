import {getApi, IApiResponseMessage, IApiResponseStatus, postApi} from "@/api";
import {userStore} from "@/stores";


type IGetAllUserApi = {
	(): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
		data?: { name: string }[]
	}>
};

/**
 * @description This function makes a GET request to the 'admin/users' endpoint.
 * If the request is successful (status 'ok'), it updates the user's last check timestamp.
 * @return res
 * in {res.data} - array of user info.
 * User info is {name: string}
 */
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

/**
 * @description This function makes a GET request to the 'admin/users/info' endpoint.
 * If the request is successful (status 'ok'), it updates the user's last check timestamp.
 * @return res
 * in {res.data} - array of user info.
 * User info is { id: string, login: string, email: string }
 */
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

/**
 * @param name - name of user to get objects.
 * @description This function makes a GET request to the 'admin/objects' endpoint.
 * If the request is successful (status 'ok'), it updates the user's last check timestamp.
 * @return res
 * in {res.data} - array of users objects(ids).
 */
export const GetUserObjectsApi: IGetUserObjectsApi = async (name) => {
	const res = await getApi<string[]>("admin/user/objectIds", {name: name}, undefined)
	if (res.status == 'ok') {
		userStore.updateLastCheck();
	}
	return res;
}

type BanUserApi = {
	(name: string, reason?: string): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
	}>
};

export const BanUserApi: BanUserApi = async (name, reason = "Not implement") => {
	const res = await postApi<string[]>("admin/user/ban", undefined, {name: name, reason: reason})
	if (res.status == 'ok') {
		userStore.updateLastCheck();
	}
	return res;
}

type UnBanUserApi = {
	(name: string): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
	}>
};

export const UnBanUserApi: UnBanUserApi = async (name) => {
	const res = await postApi<string[]>("admin/user/unban", undefined, {name: name})
	if (res.status == 'ok') {
		userStore.updateLastCheck();
	}
	return res;
}

type GetUserBanStatusApi = {
	(name: string): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
		banned?: boolean,
	}>
};

export const GetUserBanStatusApi: GetUserBanStatusApi = async (name) => {
	const res = await getApi<{ banned: boolean, username: string }>("admin/user/banned", {name: name})
	return {status: res.status, message: res.message, banned: res.data?.banned};
}