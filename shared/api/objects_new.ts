import {IApiResponseMessage, IApiResponseStatus, postApi} from "@/shared/api/base";

type INewObjectApi = {
	(id: string): Promise<{ status: IApiResponseStatus, message?: IApiResponseMessage, }>
};

export const NewObjectApi: INewObjectApi = async (id) => {
	const res = await postApi<null>(
		"authenticate",
		{id: id}
	);
	return {status: res.status, message: res.message}
};