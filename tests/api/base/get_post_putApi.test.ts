import { describe, expect, test, vi, beforeEach } from 'vitest';
import { getApi, postApi, putApi, requestApi } from '@/api';

describe('API функции', () => {
    const createMockResponse = (status: number, data: any, ok: boolean = status >= 200 && status < 300) => ({
        ok,
        status,
        text: async () => typeof data === 'string' ? data : JSON.stringify(data),
        json: async () => data,
    });

    beforeEach(() => {
        vi.restoreAllMocks();
    });

    describe('Проверка HTTP методов', () => {
        test('Если вызывается getApi, то должен использовать метод GET', async () => {
            // Arrange
            const mockData = { items: [] };
            const mockResponse = createMockResponse(200, mockData);
            const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(mockResponse as Response);

            // Act
            await getApi('/items');

            // Assert
            expect(fetchSpy).toHaveBeenCalledWith(
                expect.any(String),
                expect.objectContaining({
                    method: 'GET'
                })
            );
        });

        test('Если вызывается postApi, то должен использовать метод POST', async () => {
            // Arrange
            const mockData = { created: true };
            const mockResponse = createMockResponse(201, mockData);
            const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(mockResponse as Response);

            // Act
            await postApi('/items', undefined, { name: 'test' });

            // Assert
            expect(fetchSpy).toHaveBeenCalledWith(
                expect.any(String),
                expect.objectContaining({
                    method: 'POST'
                })
            );
        });

        test('Если вызывается putApi, то должен использовать метод PUT', async () => {
            // Arrange
            const mockData = { updated: true };
            const mockResponse = createMockResponse(200, mockData);
            const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(mockResponse as Response);

            // Act
            await putApi('/items/1', undefined, { name: 'updated' });

            // Assert
            expect(fetchSpy).toHaveBeenCalledWith(
                expect.any(String),
                expect.objectContaining({
                    method: 'PUT'
                })
            );
        });

        test('Если вызывается requestApi с явным методом, то должен использовать указанный метод', async () => {
            // Arrange
            const mockData = { result: 'success' };
            const mockResponse = createMockResponse(200, mockData);
            const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(mockResponse as Response);

            // Act
            await requestApi('/test', 'POST');

            // Assert
            expect(fetchSpy).toHaveBeenCalledWith(
                expect.any(String),
                expect.objectContaining({
                    method: 'POST'
                })
            );
        });
    });

    describe('getApi', () => {
        test('Если запрос успешен с данными, то должен возвращать статус "ok" и данные', async () => {
            // Arrange
            const mockData = { id: 1, name: 'Test User' };
            const mockResponse = createMockResponse(200, mockData);
            vi.spyOn(globalThis, 'fetch').mockResolvedValue(mockResponse as Response);

            // Act
            const response = await getApi<{ id: number; name: string }>('/users');

            // Assert
            expect(response.status).toEqual('ok');
            expect(response.data).toEqual(mockData);
        });

        test('Если переданы query параметры, то должен добавлять их в URL', async () => {
            // Arrange
            const mockData = { users: [] };
            const mockResponse = createMockResponse(200, mockData);
            const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(mockResponse as Response);
            const queue = { page: '1', limit: '10' };

            // Act
            await getApi('/users', queue);

            // Assert
            expect(fetchSpy).toHaveBeenCalledWith(
                expect.stringContaining('?page=1&limit=10'),
                expect.any(Object)
            );
        });

        test('Если сервер возвращает 401, то должен возвращать статус "unlogin"', async () => {
            // Arrange
            const mockResponse = createMockResponse(401, 'Unauthorized', false);
            vi.spyOn(globalThis, 'fetch').mockResolvedValue(mockResponse as Response);

            // Act
            const response = await getApi('/protected');

            // Assert
            expect(response.status).toEqual('unlogin');
            expect(response.data).toBeUndefined();
        });
    });

    describe('postApi', () => {
        test('Если отправляется POST запрос, то должен передавать данные в теле запроса', async () => {
            // Arrange
            const mockData = { id: 123, created: true };
            const mockResponse = createMockResponse(201, mockData);
            const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(mockResponse as Response);
            const body = { name: 'New User', email: 'test@example.com' };

            // Act
            const response = await postApi<{ id: number; created: boolean }>('/users', undefined, body);

            // Assert
            expect(fetchSpy).toHaveBeenCalledWith(
                expect.any(String),
                expect.objectContaining({
                    body: JSON.stringify(body),
                })
            );
            expect(response.status).toEqual('ok');
            expect(response.data).toEqual(mockData);
        });

        test('Если переданы и query параметры и body, то должен комбинировать их в запросе', async () => {
            // Arrange
            const mockData = { success: true };
            const mockResponse = createMockResponse(200, mockData);
            const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(mockResponse as Response);
            const queue = { validate: 'true' };
            const body = { data: 'test' };

            // Act
            const response = await postApi('/endpoint', queue, body);

            // Assert
            expect(fetchSpy).toHaveBeenCalledWith(
                expect.stringContaining('?validate=true'),
                expect.objectContaining({
                    body: JSON.stringify(body),
                })
            );
            expect(response.data).toEqual(mockData);
        });
    });

    describe('putApi', () => {
        test('Если отправляется PUT запрос, то должен передавать body', async () => {
            // Arrange
            const mockData = { updated: true };
            const mockResponse = createMockResponse(200, mockData);
            const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(mockResponse as Response);
            const body = { name: 'Updated Name' };

            // Act
            const response = await putApi<{ updated: boolean }>('/users/1', undefined, body);

            // Assert
            expect(fetchSpy).toHaveBeenCalledWith(
                expect.any(String),
                expect.objectContaining({
                    body: JSON.stringify(body),
                })
            );
            expect(response.status).toEqual('ok');
            expect(response.data).toEqual(mockData);
        });

        test('Если сервер возвращает пустой ответ (204), то должен возвращать пустой объект', async () => {
            // Arrange
            const mockResponse = createMockResponse(204, '');
            vi.spyOn(globalThis, 'fetch').mockResolvedValue(mockResponse as Response);

            // Act
            const response = await putApi('/users/1');

            // Assert
            expect(response.status).toEqual('ok');
            expect(response.data).toEqual({});
        });
    });

    describe('requestApi', () => {
        test('Если формируется запрос, то должен включать credentials и правильные заголовки', async () => {
            // Arrange
            const mockData = { result: 'success' };
            const mockResponse = createMockResponse(200, mockData);
            const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(mockResponse as Response);

            // Act
            const response = await requestApi<{ result: string }>('/test', 'GET', { param: 'value' }, { data: 'test' });

            // Assert
            expect(fetchSpy).toHaveBeenCalledWith(
                expect.stringContaining('/test?param=value'),
                expect.objectContaining({
                    cache: 'no-store',
                    credentials: 'include',
                    headers: {
                        'Accept': 'application/json',
                        'Content-Type': 'application/json'
                    },
                })
            );
            expect(response.status).toEqual('ok');
        });

        test('Если происходит сетевая ошибка, то должен возвращать статус "error" с сообщением', async () => {
            // Arrange
            vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('Network error'));

            // Act
            const response = await requestApi('/test', 'GET');

            // Assert
            expect(response.status).toEqual('error');
            expect(response.message).toContain('self-error: Error: Network error');
        });

        test('Если сервер возвращает 500, то должен возвращать статус "error"', async () => {
            // Arrange
            const mockResponse = createMockResponse(500, 'Server Error', false);
            vi.spyOn(globalThis, 'fetch').mockResolvedValue(mockResponse as Response);

            // Act
            const response = await requestApi('/test', 'GET');

            // Assert
            expect(response.status).toEqual('error');
            expect(response.message).toEqual('Server Error');
        });

        test('Если ответ содержит текст, то должен парсить его как JSON', async () => {
            // Arrange
            const mockData = { message: 'МЯУ - успешный ответ' };
            const mockResponse = createMockResponse(200, mockData);
            vi.spyOn(globalThis, 'fetch').mockResolvedValue(mockResponse as Response);

            // Act
            const response = await requestApi<{ message: string }>('/test', 'GET');

            // Assert
            expect(response.status).toEqual('ok');
            expect(response.data).toEqual(mockData);
        });

        test('Если ответ пустой, то должен возвращать пустой объект', async () => {
            // Arrange
            const mockResponse = createMockResponse(200, '');
            vi.spyOn(globalThis, 'fetch').mockResolvedValue(mockResponse as Response);

            // Act
            const response = await requestApi('/test', 'GET');

            // Assert
            expect(response.status).toEqual('ok');
            expect(response.data).toEqual({});
        });
    });
});