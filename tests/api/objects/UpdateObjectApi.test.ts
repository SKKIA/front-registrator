import {afterEach, beforeEach, describe, expect, it, Mock, vi} from 'vitest';
import {IObject} from '@/types/registrator/Object';
import moment from 'moment';
import {putApi} from "@/api/base";
import {UpdateObjectApi} from "@/api/objects";
import {encodePathSegment} from "@/api/base";

vi.mock('@/api/base', async () => {
    const actual = await vi.importActual<typeof import('@/api/base')>('@/api/base');
    return {
        ...actual,
        putApi: vi.fn(),
    };
});

describe("UpdateObjectApi", () => {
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
        memoryState: "normal",
        periodCollectDate: 60,
        ratio: 10,
        measurementUnit: "Вт",
        graphUpdateFrequency: 30
    };

    beforeEach(() => {
        vi.clearAllMocks();
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("Если вызвать метод обновления объекта - то он вызовет putApi с парвельными параметрами", async () => {
        // Arrange
        (putApi as Mock).mockResolvedValue({status: "ok"});

        // Act
        await UpdateObjectApi(mockObject);

        // Assert
        expect(putApi).toHaveBeenCalledWith(
            `object/${encodePathSegment(mockObject.id)}`,
            undefined,
            {
                name: mockObject.name,
                comment: mockObject.comment,
                address: mockObject.address,
                periodCollectDate: mockObject.periodCollectDate,
                ratio: mockObject.ratio,
                measurementUnit: mockObject.measurementUnit,
                graphUpdateFrequency: mockObject.graphUpdateFrequency,
            }
        );
    });

    it("Если статус запроса `ok`, должен вернуть `ok`", async () => {
        // Arrange
        (putApi as Mock).mockResolvedValue({status: "ok", message: "success"});

        // Act
        const res = await UpdateObjectApi(mockObject);

        // Assert
        expect(res.status).toEqual("ok");
    });

    it("Если статус запроса `unlogin`, должен вернуть `unlogin`", async () => {
        // Arrange
        (putApi as Mock).mockResolvedValue({status: "unlogin", message: "auth error"});

        // Act
        const res = await UpdateObjectApi(mockObject);

        // Assert
        expect(res.status).toEqual("unlogin");
    });

    it("Если статус запроса `error`, должен вернуть `error` и сообщение об ошибке", async () => {
        // Arrange
        const errorMessage = "Update failed";
        (putApi as Mock).mockResolvedValue({status: "error", message: errorMessage});

        // Act
        const res = await UpdateObjectApi(mockObject);

        // Assert
        expect(res.status).toEqual("error");
        expect(res.message).toEqual(errorMessage);
    });

    it("Не должен передавать поля state, type и memoryState в запросе", async () => {
        // Arrange
        (putApi as Mock).mockResolvedValue({status: "ok", message: "success"});

        // Act
        await UpdateObjectApi(mockObject);

        // Assert
        const requestBody = (putApi as Mock).mock.calls[0][2]; // Третий аргумент вызова
        expect(requestBody).not.toHaveProperty('state');
        expect(requestBody).not.toHaveProperty('type');
        expect(requestBody).not.toHaveProperty('memoryState');
        expect(requestBody).not.toHaveProperty('id');
    });

    it("Должен передавать только необходимые поля объекта", async () => {
        // Arrange
        (putApi as Mock).mockResolvedValue({status: "ok", message: "success"});

        // Act
        await UpdateObjectApi(mockObject);

        // Assert
        const requestBody = (putApi as Mock).mock.calls[0][2];
        expect(requestBody).toEqual({
            name: mockObject.name,
            comment: mockObject.comment,
            address: mockObject.address,
            periodCollectDate: mockObject.periodCollectDate,
            ratio: mockObject.ratio,
            measurementUnit: mockObject.measurementUnit,
            graphUpdateFrequency: mockObject.graphUpdateFrequency,
        });
    });
});