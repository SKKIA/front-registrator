import {BACK_API_SITE} from "@/config/links";
import {type NextRequest} from 'next/server';
import axios from 'axios';
import * as https from "node:https";
import path from "node:path";
import {readFileSync} from "node:fs";

const username = process.env.AUTH_LOGIN;
const password = process.env.AUTH_PASSWORD;


const certPath = path.join(process.cwd(), 'certs', 'full-chain.pem');

const httpsAgent = new https.Agent({
	ca: readFileSync(certPath),
	rejectUnauthorized: true,
});

const GetAuthCookie = async () => {

	const authResponse = await axios.post(
		BACK_API_SITE + 'login',
		{username, password},
		{
			headers: {
				'Content-Type': 'application/json',
			},
			httpsAgent: httpsAgent,
			withCredentials: true,
		}
	);

	const setCookieHeader = authResponse.headers['set-cookie'];
	if (!setCookieHeader) {
		throw new Error('Authentication failed: No cookies received');
	}
	return setCookieHeader.map((c: string) => c.split(';')[0]).join('; ');
}

export async function GET(request: NextRequest) {
	try {
		const searchParams = request.nextUrl.searchParams;
		const typeName = searchParams.get('typeName');

		const cookieString = await GetAuthCookie();

		const response = await axios.get(
			BACK_API_SITE + `config/admin/type/${typeName}`,
			{
				httpsAgent: httpsAgent,
				headers: {
					'Content-Type': 'application/json',
					'Accept': '*/*',
					'Cookie': cookieString,
				},
				withCredentials: true,
			}
		);

		return Response.json(response.data);
	} catch (reason) {
		const message = reason instanceof Error ? reason.message : 'Unexpected error';
		return new Response(message, {status: 500});
	}
}
