'use client'

import React, {useEffect, useState} from "react";
import ErrorMessage from "@/shared/message/error";
import {GetAllObjectsApi} from "@/api/admin/objects";
import {Typography} from "@/shared/ui/typography";
import {GET_ADMIN_OBJECT_INFO_PAGE} from "@/config/links";
import {CButton} from "@/shared/ui/button";
import Link from "next/link";

export default function AdminAllObjectsPage() {

	const [objects, setObjects] = useState<string[]>([]);
	const [loadingErrorMessage, setLoadingErrorMessage] = useState<string>();

	useEffect(() => {
		GetAllObjectsApi().then(res => {
			if (res.status == "ok") {
				setObjects(res.data!)
			} else {
				setLoadingErrorMessage(res.message)
			}
		})
	}, [])

	return (
		<main className="flex flex-col container">
			{loadingErrorMessage && <ErrorMessage text={loadingErrorMessage}/>}
			{objects.map((object, index) =>
				<div className={"flex flex-row gap-4"} key={index}>
					<Typography size={"h3"}> {object} </Typography>
					<Link href={GET_ADMIN_OBJECT_INFO_PAGE(object)}><CButton size={"sm"}> Найти </CButton></Link>
				</div>)}
		</main>
	)

}