import {describe, expect, it} from "vitest";
import {LoginApi} from "@/api/login";

describe("LoginApi server tests", () => {
    const login = process.env.AUTH_LOGIN as string;
    const password = process.env.AUTH_PASSWORD as string;

    it("Если отправить запрос на сервер с павельными данными - будет `ok`", async () => {
        const res = await LoginApi(login, password);
        expect(res.status).toEqual("ok");
    });

    it("Если отправить запрос на сервер с неправельными данными - будет `unlogin`", async () => {
        const res = await LoginApi(login, "!234!234");
        expect(res.status).toEqual("unlogin");
    });
});

