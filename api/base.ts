import {BACK_API_SITE} from "@/config/links";

type IProps = {
	back_api_site: string
	RequestInit?: RequestInit
}


/**
 * generate url queue from object items: key to string value
 * @param queue - object with queue params: values should be string
 * @return string - generated url
 *
 * @example -
 * const res = getApiQueue({object_id: "123123", time: "now"})
 * "object_id=123123&time=now"
 */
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
/**
 * Do fetch request to serer with and return status of request.
 * If status is "ok" - return json data (if req has it)
 * If status is "unlogin" - it means that server response code is 401 - return add message: server text output
 * If status is "error" - it means that server response code is not 401 or error on has error on client -
 * 	return add message: server text output or client error reason
 * @param back_api_site - request to
 * @param RequestInit - request params, you can slip it
 * @typeParam T - type of response json output
 */
export const getApiData = async <T>({back_api_site, RequestInit}: IProps): Promise<IResult<T>> => {
	try {
		const res = await fetch(back_api_site, RequestInit);
		if (!res.ok)
			return {
				data: undefined,
				status: res.status == 401 ? 'unlogin' : 'error',
				message: await res.text()
			}

		let json = {} as T;
		const text = await res.text();
		if (text != "")
			json = await JSON.parse(text) as T;

		return {data: json, status: 'ok'}
	} catch (e) {
		return {data: undefined, status: 'error', message: 'self-error: ' + e}
	}
}

/**
 * Do GET request to backend on entrypoint and return parsed JSON server output.
 * @param address - entrypoint
 * @param queue - object with queue params: values should be string, you can skip it
 * @typeParam ApiResult - type of server json output
 */
export async function getApi<ApiResult>(
	address: string,
	queue: { [key: string]: string } | undefined,
): Promise<IResult<ApiResult>> {
	return getApiData({
		back_api_site: BACK_API_SITE + address + ((queue === undefined) ? "" : "?" + getApiQueue(queue)),
		RequestInit: {
			method: 'GET',
			cache: "no-store",
			credentials: 'include'
		}
	})
}

/**
 * Do POST request to backend on entrypoint and return parsed JSON server output.
 * @param address - entrypoint
 * @param queue - object with queue params: values should be string, you can skip it
 * @typeParam ApiResult - type of server json output
 */
export async function postApi<ApiResult>(
	address: string,
	queue: { [key: string]: string } | undefined,
): Promise<IResult<ApiResult>> {
	return getApiData({
		back_api_site: BACK_API_SITE + address + ((queue === undefined) ? "" : "?" + getApiQueue(queue)),
		RequestInit: {
			method: 'POST',
			cache: "no-store",
			credentials: 'include'
		}
	})
}