'use client'
import {useParams} from "next/navigation";
import React, {useEffect, useState} from "react";
import {GetConfigApi} from "@/api/admin/configs";
import ErrorMessage from "@/shared/message/error";
import DataRowRead from "@/shared/ui/dataRow/DataRowRead";

export default function AdminObjectInfoPage() {
	const urlParams = useParams()
	const configName = urlParams.configName as string;

	const [config, setConfig] = useState<string>();
	const [loadingErrorMessage, setLoadingErrorMessage] = useState<string>();


	useEffect(() => {
		GetConfigApi(configName).then(res => {
			if (res.status == "ok") {
				setConfig(JSON.stringify(res.data));
			} else {
				setLoadingErrorMessage(res.message)
			}
		})
	}, []);

	return <main className="flex flex-col container gap-1">
		{loadingErrorMessage && <ErrorMessage text={loadingErrorMessage}/>}
		{config && config.map(([key, value]) => {
			return <DataRowRead key={key} label={key} value={value}/>
		})}
	</main>
}