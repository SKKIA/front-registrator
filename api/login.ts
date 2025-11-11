import {IApiResponseMessage, IApiResponseStatus, postApi} from "@/api/base";


type ILoginApi = {
	(login: string, password: string): Promise<{ status: IApiResponseStatus, message?: IApiResponseMessage, }>
};

interface AuthResponse {
	status: string;
	token?: string;
	message?: string;
}

export const LoginApi: ILoginApi = async (login, password) => {
	const res = await postApi<AuthResponse>(
		"login",
		undefined,
		{username: login, password: password}
	);
	
	console.log("Login response:", { 
		httpStatus: res.status, 
		hasData: !!res.data, 
		responseBodyStatus: res.data?.status,
		hasToken: !!res.data?.token, 
		fullData: res.data,
		message: res.message
	});
	
	// Store token in localStorage for Authorization header
	// Check if HTTP request was successful (res.status === "ok") AND token exists in response body
	// Also check response body status if present (backend returns { status: "ok", token: "..." })
	if (res.status === "ok" && res.data?.token) {
		if (typeof window !== 'undefined') {
			localStorage.setItem("accessToken", res.data.token);
			const savedToken = localStorage.getItem("accessToken");
			console.log("Token saved to localStorage. Length:", res.data.token.length, "Verified:", savedToken ? "yes" : "no");
			console.log("Token preview:", res.data.token.substring(0, 30) + "...");
		}
	} else {
		console.warn("Login failed or no token in response:", {
			httpStatus: res.status,
			responseBodyStatus: res.data?.status,
			hasData: !!res.data,
			hasToken: !!res.data?.token,
			message: res.message,
			fullResponse: res
		});
	}
	
	return {status: res.status, message: res.message || res.data?.message}
};

type IRegisterApi = {
	(login: string, password: string): Promise<{ status: IApiResponseStatus, message?: IApiResponseMessage, }>
};

export const RegisterApi: IRegisterApi = async (login, password) => {
	const res = await postApi<AuthResponse>(
		"register",
		undefined,
		{username: login, password: password}
	);
	
	console.log("Register response:", { 
		httpStatus: res.status, 
		hasData: !!res.data, 
		responseBodyStatus: res.data?.status,
		hasToken: !!res.data?.token, 
		fullData: res.data,
		message: res.message
	});
	
	// Store token in localStorage for Authorization header
	// Check if HTTP request was successful (res.status === "ok") AND token exists in response body
	// Also check response body status if present (backend returns { status: "ok", token: "..." })
	if (res.status === "ok" && res.data?.token) {
		if (typeof window !== 'undefined') {
			localStorage.setItem("accessToken", res.data.token);
			const savedToken = localStorage.getItem("accessToken");
			console.log("Token saved to localStorage. Length:", res.data.token.length, "Verified:", savedToken ? "yes" : "no");
			console.log("Token preview:", res.data.token.substring(0, 30) + "...");
		}
	} else {
		console.warn("Registration failed or no token in response:", {
			httpStatus: res.status,
			responseBodyStatus: res.data?.status,
			hasData: !!res.data,
			hasToken: !!res.data?.token,
			message: res.message,
			fullResponse: res
		});
	}
	
	return {status: res.status, message: res.message || res.data?.message}
};

interface ILogOutApi {
	(): Promise<{ status: IApiResponseStatus, message?: IApiResponseMessage, }>
}

export const LogOutApi: ILogOutApi = async () => {
	// Remove token from localStorage on logout
	localStorage.removeItem("accessToken");
	return await postApi<null>("unauthenticated", undefined, undefined);
};