import {getApi, IApiResponseMessage, IApiResponseStatus, postApi} from "@/api/base";


type ILoginApi = {
	(login: string, password: string): Promise<{ status: IApiResponseStatus, message?: IApiResponseMessage, }>
};

// fetch("https://bkmz.pro/api/login", {
// 	"headers": {
// 		"accept": "text/plain",
// 		"accept-language": "en,ru;q=0.9",
// 		"content-type": "application/json",
// 		"priority": "u=1, i",
// 		"sec-ch-ua": "\"Not A(Brand\";v=\"8\", \"Chromium\";v=\"132\", \"YaBrowser\";v=\"25.2\", \"Yowser\";v=\"2.5\", \"YaBrowserCorp\";v=\"132.0\"",
// 		"sec-ch-ua-mobile": "?0",
// 		"sec-ch-ua-platform": "\"Windows\"",
// 		"sec-fetch-dest": "empty",
// 		"sec-fetch-mode": "cors",
// 		"sec-fetch-site": "same-origin",
// 		"Referer": "https://bkmz.pro/swagger-ui/index.html",
// 		"Referrer-Policy": "strict-origin-when-cross-origin"
// 	},
// 	"body": "{\n  \"username\": \"test1\",\n  \"password\": \"Qwerty111\"\n}",
// 	"method": "POST"
// });
// fetch("https://bkmz.pro/api/login", {
// 	"headers": {
// 		"accept": "*/*",
// 		"accept-language": "en,ru;q=0.9",
// 		"content-type": "text/plain;charset=UTF-8",
// 		"priority": "u=1, i",
// 		"sec-ch-ua": "\"Not A(Brand\";v=\"8\", \"Chromium\";v=\"132\", \"YaBrowser\";v=\"25.2\", \"Yowser\";v=\"2.5\", \"YaBrowserCorp\";v=\"132.0\"",
// 		"sec-ch-ua-mobile": "?0",
// 		"sec-ch-ua-platform": "\"Windows\"",
// 		"sec-fetch-dest": "empty",
// 		"sec-fetch-mode": "cors",
// 		"sec-fetch-site": "cross-site",
// 		"Referer": "https://localhost:3000/",
// 		"Referrer-Policy": "strict-origin-when-cross-origin"
// 	},
// 	"body": "{\"username\":\"test1\",\"password\":\"Qwerty111\"}",
// 	"method": "POST"
// });


export const LoginApi: ILoginApi = async (login, password) => {
	const res = await postApi<null>(
		"login",
		undefined,
		{username: login, password: password}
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