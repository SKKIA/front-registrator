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

export const getApiQueueMap = (queue: Map<string, string> | undefined): string => {
	if (!queue || queue.size === 0) return "";

	return Array.from(queue.entries())
		.map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
		.join("&");
}


export type IApiResponseStatus = 'ok' | 'unlogin' | 'error';
export type IApiResponseMessage = string | undefined;
type IResultApi<T> = {
	data: T | undefined,
	status: IApiResponseStatus,
	message?: IApiResponseMessage,
}
export const getApiData = async <T>({back_api_site, RequestInit}: IProps): Promise<IResultApi<T>> => {
	// Track if Authorization header was sent for this request
	let authHeaderSent = false;
	if (RequestInit?.headers) {
		if (RequestInit.headers instanceof Headers) {
			authHeaderSent = RequestInit.headers.has('Authorization');
		} else if (Array.isArray(RequestInit.headers)) {
			authHeaderSent = RequestInit.headers.some(([key]) => key.toLowerCase() === 'authorization');
		} else if (typeof RequestInit.headers === 'object') {
			authHeaderSent = 'Authorization' in RequestInit.headers;
		}
	}
	
	try {
		const res = await fetch(back_api_site, RequestInit);
		if (!res.ok) {
			const responseText = await res.text();
			let errorMessage: string;
			try {
				const errorJson = JSON.parse(responseText);
				errorMessage = errorJson.message || errorJson.status || responseText;
			} catch {
				errorMessage = responseText || "Unknown error";
			}
			
			// Only clear token on 401 if Authorization header was sent (token was invalid)
			// Don't clear token if no token was sent (user not logged in yet)
			if (res.status === 401 && typeof window !== 'undefined') {
				if (authHeaderSent) {
					// Token was sent but rejected - invalid token, clear it
					const tokenBefore = localStorage.getItem("accessToken");
					const tokenLength = tokenBefore ? tokenBefore.length : 0;
					localStorage.removeItem("accessToken");
					const tokenAfter = localStorage.getItem("accessToken");
					console.error(`[getApiData] 401 Unauthorized: Token was rejected by server for ${back_api_site}`);
					console.error(`[getApiData] Token before: ${tokenBefore ? `present (length: ${tokenLength})` : 'missing'}, after clear: ${tokenAfter ? 'still present (ERROR!)' : 'cleared'}`);
					console.error(`[getApiData] Response body:`, errorMessage);
				} else {
					// No token was sent - this is expected for unauthenticated requests
					console.debug(`[getApiData] 401 Unauthorized: No token was sent for ${back_api_site} (expected for unauthenticated requests)`);
				}
			}
			return {data: undefined, status: res.status == 401 ? 'unlogin' : 'error', message: errorMessage}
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

export async function requestApi<ApiResult>(
	address: string,
	method: 'GET' | 'POST' | 'PUT',
	queue?: { [key: string]: string } | undefined,
	body?: Object | undefined,
): Promise<IResultApi<ApiResult>> {
	// Get token from localStorage for Authorization header
	const token = typeof window !== 'undefined' ? localStorage.getItem("accessToken") : null;
	
	const headers: HeadersInit = {
		'Accept': 'application/json',
		'Content-Type': 'application/json'
	};
	
	// Add Authorization header if token exists
	if (token) {
		headers['Authorization'] = `Bearer ${token}`;
		console.log(`[requestApi] Adding Authorization header for ${address}, token length: ${token.length}`);
	} else {
		console.warn(`[requestApi] No token found in localStorage for ${address}. localStorage keys:`, 
			typeof window !== 'undefined' ? Object.keys(localStorage) : 'N/A');
	}
	
	const requestInit: RequestInit = {
		method: method,
		cache: "no-store",
		credentials: 'include',
		body: body ? JSON.stringify(body) : undefined,
		headers: headers,
	};
	
	return getApiData({
		back_api_site: BACK_API_SITE + address + ((queue === undefined) ? "" : "?" + getApiQueue(queue)),
		RequestInit: requestInit
	})
}

export async function getApi<ApiResult>(
	address: string,
	queue?: { [key: string]: string } | undefined,
	body?: Object | undefined,
): Promise<IResultApi<ApiResult>> {
	return requestApi(address, "GET", queue, body);
}

export async function postApi<ApiResult>(
	address: string,
	queue?: { [key: string]: string } | undefined,
	body?: Object | undefined,
): Promise<IResultApi<ApiResult>> {
	return requestApi(address, "POST", queue, body);
}

export async function putApi<ApiResult>(
	address: string,
	queue?: { [key: string]: string } | undefined,
	body?: Object | undefined,
): Promise<IResultApi<ApiResult>> {
	return requestApi(address, "PUT", queue, body);
}