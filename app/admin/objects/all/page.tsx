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
	const [objectInfoLib, setObjectInfoLib] = useState<Map<string, AdminObject>>(new Map());
	const [loadingErrorMessages, setLoadingErrorMessages] = useState<string[]>([]);

	const loadObject = (id: string) => {
		GetObjectAdminApi(id).then((res) => {
			if (res.status === "ok" && res.object) {
				const lib = objectInfoLib;
				lib.set(id, res.object)
				setObjectInfoLib(lib);
			} else {
				setLoadingErrorMessages([res.message!, ...loadingErrorMessages])
			}
		})
	}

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
				<ErrorMessage text={errorText} key={index} />
			)}
			<table>
				<thead>
				<tr>
					<th> Статус (online)</th>
					<th> ID</th>
					<th> MAC</th>
					<th> Тип оборудования</th>
				</tr>
				</thead>
				<tbody>
				{objectsIds.map((objectId, index) => {
					const object = objectInfoLib.get(objectId);
					return <tr key={index} className={"text-center"}>
						<td className={"h-5 w-5"}>
							<Status active={object?.isOnlineStatus ?? false}/>
						</td>
						<td> {objectId} </td>
						<td> {object?.mac || "Не задан"} </td>
						<td> {object?.type || "Не задан"} </td>
						<Link href={GET_ADMIN_OBJECT_INFO_PAGE(objectId)}><CButton size={"sm"}> Найти </CButton></Link>
					</tr>
				})}
				</tbody>
			</table>
		</main>
	)

}