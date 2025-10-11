import {BACK_API_SITE} from "@/config/links";

const createMockResponse = (status: number, data: unknown, jsonShouldThrow = false): Response => {
    return {
        status,
        ok: status >= 200 && status < 300,
        json: jsonShouldThrow
            ? async () => { throw new Error("JSON parse error"); }
            : async () => data,
        headers: new Headers(),
        redirected: false,
        statusText: status === 200 ? "OK" : status === 401 ? "Unauthorized" : "Error",
        type: "basic" as ResponseType,
        url: BACK_API_SITE,
        body: null,
        bodyUsed: false,
        clone: function() { return this; },
        arrayBuffer: async () => new ArrayBuffer(0),
        blob: async () => new Blob(),
        formData: async () => new FormData(),
        text: async () => JSON.stringify(data),
    } as Response;
};

export default createMockResponse;
