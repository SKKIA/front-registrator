import {encodePathSegment, getApiData, IApiResponseMessage, IApiResponseStatus} from "@/api";
import {BACK_API_SITE} from "@/config/links";

import {useEffect} from 'react';
import useApi from "@/api/useApi";

export function useAllConfigsApi() {
	const api = useApi<string[]>('config/admin/types',
		'GET', 'json', undefined, null,
	);

	useEffect(() => {
		api.execute();

		return () => {
			api.cancel();
		};
	}, []);

	return api;
}


export const useConfigByNameByAdminApi = (name: string) => {
	const encodedName = encodePathSegment(name);
	const api = useApi<string>(`config/admin/type/${encodedName}`,
		'GET', 'text', undefined, null,
	);

	useEffect(() => {
		api.execute();

		return () => {
			api.cancel();
		};
	}, [name]);

	return api;
}

type SetConfigApi = {
	(name: string, config: string): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
	}>
};

/**
 * Сохраняет или обновляет конфигурацию для указанного типа через API администратора.
 *
 * @async
 * @function SetConfigApi
 * @param {string} name - Название типа конфигурации, которую нужно установить.
 * @param {string} config - Конфигурация в формате строки, которую необходимо сохранить.
 * @returns {Promise<{
 *   status: IApiResponseStatus,
 *   message?: IApiResponseMessage
 * }>} Promise, который возвращает объект ответа с результатом операции.
 *
 * @example
 * SetConfigApi("example", "{...}").then(response => {
 *   if (response.status === 'ok') {
 *     console.log('Конфигурация успешно сохранена.');
 *   } else {
 *     console.error('Ошибка при сохранении конфигурации:', response.message);
 *   }
 * });
 */
export const SetConfigApi: SetConfigApi = async (name, config) => {
	const encodedName = encodePathSegment(name);
	const res = await getApiData<string>({
		back_api_site: BACK_API_SITE + `config/admin/type/${encodedName}`,
		RequestInit: {
			method: "PUT",
			cache: "no-store",
			credentials: 'include',
			body: config,
			headers: {
				'Accept': 'application/json',
				'Content-Type': 'application/json'
			},
		}
	})
	return {status: res.status, message: res.message};
}