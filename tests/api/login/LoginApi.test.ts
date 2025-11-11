import {afterEach, beforeEach, describe, expect, it, Mock, vi} from 'vitest';

vi.mock('@/api/base', async () => {
    const actual = await vi.importActual<typeof import('@/api/base')>('@/api/base');
    return {
        ...actual,
        postApi: vi.fn(),
        storeToken: vi.fn(),
        getStoredToken: vi.fn(),
        clearStoredToken: vi.fn(),
    };
});

import {getStoredToken, postApi, storeToken} from "@/api/base";
import {LoginApi} from "@/api/login";

describe('LoginApi', () => {
    const mockLogin = "mockLogin";
    const mockPassword = "mockPassword";


    beforeEach(() => {
        vi.clearAllMocks();
        (getStoredToken as unknown as Mock).mockReturnValue({token: "mockToken", key: "accessToken"});
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("Если вызвать метод авторизации, то заапрос на сервер будет с правельным адресом, а данные передаст в body", async () => {
        // Arrange
        (postApi as Mock).mockResolvedValue({status: "ok", data: null});

        // Act
        await LoginApi(mockLogin, mockPassword);

        // Assert
        const expectRequestBody = {username: mockLogin, password: mockPassword}
        expect(postApi).toHaveBeenCalledWith("login", undefined, expectRequestBody)
    });

    it("Если статус запроса `ok`, то вернётся `ok`", async () => {
        // Arrange
        (postApi as Mock).mockResolvedValue({status: "ok", data: null});

        // Act
        const res = await LoginApi(mockLogin, mockPassword);

        // Assert
        expect(res.status).toEqual("ok");
    });

    it("Если статус запроса `unlogin`, то вернётся `unlogin`", async () => {
        // Arrange
        (postApi as Mock).mockResolvedValue({status: "unlogin", data: null});

        // Act
        const res = await LoginApi(mockLogin, mockPassword);

        // Assert
        expect(res.status).toEqual("unlogin");
    });

    it("Если статус запроса `error`, то вернётся `error` и пробросит сообщение об ошибке", async () => {
        // Arrange
        (postApi as Mock).mockResolvedValue({status: "error", data: null, message: "testMessage"});

        // Act
        const res = await LoginApi(mockLogin, mockPassword);

        // Assert
        expect(res.status).toEqual("error");
        expect(res.message).toEqual("testMessage")
    });

    it("Если ответ содержит токен, то он сохраняется в localStorage", async () => {
        // Arrange
        const token = "mockTokenValue";
        (postApi as Mock).mockResolvedValue({status: "ok", data: {status: "ok", token}});

        // Act
        await LoginApi(mockLogin, mockPassword);

        // Assert
        expect(storeToken).toHaveBeenCalledWith(token);
    });
});