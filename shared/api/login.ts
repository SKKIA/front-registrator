import {getApi, IApiResponseMessage, IApiResponseStatus} from "@/shared/api/base";


interface ILoginApi {
	(login: string, password: string): Promise<{ status: IApiResponseStatus, message?: IApiResponseMessage, }>
}


export const LoginApi: ILoginApi = async (login, password) => {
	const res = await getApi<null>(
		"authenticate",
		{login: login, password: password}
	);
	return {status: res.status, message: res.message}
};
