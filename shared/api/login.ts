import {getApi, IApiResponseMessage, IApiResponseStatus, postApi} from "@/shared/api/base";


type ILoginApi = {
	(login: string, password: string): Promise<{ status: IApiResponseStatus, message?: IApiResponseMessage, }>
};


export const LoginApi: ILoginApi = async (login, password) => {
	const res = await getApi<null>(
		"authenticate",
		{login: login, password: password}
	);
	return {status: res.status, message: res.message}
};

type IRegisterApi = {
	(login: string, password: string, id: string): Promise<{ status: IApiResponseStatus, message?: IApiResponseMessage, }>
};

export const RegisterApi: IRegisterApi = async (login, password, id) => {
	const res = await getApi<null>(
		"register",
		{login: login, password: password, id: id}
	);
	return {status: res.status, message: res.message}
};

interface IChangePasswordApi {
	(newPassword: string): Promise<{ status: IApiResponseStatus, message?: IApiResponseMessage, }>
}

export const ChangePasswordApi: IChangePasswordApi = async (newPassword) =>
	await postApi<null>("change_password", {password: newPassword});


interface ILogOutApi {
	(): Promise<{ status: IApiResponseStatus, message?: IApiResponseMessage, }>
}

export const LogOutApi: ILogOutApi = async () =>
	await postApi<null>("unauthenticate", undefined);