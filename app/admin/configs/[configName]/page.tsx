'use client'
import {useParams} from "next/navigation";
import React, {useEffect, useState} from "react";
import {SetConfigApi, useConfigByNameByAdminApi} from "@/api/admin/configs";
import ErrorMessage from "@/shared/message/error";
import SuccessMessage from "@/shared/message/success";
import {TextAreaInput} from "@/shared/ui/input/TextArea";
import {CButton} from "@/shared/ui/button";
import SimpleLoader from "@/shared/ui/loader/Simple";

export default function AdminObjectInfoPage() {
	const urlParams = useParams()
	const configName = urlParams.configName as string;

	const [editedConfig, setEditedConfig] = useState("");
	const [isEditMode, setIsEditMode] = useState(false);
	const [loadingErrorMessage, setLoadingErrorMessage] = useState<string>();
	const [successMessage, setSuccessMessage] = useState<string>();

	const useConfig = useConfigByNameByAdminApi(configName);

	useEffect(() => {
		setEditedConfig(useConfig.data || "");
	}, [useConfig.data, isEditMode]);

	const saveConfig = async () => {
		const res = await SetConfigApi(configName, editedConfig);
		if (res.status === "ok") {
			setSuccessMessage(res.message);
		} else {
			setLoadingErrorMessage(res.message);
		}
		setIsEditMode(false);
	};

	if (useConfig.isLoading) {
		return <SimpleLoader height={50} width={50}/>
	}

	if (useConfig.status !== 200 || !useConfig.data) {
		return <ErrorMessage text={useConfig.text || `Неизвестная ошибка - код ${useConfig.status}`}/>
	}

	return (
		<main className="flex flex-col container gap-1">
			{loadingErrorMessage && <ErrorMessage text={loadingErrorMessage}/>}
			{successMessage && <SuccessMessage text={successMessage}/>}
			{isEditMode ? (
				<>
					<TextAreaInput
						style={{height: 200}}
						value={editedConfig}
						onChange={e => setEditedConfig(e.target.value)}
					/>
					<CButton variant={"primary"} onClick={saveConfig}>Сохранить</CButton>
					<CButton variant={"link"} onClick={() => setIsEditMode(false)}>Отменить</CButton>
				</>
			) : (
					<>
						<div className="whitespace-pre-wrap">{useConfig.data}</div>
						<CButton variant={"primary"} onClick={() => setIsEditMode(true)}>Изменить</CButton>
					</>
			)}
		</main>
	);
}
