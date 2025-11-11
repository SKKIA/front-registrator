import {describe, expect, it} from "vitest";
import {UpdateObjectApi} from "@/api/objects";
import {encodePathSegment} from "@/api/base";
import {IObject} from "@/types/registrator/Object";
import moment from "moment/moment";
import createAuthedClient from "@/tests/_utils/createAuthedClient";
import {BACK_API_SITE} from "@/config/links";

const mockObject: IObject = {
    id: "123",
    name: "Test Object",
    type: "sensor",
    state: {
        isOnline: true,
        onlineUpdateTime: moment()
    },
    comment: "Test comment",
    address: "Test address",
    memoryState: "OK",
    periodCollectDate: 60,
    ratio: 10,
    measurementUnit: "Вт",
    graphUpdateFrequency: 30
};

describe("UpdateObjectApi server", async () => {
    it("Если пользователь не авторизован, то возвращается unlogin", async () => {
        // Act
        const res = await UpdateObjectApi(mockObject);

        // Assert
        expect(res.status).toEqual("unlogin");
    });

    it("Если пользователь авторизован и объект существует, то возвращает `ok` и обновляет объект", async () => {
        // Arrange
        const client = await createAuthedClient();
        const existingObjectId = process.env.TEST_EXISTING_OBJECT_ID;
        if (!existingObjectId) {
            throw new Error("TEST_EXISTING_OBJECT_ID environment variable is not set");
        }
        const encodedId = encodePathSegment(existingObjectId);

        const objectBefore = await client.get(BACK_API_SITE + `object/${encodedId}`);
        expect(objectBefore.status).toEqual(200);

        // Act
        const updateRes = await client.put(BACK_API_SITE + `object/${encodedId}`, {
            name: mockObject.name,
            comment: mockObject.comment,
            address: mockObject.address,

            periodCollectDate: mockObject.periodCollectDate,
            ratio: mockObject.ratio,
            measurementUnit: mockObject.measurementUnit,
            graphUpdateFrequency: mockObject.graphUpdateFrequency,
        });

        expect(updateRes.status).toEqual(200);

        //Assert
        const objectAfter = await client.get(BACK_API_SITE + `object/${encodedId}`);
        expect(objectBefore.status).toEqual(200);
        const { id, state, ...expectedMock } = mockObject;
        expect(objectAfter.data).toMatchObject({
            ...expectedMock,
            memoryState: objectBefore.data.memoryState,
            type: objectBefore.data.type,
        })

        // Restore Object
        const restoreRes = await client.put(BACK_API_SITE + `object/${encodedId}`, {
            name: objectBefore.data.name,
            comment: objectBefore.data.comment,
            address: objectBefore.data.address,

            periodCollectDate: objectBefore.data.periodCollectDate,
            ratio: objectBefore.data.ratio,
            measurementUnit: objectBefore.data.measurementUnit,
            graphUpdateFrequency: objectBefore.data.graphUpdateFrequency,
        });
        expect(restoreRes.status).toEqual(200);

    });

});