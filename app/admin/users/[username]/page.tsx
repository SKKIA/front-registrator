'use client'
import {useParams, useRouter} from "next/navigation";
import {Typography} from "@/shared/ui/typography";
import {CButton} from "@/shared/ui/button";
import React, {useEffect, useState} from "react";
import {BanUserApi, GetAllUserInfoApi, GetUserBanStatusApi, GetUserObjectsApi, UnBanUserApi} from "@/api/admin/users";
import Link from "next/link";
import DataRowRead from "@/shared/ui/dataRow/DataRowRead";
import {GET_ADMIN_OBJECT_INFO_PAGE} from "@/config/links";

const UserObjects = ({userObjects}: { userObjects: string[] }) =>
	<div className={"flex flex-col gap-1"}>
		{userObjects.map((object, index) =>
			<div className={"flex flex-row gap-4"} key={index}>
				<Typography size={"h3"}> {object} </Typography>
				<Link href={GET_ADMIN_OBJECT_INFO_PAGE(object)}><CButton size={"sm"}> Найти </CButton></Link>
			</div>)}
	</div>

export default function AdminUserInfoPage() {
	const router = useRouter();
	const urlParams = useParams()
	const username = urlParams.username as string;

	const [userInfo, setUserInfo] = useState<{ id: string, login: string, email: string }>({
		id: "Грузим",
		login: "Грузим",
		email: "Грузим"
	});
	const [userObjects, setUserObjects] = useState<string[]>([]);
	const [isBanned, setIsBanned] = useState<boolean>();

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

		GetUserBanStatusApi(username).then(res => {
			setIsBanned(res.banned)
		})

	}, []);

	const banUser = async () => {
		const reason = prompt('Напишите причину', "Not implement");
		if (reason !== null) {
			const res = await BanUserApi(username, reason);
			if (res.status === "ok") {
				alert("BAN - успешно");
			} else {
				alert("Что то пошло не так: " + res.message);
			}
		}
		router.refresh();
	}

	const unbanUser = async () => {
		if (confirm("Подтвердите UnBAN")) {
			const res = await UnBanUserApi(username);
			if (res.status === "ok") {
				alert("UnBAN - успешно");
			} else {
				alert("Что то пошло не так: " + res.message);
			}
		}
		router.refresh();
	}

	return <main className="flex flex-col container gap-10">
		<Typography size="h1"> Управление пользователем - {username}</Typography>
		<div className={"flex flex-col gap-1"}>
			<DataRowRead label={"id"} value={userInfo.id}/>
			<DataRowRead label={"login"} value={userInfo.login}/>
			<DataRowRead label={"email"} value={userInfo.email}/>
			<DataRowRead label={"Ban"} value={isBanned ? "Забанен" : "Не Забанен"}/>
		</div>
		<div className={"flex flex-col gap-1"}>
			{isBanned ?
				<CButton size="sm" variant="danger" className={"w-[200px]"} onClick={unbanUser}>
					UnBAN
				</CButton>
				:
				<CButton size="sm" variant="danger" className={"w-[200px]"} onClick={banUser}>
					BAN
				</CButton>
			}
			<CButton size="sm" variant="primary" className={"w-[300px]"} onClick={() => alert("Не реализовано")}>
				Зайти в систему под этим именем
			</CButton>
		</div>
		<Typography size="h2"> Объекты пользователя</Typography>
		<UserObjects userObjects={userObjects}/>
	</main>
}