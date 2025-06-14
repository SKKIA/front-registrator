'use client'
import {useParams} from "next/navigation";
import React, {useEffect, useState} from "react";
import {GetConfigApi, SetConfigApi} from "@/api/admin/configs";
import ErrorMessage from "@/shared/message/error";
import SuccessMessage from "@/shared/message/success";
import {TextAreaInput} from "@/shared/ui/input/TextArea";
import {CButton} from "@/shared/ui/button";

export default function AdminObjectInfoPage() {
	const urlParams = useParams()
	const configName = urlParams.configName as string;

	const [config, setConfig] = useState<string>();
	const [editedConfig, setEditedConfig] = useState("");
	const [isEditMode, setIsEditMode] = useState(false);
	const [loadingErrorMessage, setLoadingErrorMessage] = useState<string>();
	const [successMessage, setSuccessMessage] = useState<string>();

	useEffect(() => {
		setEditedConfig(config || "");
	}, [config, isEditMode]);

	useEffect(() => {
		GetConfigApi(configName).then(res => {
			if (res.status === "ok") {
				setConfig(JSON.stringify(res.data, null, 2));
			} else {
				setLoadingErrorMessage(res.message)
			}
		})
	}, []);

	const saveConfig = async () => {
		const res = await SetConfigApi(configName, editedConfig);
		if (res.status === "ok") {
			setSuccessMessage(res.message);
		} else {
			setLoadingErrorMessage(res.message);
		}
		setIsEditMode(false);
	};

	return (
		<main className="flex flex-col container gap-1">
			{loadingErrorMessage && <ErrorMessage text={loadingErrorMessage} />}
			{successMessage && <SuccessMessage text={successMessage} />}
			{config && isEditMode ? (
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
				config && (
					<>
						<div className="whitespace-pre-wrap">{config}</div>
						<CButton variant={"primary"} onClick={() => setIsEditMode(true)}>Изменить</CButton>
					</>
				)
			)}
		</main>
	);
}
