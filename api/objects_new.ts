import {IApiResponseMessage, IApiResponseStatus, postApi} from "@/api/base";

type INewObjectApi = {
	(id: string): Promise<{ status: IApiResponseStatus, message?: IApiResponseMessage, }>
};

export const NewObjectApi: INewObjectApi = async (id) => {
	const res = await postApi<null>(
		"authenticate",
		undefined,
		{id: id}
	);
	return {status: res.status, message: res.message}
};