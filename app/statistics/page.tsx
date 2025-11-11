'use client'

import {redirect} from "next/navigation";
import {AUTHORIZATION_SITE, STATISTICS_SITE} from "@/config/links";
import {useEffect, useState} from "react";
import {Typography} from "@/shared/ui/typography";
import useObjects from "@/helpers/hooks/useObject";

export default function Page() {

	const [isLoadingObjects, toLogin, objectIds] = useObjects();
	const [redirectId, setRedirectId] = useState<string>();

	useEffect(() => {
		setRedirectId(objectIds[0])
	}, [isLoadingObjects, objectIds])

	if (toLogin) return redirect(AUTHORIZATION_SITE)
	if (redirectId) return redirect(STATISTICS_SITE + `/${encodeURIComponent(redirectId)}`)
	return <Typography size="h1">Загрузка</Typography>
}