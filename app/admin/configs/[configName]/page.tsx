'use client'
import {useParams} from "next/navigation";
import React, {useEffect, useState} from "react";
import {GetConfigApi} from "@/api/admin/configs";
import ErrorMessage from "@/shared/message/error";
import {TextAreaInput} from "@/shared/ui/input/TextArea";
import {CButton} from "@/shared/ui/button";

export default function AdminObjectInfoPage() {
	const urlParams = useParams()
	const configName = urlParams.configName as string;

	const [config, setConfig] = useState<string>();
	const [editedConfig, setEditedConfig] = useState("");
	const [isEditMode, setIsEditMode] = useState(false);
	const [loadingErrorMessage, setLoadingErrorMessage] = useState<string>();

	useEffect(() => {
		setEditedConfig(config || "");
	}, [config]);


	useEffect(() => {
		GetConfigApi(configName).then(res => {
			if (res.status == "ok") {
				setConfig(JSON.stringify(res.data));
			} else {
				setLoadingErrorMessage(res.message)
			}
		})
	}, []);

	if (isEditMode) {
		return <main className="flex flex-col container gap-1">
			{loadingErrorMessage && <ErrorMessage text={loadingErrorMessage}/>}
			{config && <>
          <TextAreaInput value={editedConfig} onChange={e => setEditedConfig(e.target.value)}/>
          <CButton variant={"primary"}>Сохранить</CButton>
          <CButton variant={"link"}>Отменить</CButton>
      </>
			}
		</main>
	} else {
		return <main className="flex flex-col container gap-1">
			{loadingErrorMessage && <ErrorMessage text={loadingErrorMessage}/>}
			{config && <>
          <div>{config}</div>
          <CButton variant={"primary"} onClick={() => setIsEditMode(true)}> Изменить </CButton>
      </>
			}
		</main>
	}
}