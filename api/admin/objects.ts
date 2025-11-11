import {encodePathSegment, getApi, IApiResponseMessage, IApiResponseStatus} from "@/api";
import {userStore} from "@/stores";

type IGetAllObjectsApi = {
	(): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
		data?: string[]
	}>
};

/**
 * @description This function makes a GET request to the 'admin/objects' endpoint.
 * If the request is successful (status 'ok'), it updates the user's last check timestamp.
 * @return res
 * in {res.data} - array of object ids
 */
export const GetAllObjectsApi: IGetAllObjectsApi = async () => {
	const res = await getApi<string[]>("admin/objects")
	if (res.status == 'ok') {
		userStore.updateLastCheck();
	}
	return res;
}
export type AdminObject = {
	"id": string;
	"mac": string | undefined,
	"type": string,
	"user": string,
	"isOnlineStatus": boolean,
}

type GetObjectAdminApi = {
	(id: string): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
		object?: AdminObject
	}>
}

interface IGetObjectAdminApiResponse {
	"id": string;
	"mac": string | null,
	"type": string,
	"user": string,
	"isOnlineStatus": "true" | "false",
}

export const GetObjectAdminApi: GetObjectAdminApi = async (id) => {
	const encodedId = encodePathSegment(id);
	const res = await getApi<IGetObjectAdminApiResponse>(
		`admin/object/${encodedId}`, undefined, undefined
	);

	if (!res.data || res.status !== "ok") {
		return {status: res.status, message: res.message,}
	}

	const object = {
		...res.data,
		isOnlineStatus: res.data.isOnlineStatus == "true"
	} as AdminObject;

	return {status: res.status, message: res.message, object: object}
};

type GetIdByMacApi = {
	(mac: string): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
		id?: string
	}>
}


type GetIdByMacApiResponse = {
	"id": string,
	"mac": string,
	"type": string,
	"user": string,
	"isOnlineStatus": string
}

export const GetIdByMacApi: GetIdByMacApi = async (mac: string) => {
	const encodedMac = encodePathSegment(mac);
	const res = await getApi<GetIdByMacApiResponse>(
		`admin/object/by_mac/${encodedMac}`, undefined, undefined
	);

	if (!res.data || res.status !== "ok") {
		return {status: res.status, message: res.message,}
	}

	return {status: res.status, message: res.message, id: res.data.id}

}
