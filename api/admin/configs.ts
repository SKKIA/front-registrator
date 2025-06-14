import {getApi, getApiData, IApiResponseMessage, IApiResponseStatus} from "@/api";
import {userStore} from "@/stores";
import {BACK_API_SITE} from "@/config/links";

type GetAllConfigsApi = {
	(): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
		data?: string[]
	}>
};

/**
 * Получает все доступные типы конфигураций из API администратора.
 *
 * @async
 * @function GetAllConfigsApi
 * @returns {Promise<{
 *   status: IApiResponseStatus,
 *   message?: IApiResponseMessage,
 *   data?: string[]
 * }>} Promise, который возвращает объект ответа API, содержащий:
 * - `status`: Статус ответа ('ok' или 'error')
 * - `message`: Необязательное сообщение от API
 * - `data`: Необязательный массив строк с типами конфигураций (отфильтрованы пустые значения)
 *
 * @description Отправляет GET-запрос на эндпоинт 'admin/types'. При успешном ответе обновляет метку времени последней проверки в `userStore` и удаляет пустые значения из полученных данных.
 *
 * @example
 * GetAllConfigsApi().then(response => {
 *   if (response.status === 'ok') {
 *     console.log('Доступные типы конфигураций:', response.data);
 *   } else {
 *     console.error('Ошибка:', response.message);
 *   }
 * });
 */
export const GetAllConfigsApi: GetAllConfigsApi = async () => {
	const res = await getApi<string[]>("config/admin/types");
	if (res.status == 'ok') {
		userStore.updateLastCheck();
		res.data = res.data!.filter(t => t);
	}
	return res;
}

type GetConfigApi = {
	(name: string): Promise<{
		status: IApiResponseStatus,
		message?: IApiResponseMessage,
		data?: string
	}>
};

/**
 * Получает данные конфигурации по её названию из API администратора.
 *
 * @async
 * @function GetConfigApi
 * @param {string} name - Название типа конфигурации, которую необходимо получить.
 * @returns {Promise<{
 *   status: IApiResponseStatus,
 *   message?: IApiResponseMessage,
 *   data?: string
 * }>} Promise, который возвращает объект ответа API, содержащий:
 * - `status`: Статус ответа
 * - `message`: Необязательное сообщение от API
 * - `data`: Конфигурационные данные, если они есть
 *
 * @example
 * GetConfigApi("example").then(response => {
 *   if (response.status === 'ok') {
 *     console.log('Информация о типе:', response.data);
 *   } else {
 *     console.error('Ошибка:', response.message);
 *   }
 * });
 */
export const GetConfigApi: GetConfigApi = async (name: string) => {
	const res = await getApi<string>(`config/admin/type/${name}`)
	if (res.status !=="ok" || !res.data) {
		return {status: res.status, message: res.message};
	}
	return {status: res.status, message: res.message, data: res.data};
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
	const res = await getApiData<string>({
		back_api_site: BACK_API_SITE + `config/admin/type/${name}`,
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