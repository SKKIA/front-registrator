import {BACK_API_SITE} from "@/config/links";

type IProps = {
	back_api_site: string
	RequestInit?: RequestInit
}

export const getApiQueue = (queue: { [key: string]: any } | undefined) => {
	const queueParams = [] as string[];
	for (const key in queue)
		queueParams.push(`${key}=${queue[key]}`);
	return queueParams.join("&")
}

export type IApiResponseStatus = 'ok' | 'unlogin' | 'error';
export type IApiResponseMessage = string | undefined;
type IResult<T> = {
	data: T | undefined,
	status: IApiResponseStatus,
	message?: IApiResponseMessage,
}
export const getApiData = async <T>({back_api_site, RequestInit}: IProps): Promise<IResult<T>> => {
	try {
		const res = await fetch(back_api_site, RequestInit);
		if (!res.ok)
			return {data: undefined, status: res.status == 401 ? 'unlogin' : 'error', message: await res.text()}

		let json = {} as T;
		const text = await res.text();
		if (text != "")
			json = await JSON.parse(text) as T;

		return {data: json, status: 'ok'}
	} catch (e) {
		return {data: undefined, status: 'error', message: 'self-error: ' + e}
	}
}

export async function getApi<ApiResult>(
	address: string,
	queue: { [key: string]: string } | undefined,
	body: Object | undefined,
): Promise<IResult<ApiResult>> {
	return getApiData({
		back_api_site: BACK_API_SITE + address + ((queue === undefined) ? "" : "?" + getApiQueue(queue)),
		RequestInit: {
			method: 'GET',
			cache: "no-store",
			credentials: 'include',
			body: JSON.stringify(body),
		}
	})
}

export async function postApi<ApiResult>(
	address: string,
	queue: { [key: string]: string } | undefined,
	body: Object | undefined,
): Promise<IResult<ApiResult>> {
	return getApiData({
		back_api_site: BACK_API_SITE + address + ((queue === undefined) ? "" : "?" + getApiQueue(queue)),
		RequestInit: {
			headers: {
				'Content-Type': 'application/json',
			},
			method: 'POST',
			cache: "no-store",
			credentials: 'include',
			body: JSON.stringify(body),
		},
	})
}