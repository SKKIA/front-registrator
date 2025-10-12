import {GetAllObjectsApi} from "@/api/objects";
import {describe, expect, it} from "vitest";
import createAuthedClient from "@/tests/_utils/createAuthedClient";
import {BACK_API_SITE} from "@/config/links";

describe("GetAllObjectsApi server", async () => {

    it("Если пользователь не авторизован, то возвразается unlogin без данных", async () => {
        const res = await GetAllObjectsApi();

        expect(res.status).toEqual("unlogin");
        expect(res.objects).toEqual(undefined);
    });

    it("Если пользователь авторизован, то возвращает `ok` и массив строчек", async () => {
        // Arrange
        const client = await createAuthedClient();

        // Act
        const res = await client.get(BACK_API_SITE + "objects");

        // Assert
        expect(res.status).toEqual(200);
        expect(Array.isArray(res.data)).toBe(true);
        res.data.forEach((id: unknown) => {
            expect(id).toBeTypeOf("string");
        });
    })
})