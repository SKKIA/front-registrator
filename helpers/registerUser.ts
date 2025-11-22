import {RegisterApi} from "@/api/login";
import {userStore} from "@/stores";

export const registerUser = async (username: string, password: string) => {
	const registerState = await RegisterApi(username, password);
	if (registerState.status != "ok") {
		return "RegisterApi: " + registerState.message;
	}
	const loginState = await userStore.loginUser(username, password);
	if (loginState.status != "ok") {
		return "LoginApi: " + loginState.message;
	}
	return "ok"
}