import {IApiResponseMessage, IApiResponseStatus, postApi} from "@/api/base";

interface IChangePasswordApi {
	(oldPassword: string, newPassword: string): Promise<{ status: IApiResponseStatus, message?: IApiResponseMessage, }>
}

export const ChangePasswordApi: IChangePasswordApi = async (oldPassword, newPassword) =>
	await postApi<null>("user/change_password", undefined, {old_password: oldPassword, new_password: newPassword});

interface IGetUserApi {
	(): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
		data?: { email: string, name: string, admin: boolean }
	}>
}

export const GetUserApi: IGetUserApi = async () =>
	await postApi<{ email: string, name: string, admin: boolean }>("user", undefined, undefined);
