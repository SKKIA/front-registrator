import {IApiResponseMessage, IApiResponseStatus, postApi} from "@/api/base";

interface IChangePasswordApi {
  (oldPassword: string, newPassword: string): Promise<{ status: IApiResponseStatus, message?: IApiResponseMessage, }>
}

export const ChangePasswordApi: IChangePasswordApi = async (oldPassword, newPassword) =>
  await postApi<null>("user/change_password", undefined, {old_password: oldPassword, new_password: newPassword});

type UserDataDto = { email: string, name: string, admin: boolean }
interface IGetUserApi {
  status: IApiResponseStatus,
  message?: IApiResponseMessage,
  data?: UserDataDto
}

export async function GetUserApi(): Promise<IGetUserApi> {
  const resultApi = await postApi<{data: UserDataDto}>("user", undefined, undefined);
  return {...resultApi, data: resultApi.data?.data}
}

