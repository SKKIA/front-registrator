'use client'
import {userStore} from "@/stores";
import {redirect} from "next/navigation";
import {AUTHORIZATION_SITE} from "@/config/links";

export const CheckAdminPermission = () => {

	if (!userStore.isAuthenticated){
		return redirect(AUTHORIZATION_SITE);
	}

	console.log(userStore);

};