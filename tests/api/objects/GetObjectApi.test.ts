import {afterEach, beforeEach, describe, expect, it, Mock, vi} from 'vitest';
import moment from 'moment';
import {GetObjectApi} from "@/api/objects";
import {encodePathSegment} from "@/api/base";
import {SdStateFromDto} from "@/types/registrator/sdState";
import {getApi} from "@/api/base";

vi.mock('@/api/base', async () => {
    const actual = await vi.importActual<typeof import('@/api/base')>('@/api/base');
    return {
        ...actual,
        getApi: vi.fn(),
    };
});

vi.mock('@/types/registrator/sdState', () => {
    return {
        SdStateFromDto: vi.fn()
    };
});


describe("GetObjectApi", () => {
    const mockId = "0000001mC6rQ0#Ma@front-registrator";
    const mockObjectData = {
        name: "Подсобка 3",
        type: "fft",
        comment: "В подвале кирпичного завода",
        address: "улица Софьи Ковалевской, 12, Екатеринбург, Свердловская область, 620049",
        onlineState: {
            howLong: 3600,
            online: true
        },
        memoryState: 'MOUNT_ERROR',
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

    it("должен вызывать getApi с правильным URL", async () => {
        // Arrange
        (getApi as Mock).mockResolvedValue({status: "ok", data: {data: mockObjectData}});

        // Act
        await GetObjectApi(mockId);

        // Assert
        expect(getApi).toHaveBeenCalledWith(`object/${encodePathSegment(mockId)}`, undefined, undefined);
    });

    it("должен возвращать объект со статусом 'ok' когда запрос успешен", async () => {
        // Arrange
        (getApi as Mock).mockResolvedValue({status: "ok", data: {data: mockObjectData}});

        // Act
        const res = await GetObjectApi(mockId);

        // Assert
        expect(res.status).toEqual("ok");
    });

    it("должен возвращать объект со статусом 'unlogin' когда пользователь не авторизован", async () => {
        // Arrange
        (getApi as Mock).mockResolvedValue({status: "unlogin", data: null});

        // Act
        const res = await GetObjectApi(mockId);

        // Assert
        expect(res.status).toEqual("unlogin");
    });

    it("должен возвращать объект со статусом 'error' и сообщением об ошибке", async () => {
        // Arrange
        const errorMessage = "Произошла ошибка";
        (getApi as Mock).mockResolvedValue({status: "error", data: null, message: errorMessage});

        // Act
        const res = await GetObjectApi(mockId);

        // Assert
        expect(res.status).toEqual("error");
        expect(res.message).toEqual(errorMessage);
    });

    it("должен возвращать объект без данных когда data отсутствует", async () => {
        // Arrange
        (getApi as Mock).mockResolvedValue({status: "ok", data: null});

        // Act
        const res = await GetObjectApi(mockId);

        // Assert
        expect(res.object).toBeUndefined();
        expect(res.status).toEqual("ok");
    });

    it("должен корректно преобразовывать данные объекта когда запрос успешен", async () => {
        // Arrange
        (getApi as Mock).mockResolvedValue({status: "ok", data: {data: mockObjectData}});
        const mockMemoryState = "Ошибка монтирования";
        (SdStateFromDto as Mock).mockReturnValue(mockMemoryState);

        // Act
        const res = await GetObjectApi(mockId);

        // Assert
        expect(res.object).toEqual({
            id: mockId,
            name: mockObjectData.name,
            state: {
                isOnline: mockObjectData.onlineState.online,
                onlineUpdateTime: moment(mockObjectData.onlineState.howLong)
            },
            type: mockObjectData.type,
            comment: mockObjectData.comment,
            address: mockObjectData.address,
            memoryState: mockMemoryState,
            periodCollectDate: mockObjectData.periodCollectDate,
            ratio: mockObjectData.ratio,
            measurementUnit: mockObjectData.measurementUnit,
            graphUpdateFrequency: mockObjectData.graphUpdateFrequency
        });
    });

    it("должен вызывать SdStateFromDto с правильными данными", async () => {
        // Arrange
        (getApi as Mock).mockResolvedValue({status: "ok", data: {data: mockObjectData}});
        (SdStateFromDto as Mock).mockReturnValue("Ошибка монтирования");

        // Act
        await GetObjectApi(mockId);

        // Assert
        expect(SdStateFromDto).toHaveBeenCalledWith(mockObjectData.memoryState);
    });
});