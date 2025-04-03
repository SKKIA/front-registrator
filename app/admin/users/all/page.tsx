'use client'

import React, {useEffect, useState} from "react";
import {GetAllUserApi} from "@/api/admin/users";
import ErrorMessage from "@/shared/message/error";
import {Typography} from "@/shared/ui/typography";
import {CButton} from "@/shared/ui/button";

export default function AdminAllUsersPage() {

	const [users, setUsers] = useState<{ name: string }[]>([]);
	const [loadingErrorMessage, setLoadingErrorMessage] = useState<string>();

	useEffect(() => {
		GetAllUserApi().then(res => {
			if (res.status == "ok") {
				setUsers(res.data!)
			} else {
				setLoadingErrorMessage(res.message)
			}
		})
	}, [])

	return <main className="flex flex-col container">
		{loadingErrorMessage && <ErrorMessage text={loadingErrorMessage}/>}
		{users.map((user, index) =>
			<div className={"flex flex-row gap-4"} key={index}>
				<Typography size={"h3"}> {user.name} </Typography>
				<CButton size={"sm"} onClick={() => {
				}}> Найти </CButton>
			</div>)}
	</main>
}