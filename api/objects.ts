import {getApi, IApiResponseMessage, IApiResponseStatus, postApi} from "@/api/base";
import {IObject} from "@/types/registrator/Object";
import {IRegistratorState} from "@/types/registrator/state";
import moment from "moment";
import {SdStateFromDto} from "@/types/registrator/sdState";


type IGetAllObjectsApi = {
	(): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
		objects?: number[]
	}>
}

interface IGetAllObjectsApiResponse {
	"checkerIds": number[]
}

export const GetAllObjectsApi: IGetAllObjectsApi = async () => {
	const res = await getApi<IGetAllObjectsApiResponse>(
		"objects", undefined, undefined
	);

	return {status: res.status, message: res.message, objects: res.data?.checkerIds}
};
// curl ^"https://bkmz.pro/api/objects^" ^
// -H ^"accept: application/json^" ^
// -H ^"accept-language: en,ru;q=0.9^" ^
// -H ^"cookie: accessToken=eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ0ZXN0XzI0XzAzXzIwMjVAbWFpbC5ydSIsInJvbGVzIjpbIlJPTEVfVVNFUiJdLCJpYXQiOjE3NDI5ODI3NTksImV4cCI6MTc0MzAxODc1OX0.WrXp7QXYznf5duIhA7UznCsqBSgVJE_huywQHyXNgfY; refreshToken=eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ0ZXN0XzI0XzAzXzIwMjVAbWFpbC5ydSIsInJvbGVzIjpbIlJPTEVfVVNFUiJdLCJpYXQiOjE3NDI5ODI3NTksImV4cCI6MTc0MzU4NzU1OX0.Yp4vwMmcWrydLEMTZbZsG8XwLKF_JkmqEWn7X73XyeM^" ^
// -H ^"priority: u=1, i^" ^
// -H ^"referer: https://bkmz.pro/swagger-ui/index.html^" ^
// -H ^"sec-ch-ua: ^\^"Not A(Brand^\^";v=^\^"8^\^", ^\^"Chromium^\^";v=^\^"132^\^", ^\^"YaBrowser^\^";v=^\^"25.2^\^", ^\^"Yowser^\^";v=^\^"2.5^\^", ^\^"YaBrowserCorp^\^";v=^\^"132.0^\^"^" ^
// -H ^"sec-ch-ua-mobile: ?0^" ^
// -H ^"sec-ch-ua-platform: ^\^"Windows^\^"^" ^
// -H ^"sec-fetch-dest: empty^" ^
// -H ^"sec-fetch-mode: cors^" ^
// -H ^"sec-fetch-site: same-origin^" ^
// -H ^"user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/132.0.0.0 YaBrowser/25.2.0.0 Safari/537.36^"
//
// curl ^"https://bkmz.pro/api/objects^" ^
// -H ^"accept: */*^" ^
// -H ^"accept-language: en,ru;q=0.9^" ^
// -H ^"origin: https://localhost:3000^" ^
// -H ^"priority: u=1, i^" ^
// -H ^"referer: https://localhost:3000/^" ^
// -H ^"sec-ch-ua: ^\^"Not A(Brand^\^";v=^\^"8^\^", ^\^"Chromium^\^";v=^\^"132^\^", ^\^"YaBrowser^\^";v=^\^"25.2^\^", ^\^"Yowser^\^";v=^\^"2.5^\^", ^\^"YaBrowserCorp^\^";v=^\^"132.0^\^"^" ^
// -H ^"sec-ch-ua-mobile: ?0^" ^
// -H ^"sec-ch-ua-platform: ^\^"Windows^\^"^" ^
// -H ^"sec-fetch-dest: empty^" ^
// -H ^"sec-fetch-mode: cors^" ^
// -H ^"sec-fetch-site: cross-site^" ^
// -H ^"user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/132.0.0.0 YaBrowser/25.2.0.0 Safari/537.36^"
//

type IGetObjectApi = {
	(id: string): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
		object?: IObject
	}>
}

interface IGetObjectApiResponse {
	"state": {
		"isOnline": true,
		"onlineUpdateTime": "string"
	},
	"checkerType": "string",
	"memoryUsage": 0,
	"coefficient": 0,
	"name": "string",
	"frequency": 0,
	"address": "string"
}

export const GetObjectApi: IGetObjectApi = async (id) => {
	const res = await getApi<IGetObjectApiResponse>(
		"get_checker_info",
		undefined,{id: id}
	);

	if (!res.data) {
		return {status: res.status, message: res.message,}
	}

	const state: IRegistratorState = {
		isOnline: res.data.state.isOnline,
		onlineUpdateTime: moment(res.data.state.onlineUpdateTime)
	}

	const object: IObject = {
		id: id,
		name: res.data.name,
		state: state,
		type: res.data.checkerType,//todo: rename

		comment: res.data.address,
		memoryResource: SdStateFromDto(res.data.memoryUsage),
		periodCollectDate: res.data.frequency,
		ratio: res.data.coefficient,

		measurementUnit: "Вт", // TODO
		graphUpdateFrequency: 60, // TODO
	}

	return {status: res.status, message: res.message, object: object}
};

export async function UpdateObjectApi(object: IObject) {
	const res = await postApi(
		"set_checker_config",
		undefined, {
			id: object.id,
			checkerType: object.type, //todo: rename
			coefficient: object.ratio.toString(),
			frequency: object.periodCollectDate.toString(),
		}
	);
	return {status: res.status, message: res.message}
}