'use client'
import {Typography} from "@/shared/ui/typography";
import React, {useEffect, useState} from "react";
import {GetAllConfigsApi} from "@/api/admin/configs";
import ErrorMessage from "@/shared/message/error";
import Link from "next/link";
import {CButton} from "@/shared/ui/button";
import {GET_ADMIN_CONFIG_INFO_PAGE} from "@/config/links";

export default function AdminConfigsPage() {

	const [configs, setConfigs] = useState<string[]>([]);
	const [loadingErrorMessage, setLoadingErrorMessage] = useState<string>();

	useEffect(() => {
		GetAllConfigsApi().then(res => {
			if (res.status == "ok") {
				setConfigs(res.data!)
			} else {
				setLoadingErrorMessage(res.message)
			}
		})
	}, []);

	return <main className="flex flex-col container">
		<Typography size={"h1"}> Панель администратора - Все типы </Typography>
		{loadingErrorMessage && <ErrorMessage text={loadingErrorMessage}/>}
		<div className={"flex flex-col gap-2 mt-10"}>
			{configs.map((config, index) =>
				<div className={"flex flex-row gap-2"} key={index}>
					<Typography size={"h3"} style={{width: 150}}> {config} </Typography>
					<Link href={GET_ADMIN_CONFIG_INFO_PAGE(config)}><CButton size={"sm"}> Подробнее </CButton></Link>
					<CButton size={"sm"} variant="danger"> Удалить </CButton>
				</div>)}
		</div>
	</main>
}