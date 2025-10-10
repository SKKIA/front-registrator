import { describe, expect, test, vi, beforeEach } from 'vitest';
import {getApiData} from "@/api";

describe('getApiData', () => {
    const mockFetch = vi.fn();
    global.fetch = mockFetch;

    beforeEach(() => {
        mockFetch.mockClear();
    });

    describe('Если запрос успешен (200-299)', () => {
        test('то должен возвращать данные с статусом "ok", когда тело ответа не пустое', async () => {
            // Arrange
            const mockData = { id: 1, name: 'Test' };
            mockFetch.mockResolvedValueOnce({
                ok: true,
                text: async () => JSON.stringify(mockData),
            });

            // Act
            const result = await getApiData({
                back_api_site: 'https://api.example.com',
                RequestInit: { method: 'GET' },
            });

            // Assert
            expect(result).toEqual({
                data: mockData,
                status: 'ok',
            });
            expect(mockFetch).toHaveBeenCalledWith(
                'https://api.example.com',
                { method: 'GET' }
            );
        });

        test('то должен возвращать пустой объект с статусом "ok", когда тело ответа пустое', async () => {
            // Arrange
            mockFetch.mockResolvedValueOnce({
                ok: true,
                text: async () => '',
            });

            // Act
            const result = await getApiData<{ id: number }>({
                back_api_site: 'https://api.example.com',
                RequestInit: {},
            });

            // Assert
            expect(result).toEqual({
                data: {},
                status: 'ok',
            });
        });
    });

    describe('Если запрос неуспешен (status !== 200-299)', () => {
        test('то должен возвращать статус "unlogin" для кода 401', async () => {
            // Arrange
            mockFetch.mockResolvedValueOnce({
                ok: false,
                status: 401,
                text: async () => 'Unauthorized',
            });

            // Act
            const result = await getApiData({
                back_api_site: 'https://api.example.com',
                RequestInit: {},
            });

            // Assert
            expect(result).toEqual({
                data: undefined,
                status: 'unlogin',
                message: 'Unauthorized',
            });
        });

        test('то должен возвращать статус "error" для других кодов ошибок', async () => {
            // Arrange
            mockFetch.mockResolvedValueOnce({
                ok: false,
                status: 500,
                text: async () => 'Server Error',
            });

            // Act
            const result = await getApiData({
                back_api_site: 'https://api.example.com',
                RequestInit: {},
            });

            // Assert
            expect(result).toEqual({
                data: undefined,
                status: 'error',
                message: 'Server Error',
            });
        });
    });

    describe('Если происходит исключение', () => {
        test('то должен возвращать статус "error" с сообщением об ошибке', async () => {
            // Arrange
            mockFetch.mockRejectedValueOnce(new Error('Network error'));

            // Act
            const result = await getApiData({
                back_api_site: 'https://api.example.com',
                RequestInit: {},
            });

            // Assert
            expect(result).toEqual({
                data: undefined,
                status: 'error',
                message: 'self-error: Error: Network error',
            });
        });
    });
});