import {afterEach, beforeEach, describe, expect, it, Mock, vi} from 'vitest';

vi.mock('@/api/base', async () => {
    const actual = await vi.importActual<typeof import('@/api/base')>('@/api/base');
    return {
        ...actual,
        getApi: vi.fn(),
    };
});

import {getApi} from "@/api/base";
import {GetAllObjectsApi} from "@/api/objects";

describe("GetAllObjectsApi", ()=>{
    beforeEach(() => {
        vi.clearAllMocks();
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("Если мы вызываем метод получения всех объектов, то запрос будет с адресом `objects`, без queue и body", async ()=>{
        // Arrange
        (getApi as Mock).mockResolvedValue({status: "ok", data: {data: []}});

        // Act
        await GetAllObjectsApi();

        // Assert
        expect(getApi).toHaveBeenCalledWith("objects");
    });

    it("Если статус запроса `ok`, то вернётся `ok`", async ()=>{
        // Arrange
        (getApi as Mock).mockResolvedValue({status: "ok", data: {data: []}});

        // Act
        const res = await GetAllObjectsApi();

        // Assert
        expect(res.status).toEqual("ok");
    });

    it("Если статус запроса `ok`, то вернуться id объектов", async ()=>{
        // Arrange
        const objects = [123, 1234, 12345, 12];
        (getApi as Mock).mockResolvedValue({status: "ok", data: {data: objects}});

        // Act
        const res = await GetAllObjectsApi();

        // Assert
        expect(res.objects).toEqual(objects);
    })

    it("Если статус запроса `unlogin`, то вернётся `unlogin`", async ()=>{
        // Arrange
        (getApi as Mock).mockResolvedValue({status: "unlogin", data: null});

        // Act
        const res = await GetAllObjectsApi();

        // Assert
        expect(res.status).toEqual("unlogin");
    });

    it("Если статус запроса `error`, то вернётся `error` и пробросит сообщение об ошибке", async ()=>{
        // Arrange
        (getApi as Mock).mockResolvedValue({status: "error", data: null, message: "testMessage"});

        // Act
        const res = await GetAllObjectsApi();

        // Assert
        expect(res.status).toEqual("error");
        expect(res.message).toEqual("testMessage")
    });
})