'use client'

import React, {useEffect, useMemo, useState} from "react";
import ErrorMessage from "@/shared/message/error";
import {AdminObject, GetAllObjectsApi, GetObjectAdminApi} from "@/api/admin/objects";
import {GET_ADMIN_OBJECT_INFO_PAGE} from "@/config/links";
import {CButton} from "@/shared/ui/button";
import Link from "next/link";
import {Status} from "@/shared/ui/signals/Status";
import Image from "next/image";

const SortButton = ({onChange, value}: {//todo on hover and other file
	onChange: (value: "ascending" | "descending" | undefined) => void,
	value: "ascending" | "descending" | undefined
}) => {
	if (value == "ascending") {
		return <Image alt={"Сортировать"} src={"/icons/sort/up.svg"} height={24} width={24}
									onClick={() => onChange("descending")}/>
	}
	if (value == "descending") {
		return <Image alt={"Сортировать"} src={"/icons/sort/down.svg"} height={24} width={24}
									onClick={() => onChange(undefined)}/>
	}
	return <Image alt={"Сортировать"} src={"/icons/sort/upAndDown.svg"} height={24} width={24}
								onClick={() => onChange("ascending")}/>
}

export default function AdminAllObjectsPage() {

	const [objectsIds, setObjectsIds] = useState<string[]>([]);
	const [selectedObjects, setSelectedObjects] = useState<Set<string>>(new Set());
	const [objectInfoLib, setObjectInfoLib] = useState<Map<string, AdminObject>>(new Map());
	const [loadingErrorMessages, setLoadingErrorMessages] = useState<string[]>([]);
	const [sortConfig, setSortConfig] = useState<{
		key: keyof AdminObject;
		direction: 'ascending' | 'descending' | undefined; // if undefined - no sort set, and sort by id
	}>({key: 'id', direction: 'ascending'});

	const sortedObjectsIds = useMemo(() => {
		const sortableItems = [...objectsIds];
		if (sortConfig.direction === undefined) {
			return sortableItems.sort();
		}
		sortableItems.sort((a, b) => {
			const objectA = objectInfoLib.get(a);
			const objectB = objectInfoLib.get(b);

			// Для случаев когда данные могут быть undefined
			const aValue = objectA?.[sortConfig.key] ?? '';
			const bValue = objectB?.[sortConfig.key] ?? '';

			if (aValue < bValue) {
				return sortConfig.direction === 'ascending' ? -1 : 1;
			}
			if (aValue > bValue) {
				return sortConfig.direction === 'ascending' ? 1 : -1;
			}
			return 0;
		});
		return sortableItems;
	}, [objectsIds, objectInfoLib, sortConfig.key, sortConfig.direction]);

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
				<tr className={""}>
					<th><input type="checkbox" onChange={e => {
						if (e.target.checked) {
							selectAll();
						} else {
							deselectAll();
						}
					}}/></th>
					<th> Статус (online)
					</th>
					<th>
						<div className="flex justify-between items-center">
							<span className="flex-1 text-center">Клиент</span>
							<SortButton
								value={sortConfig.key === 'user' ? sortConfig.direction : undefined}
								onChange={value => setSortConfig({key: "user", direction: value})}
							/>
						</div>
					</th>
					<th>
						<div className="flex justify-between items-center">
							<span className="flex-1 text-center">ID</span>
							<SortButton
								value={sortConfig.key == 'id' ? sortConfig.direction : undefined}
								onChange={value => setSortConfig({key: "id", direction: value})}
							/>
						</div>
					</th>
					<th> MAC</th>
					<th> Тип оборудования</th>
				</tr>
				</thead>
				<tbody>
				{sortedObjectsIds.map((objectId) => {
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

