import {BACK_API_SITE} from "@/config/links";
import {type NextRequest} from 'next/server';
import axios from 'axios';
import {withCache} from "@/helpers/withCache";
import {GetAuthCookieCacheTTl, GetConfigFromBackendCacheTTl} from "@/config/times";

const username = process.env.AUTH_LOGIN;
const password = process.env.AUTH_PASSWORD;


const httpsAgent = process.env.NODE_ENV === 'development'
	? new (require('node:https').Agent)({rejectUnauthorized: false})
	: undefined;

const GetAuthCookie = async () => {

	console.log("GetAuthCookie");
	const authResponse = await axios.post(
		BACK_API_SITE + 'login',
		{username, password},
		{
			headers: {
				'Content-Type': 'application/json',
			},
			httpsAgent,
			withCredentials: true,
		}
	);

	const setCookieHeader = authResponse.headers['set-cookie'];
	if (!setCookieHeader) {
		throw new Error('Authentication failed: No cookies received');
	}
	return setCookieHeader.map((c: string) => c.split(';')[0]).join('; ');
}

const GetAuthCookieCache = withCache<string>(GetAuthCookie, GetAuthCookieCacheTTl);

const GetConfigFromBackend = async (typeName: string) => {

	console.log("GetConfigFromBackend");
	const cookieString = await GetAuthCookieCache();
	const response = await axios.get(
		BACK_API_SITE + `config/admin/type/${typeName}`,
		{
			httpsAgent,
			headers: {
				'Content-Type': 'application/json',
				'Accept': '*/*',
				'Cookie': cookieString,
			},
			withCredentials: true,
		}
	);

	return response.data;
}

const GetConfigFromBackendCache = withCache<object>(GetConfigFromBackend, GetConfigFromBackendCacheTTl);

export async function GET(request: NextRequest) {
	try {
		const searchParams = request.nextUrl.searchParams;
		const typeName = searchParams.get('typeName');

		if (!typeName) {
			return new Response('Missing required parameter: typeName', {status: 400});
		}

		const config = await GetConfigFromBackendCache(typeName);

		return Response.json(config, {
			headers: {
				'Access-Control-Allow-Origin': '*',
				'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
				'Access-Control-Allow-Headers': 'Content-Type, Authorization',
			},
		});

	} catch (reason) {
		const message = reason instanceof Error ? reason.message : 'Unexpected error';
		return new Response(message, {status: 500});
	}
}
