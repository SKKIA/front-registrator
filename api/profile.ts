import {IApiResponseMessage, IApiResponseStatus, postApi} from "@/api/base";

interface IChangePasswordApi {
	(oldPassword: string, newPassword: string): Promise<{ status: IApiResponseStatus, message?: IApiResponseMessage, }>
}

export const ChangePasswordApi: IChangePasswordApi = async (oldPassword, newPassword) =>
	await postApi<null>("user/change_password", undefined, {old_password: oldPassword, new_password: newPassword});

interface IGetUserApi {
	(): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
		data?: { email: string, name: string, admin: boolean }
	}>
}

export const GetUserApi: IGetUserApi = async () => {
	// Check if token exists before making request
	const token = typeof window !== 'undefined' ? localStorage.getItem("accessToken") : null;
	if (!token) {
		console.log("GetUserApi: No token found, returning unlogin status");
		return {
			status: 'unlogin' as IApiResponseStatus,
			message: 'No token found',
			data: undefined
		};
	}
	
	const response = await postApi<any>("user", undefined, undefined);
	
	// The backend returns { status, data, message } structure
	// postApi returns { status, data, message } where data is the parsed JSON
	// So we need to extract the data field from the response
	if (response.status === 'ok' && response.data) {
		// response.data is the UserInfoResponse object: { status, data: { email, name, admin }, message }
		// We need to extract the inner data field
		const userInfoResponse = response.data as any;
		if (userInfoResponse.data) {
			return {
				status: response.status,
				message: userInfoResponse.message || response.message,
				data: userInfoResponse.data
			};
		}
		// If the response structure is different, try to use response.data directly
		if (userInfoResponse.email || userInfoResponse.name !== undefined) {
			return {
				status: response.status,
				message: userInfoResponse.message || response.message,
				data: userInfoResponse
			};
		}
	}
	
	return {
		status: response.status,
		message: response.message,
		data: undefined
	};
};
