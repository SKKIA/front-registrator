import {RegisterApi} from "@/shared/api/login";
import {userStore} from "@/stores";

export const registerUser = async (username: string, password: string, firstObjectId: string) => {
	const registerState = await RegisterApi(username, password, firstObjectId);
	if (registerState.status != "ok") {
		return "RegisterApi: " + registerState.message;
	}
	const loginState = await userStore.loadUser(username, password);
	if (loginState.status != "ok") {
		return "LoginApi: " + loginState.message;
	}
	return "ok"
}