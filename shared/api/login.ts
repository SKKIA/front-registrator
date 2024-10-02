import {getApi, IApiResponseMessage, IApiResponseStatus} from "@/shared/api/base";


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
