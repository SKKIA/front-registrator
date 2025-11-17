import {RegisterApi} from "@/api/login";
import {userStore} from "@/stores";

export const registerUser = async (username: string, email: string, password: string) => {
	const registerState = await RegisterApi(username, email, password);
	if (registerState.status != "ok") {
		return "RegisterApi: " + registerState.message;
	}
	const loginState = await userStore.loadUser(username, password);
	if (loginState.status != "ok") {
		return "LoginApi: " + loginState.message;
	}
	return "ok"
}