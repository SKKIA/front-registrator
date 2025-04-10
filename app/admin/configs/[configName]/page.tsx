'use client'
import {useParams} from "next/navigation";
import React, {useEffect, useState} from "react";
import {GetConfigApi} from "@/api/admin/configs";
import ErrorMessage from "@/shared/message/error";

export default function AdminObjectInfoPage() {
	const urlParams = useParams()
	const configName = urlParams.configName as string;

	const [config, setConfig] = useState<object>({});
	const [loadingErrorMessage, setLoadingErrorMessage] = useState<string>();


	useEffect(() => {
		GetConfigApi(configName).then(res=>{
			if (res.status == "ok") {
				setConfig(res.data!)
			} else {
				setLoadingErrorMessage(res.message)
			}
		})
	}, []);

	return <main className="flex flex-col container gap-10">
		{loadingErrorMessage && <ErrorMessage text={loadingErrorMessage}/>}
		{JSON.stringify(config)}
	</main>
}