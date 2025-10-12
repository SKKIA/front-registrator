import axios from 'axios';
import {wrapper} from 'axios-cookiejar-support';
import {CookieJar} from 'tough-cookie';
import {BACK_API_SITE} from "@/config/links";

export default async function createAuthedClient() {
    const jar = new CookieJar();
    const client = wrapper(axios.create({
        jar,
        withCredentials: true
    }));
    await client.post(BACK_API_SITE + 'login', {
        username: process.env.AUTH_LOGIN,
        password: process.env.AUTH_PASSWORD
    });

    return client;
}
