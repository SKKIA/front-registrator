'use client'
import {userStore} from "@/stores";
import {redirect} from "next/navigation";
import {AUTHORIZATION_SITE} from "@/config/links";
import {useEffect} from "react";

export const CheckAdminPermission = () => {

	useEffect(() => {
		if (!userStore.isAuthenticated) {
			redirect(AUTHORIZATION_SITE);
		}
	}, []);

	return null;
};