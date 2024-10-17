'use client'

import {objectsStore} from "@/stores";
import {redirect} from "next/navigation";
import {AUTHORIZATION_SITE, STATISTICS_SITE} from "@/config/links";
import {useEffect, useState} from "react";
import {Typography} from "@/shared/ui/typography";

export default function Page() {

	const [toLogin, setToLogin] = useState(false);
	const [redirectId, setRedirectId] = useState<string>();

	const loadObjects = async () => {
		const res = await objectsStore.loadObjects();
		if (res == "Not authenticated" || res == "unlogin") {
			setToLogin(true);
			return
		}
		setRedirectId(objectsStore.objects[0].id)
	}
	useEffect(() => {
		loadObjects()
	}, [])

	if (toLogin) {
		return redirect(AUTHORIZATION_SITE)
	}
	if (redirectId) {
		return redirect(STATISTICS_SITE + `/${redirectId}`)
	}
	return <Typography size="h1">Загрузка</Typography>
}