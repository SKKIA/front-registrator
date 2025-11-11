import {GetObjectApi} from "@/api/objects";
import {encodePathSegment} from "@/api/base";
import {describe, expect, it} from "vitest";
import createAuthedClient from "@/tests/_utils/createAuthedClient";
import {BACK_API_SITE} from "@/config/links";

describe("GetObjectApi server", async () => {
    it("Если пользователь не авторизован, то возвращается unlogin без данных", async () => {
        // Act
        const res = await GetObjectApi("test-id");

        // Assert
        expect(res.status).toEqual("unlogin");
        expect(res.object).toEqual(undefined);
    });

    it("Если пользователь авторизован и объект существует, то возвращает `ok` и объект с правильной структурой", async () => {
        // Arrange
        const client = await createAuthedClient();
        const existingObjectId = process.env.TEST_EXISTING_OBJECT_ID;
        if (!existingObjectId) {
            throw new Error("TEST_EXISTING_OBJECT_ID environment variable is not set");
        }

        // Act
        const encodedId = encodePathSegment(existingObjectId);
        const res = await client.get(BACK_API_SITE + `object/${encodedId}`);

        // Assert
        expect(res.status).toEqual(200);
        expect(res.data).toBeDefined();
        expect(res.data).toMatchObject({
            name: expect.any(String),
            type: expect.any(String),
            comment: expect.any(String),
            address: expect.any(String),
            onlineState: expect.objectContaining({
                online: expect.any(Boolean),
                howLong: expect.any(Number),
            }),
            memoryState: expect.any(String),
            periodCollectDate: expect.any(Number),
            ratio: expect.any(Number),
            measurementUnit: expect.any(String),
            graphUpdateFrequency: expect.any(Number),
        });
    });

    it("Если пользователь авторизован, но объект не существует/нет ддоступа, то возвращает `unlogin`", async () => {
        // Arrange
        const client = await createAuthedClient();
        const nonExistentId = "non-existent-id-12345";

        // Act & Assert
        await expect(client.get(BACK_API_SITE + `object/${encodePathSegment(nonExistentId)}`))
            .rejects
            .toThrow("Request failed with status code 404");
    });

});