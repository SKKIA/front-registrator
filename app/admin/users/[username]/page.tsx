'use client'
import {useParams} from "next/navigation";
import {Typography} from "@/shared/ui/typography";
import {CButton} from "@/shared/ui/button";
import React, {useEffect, useState} from "react";
import {GetAllUserInfoApi, GetUserObjectsApi} from "@/api/admin/users";
import {DataRowRead} from "@/entities/ObjectInfoCards/DeviceParameters";
import Link from "next/link";

export default function AdminUserInfoPage() {
	const urlParams = useParams()
	const username = urlParams.username as string;

	const [userInfo, setUserInfo] = useState<{ id: string, login: string, email: string }>({
		id: "Грузим",
		login: "Грузим",
		email: "Грузим"
	});
	const [userObjects, setUserObjects] = useState<string[]>([]);

	useEffect(() => {
		GetAllUserInfoApi().then(res => {
			if (res.status === "ok") {
				setUserInfo(res.data!.find(t => t.login === username) || {id: "Грузим", login: "Грузим", email: "Грузим"})
			}
		})

		GetUserObjectsApi(username).then(res => {
			if (res.status === "ok") {
				setUserObjects(res.data!)
			}
		})

	}, []);

	const banUser = () => {
		if (confirm("Подтвердите удаление")) {
			{
				// TODO: Implement ban user logic
			}
		}
	}

	return <main className="flex flex-col container gap-10">
		<Typography size="h1"> Управление пользователем - {username}</Typography>
		<div className={"flex flex-col gap-1"}>
			<DataRowRead label={"id"} value={userInfo.id}/>
			<DataRowRead label={"login"} value={userInfo.login}/>
			<DataRowRead label={"email"} value={userInfo.email}/>
		</div>
		<div className={"flex flex-col gap-1"}>
			<CButton size="sm" variant="danger" className={"w-[200px]"} onClick={banUser}>
				BAN
			</CButton>
			<CButton size="sm" variant="primary" className={"w-[300px]"} onClick={() => alert("Не реализовано")}>
				Зайти в систему под этим именем
			</CButton>
		</div>
		<Typography size="h2"> Объекты пользователя</Typography>
		{userObjects.map((object, index) =>
			<div className={"flex flex-row gap-4"} key={index}>
				<Typography size={"h3"}> {object} </Typography>
				<Link href={""}><CButton size={"sm"}> Найти </CButton></Link> {/*TODo fix Link*/}
			</div>)}

	</main>
}