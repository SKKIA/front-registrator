'use client'

import React, {useEffect, useState} from "react";
import ErrorMessage from "@/shared/message/error";
import {AdminObject, GetAllObjectsApi, GetObjectAdminApi} from "@/api/admin/objects";
import {GET_ADMIN_OBJECT_INFO_PAGE} from "@/config/links";
import {CButton} from "@/shared/ui/button";
import Link from "next/link";
import {Status} from "@/shared/ui/signals/Status";

export default function AdminAllObjectsPage() {

	const [objectsIds, setObjectsIds] = useState<string[]>([]);
	const [selectedObjects, setSelectedObjects] = useState<Set<string>>(new Set());
	const [objectInfoLib, setObjectInfoLib] = useState<Map<string, AdminObject>>(new Map());
	const [loadingErrorMessages, setLoadingErrorMessages] = useState<string[]>([]);

	const loadObject = (id: string) => {
		GetObjectAdminApi(id).then((res) => {
			if (res.status === "ok" && res.object) {
				setObjectInfoLib(prevLib => {
					const newLib = new Map(prevLib); // Создаем новый экземпляр Map для обновления отображения
					newLib.set(id, res.object!);
					return newLib;
				});
			} else {
				setLoadingErrorMessages(prev => [res.message!, ...prev]);
			}
		})
	};

	const handleSelect = (objectId: string, isChecked: boolean) => {
		setSelectedObjects(prev => {
			const newSelection = new Set(prev);
			isChecked ? newSelection.add(objectId) : newSelection.delete(objectId);
			return newSelection;
		});
	};

	const selectAll = () => {
		setSelectedObjects(new Set(objectsIds));
	};
	const deselectAll = () => {
		setSelectedObjects(new Set());
	};


	useEffect(() => {
		GetAllObjectsApi().then(res => {
			if (res.status == "ok" && res.data) {
				setObjectsIds(res.data!);
				res.data.forEach(id => {
					loadObject(id);
				})
			} else {
				setLoadingErrorMessages([res.message!, ...loadingErrorMessages])
			}
		})
	}, [])

	return (
		<main className="flex flex-col container">
			{loadingErrorMessages.map((errorText, index) =>
				<ErrorMessage text={errorText} key={index}/>
			)}
			<table>
				<thead>
				<tr>
					<th><input type="checkbox" onChange={e => {
						if (e.target.checked) {
							selectAll();
						} else {
							deselectAll();
						}
					}}/></th>
					<th> Статус (online)</th>
					<th> Клиент</th>
					<th> ID</th>
					<th> MAC</th>
					<th> Тип оборудования</th>
				</tr>
				</thead>
				<tbody>
				{objectsIds.map((objectId) => {
					const object = objectInfoLib.get(objectId);
					return <tr key={objectId} className={"text-center"}>
						<td>
							<input
								type="checkbox"
								checked={selectedObjects.has(objectId)}
								onChange={(e) => handleSelect(objectId, e.target.checked)}
							/>
						</td>
						<td className={"h-5 w-5"}>
							<Status active={object?.isOnlineStatus ?? false}/>
						</td>
						<td>{object?.user || "Не задан"}</td>
						<td> {objectId} </td>
						<td> {object?.mac || "Не задан"} </td>
						<td> {object?.type || "Не задан"} </td>
						<Link href={GET_ADMIN_OBJECT_INFO_PAGE(objectId)}><CButton size={"sm"}> Найти </CButton></Link>
					</tr>;
				})}
				</tbody>
			</table>
		</main>
	)
}

