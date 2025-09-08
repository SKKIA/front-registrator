import {useCallback, useMemo, useRef, useState} from 'react';
import {BACK_API_SITE} from "@/config/links";
import {getApiQueueMap} from "@/api/base";

type ApiResponse<T> = {
	status: number | null;
	text: string | null;
	data: T | null;
	cancel: () => void;
	isLoading: boolean;
	execute: () => Promise<void>;
};

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

/**
 * Custom React hook for making API requests with support for cancellation and loading state.
 *
 * @template T - The type of the response data.
 * @param {string} address - The endpoint address for the API request.
 * @param {HttpMethod} [method='GET'] - The HTTP method to use for the request.
 * @param {'json' | 'text' | 'blob'} [responseType='json'] - The expected response type.
 * @param {{ [key: string]: any } | undefined} queue - Optional query parameters for the request.
 * @param {any} [body=null] - The request body, if applicable.
 * @param params
 * @returns {ApiResponse<T>} An object containing the API response status, data, text, loading state, and control functions.
 */
function useApi<T>(
	address: string,
	method: HttpMethod = 'GET',
	responseType: 'json' | 'text' | 'blob' = 'json',
	queue: Map<string, string> | undefined,
	body: any = null,
	params: {BACK_API_SITE: string} = {BACK_API_SITE: BACK_API_SITE},
): ApiResponse<T> {
	const [status, setStatus] = useState<number | null>(null);
	const [text, setText] = useState<string | null>(null);
	const [data, setData] = useState<T | null>(null);
	const [isLoading, setIsLoading] = useState<boolean>(false);

	const abortControllerRef = useRef<AbortController | null>(null);

	const fullUrl = useMemo(() => {
        if (queue === undefined) {
            return `${params.BACK_API_SITE}${address}`;
        }
		const _queue = "?" + getApiQueueMap(queue);
		return `${params.BACK_API_SITE}${address}${_queue}`;
	}, [address, queue]);

	const execute = useCallback(async () => {
		if (abortControllerRef.current) {
			try { abortControllerRef.current.abort(); } catch (e) { /* ignore AbortError */ }
		}

		const abortController = new AbortController();
		abortControllerRef.current = abortController;

		setIsLoading(true);
		setStatus(null);
		setText(null);
		setData(null);

		try {
			const headers: HeadersInit = {};
			let requestBody: BodyInit | null = null;

			if (responseType === 'json') {
				headers['Accept'] = 'application/json';
			}

			if (body) {
				if (typeof body === 'object' && !(body instanceof FormData)) {
					headers['Content-Type'] = 'application/json';
					requestBody = JSON.stringify(body);
				} else {
					requestBody = body;
				}
			}

			const response = await fetch(fullUrl, {
				method,
				headers,
				body: requestBody,
				signal: abortController.signal,
				credentials: 'include',
			});

			if (abortController.signal.aborted) return;

			setStatus(response.status);

			let responseData: any = null;

			if (response.ok) {
				switch (responseType) {
					case 'json':
						try {
							responseData = await response.json();
							setText(JSON.stringify(responseData));
						} catch {
							responseData = null;
							setText(null);
						}
						break;
					case 'text':
						responseData = await response.text();
						setText(responseData);
						break;
					case 'blob':
						responseData = await response.blob();
						setText(null);
						break;
				}
			} else {
				const fallbackText = await response.text();
				setText(fallbackText);
			}

			setData(responseData);
		} catch (error: any) {
			if (error.name !== 'AbortError') {
				setStatus(500);
				setText(error.message || 'Unknown error');
			}
		} finally {
			// Always end loading state, even on abort to avoid dangling isLoading=true
			setIsLoading(false);
			// Clear the ref only if it still points to this controller to avoid races
			if (abortControllerRef.current === abortController) {
				abortControllerRef.current = null;
			}
		}
	}, [fullUrl, method, body, responseType]);

	const cancel = useCallback(() => {
		if (abortControllerRef.current) {
			try { abortControllerRef.current.abort(); } catch (e) { /* ignore AbortError */ }
			setIsLoading(false);
			abortControllerRef.current = null;
		}
	}, []);

	return {
		status,
		text,
		data,
		isLoading,
		cancel,
		execute,
	};
}

export default useApi;
