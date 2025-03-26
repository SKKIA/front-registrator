import {IApiResponseMessage, IApiResponseStatus, postApi} from "@/api/base";


type ILoginApi = {
	(login: string, password: string): Promise<{ status: IApiResponseStatus, message?: IApiResponseMessage, }>
};


export const LoginApi: ILoginApi = async (login, password) => {
	const res = await postApi<null>(
		"login",
		undefined,
		{username: login, password: password}
	);
	return {status: res.status, message: res.message}
};

type IRegisterApi = {
	(login: string, password: string): Promise<{ status: IApiResponseStatus, message?: IApiResponseMessage, }>
};

export const RegisterApi: IRegisterApi = async (login, password) => {
	const res = await postApi<null>(
		"register",
		undefined,
		{username: login, password: password}
	);
	return {status: res.status, message: res.message}
};

interface IChangePasswordApi {
	(oldPassword: string, newPassword: string): Promise<{ status: IApiResponseStatus, message?: IApiResponseMessage, }>
}

export const ChangePasswordApi: IChangePasswordApi = async (oldPassword, newPassword) =>
	await postApi<null>("user/change_password", undefined, {oldPassword: oldPassword, newPassword: newPassword});


interface ILogOutApi {
	(): Promise<{ status: IApiResponseStatus, message?: IApiResponseMessage, }>
}

export const LogOutApi: ILogOutApi = async () =>
	await postApi<null>("unauthenticated", undefined, undefined);