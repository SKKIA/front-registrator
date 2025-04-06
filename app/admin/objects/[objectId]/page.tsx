'use client'
import {useParams} from "next/navigation";
import {Typography} from "@/shared/ui/typography";
import {CButton} from "@/shared/ui/button";
import React, {useState} from "react";
import {TextInput} from "@/shared/ui/input";
import {IButtonProps} from "@/shared/ui/button/Button";

const buttonProps = {
	variant: "primary", size: "sm", style: {width: 250}
} as IButtonProps;

// TODO: implement logic

export default function AdminObjectInfoPage() {
	const urlParams = useParams()
	const objectId = urlParams.objectId as string;

	const [newId, setNewId] = useState("")
	const [newUser, setNewUser] = useState("")

	return <main className="flex flex-col container gap-10">
		<Typography size="h1"> Управление объектом {objectId}</Typography>
		<div className={"flex flex-col gap-1 w-full"}>
			<CButton size={"sm"} variant={"danger"} className={"w-[200px]"}>Удалить</CButton>
			<div className="flex flex-row gap-2.5">
				<TextInput
					className={"w-48 m-1"}
					placeholder={"20250101000"}
					onChange={e => setNewId(e.currentTarget.value)}
				/>
				<CButton {...buttonProps}>Установить новый Id</CButton>
			</div>
			<div className="flex flex-row gap-2.5">
				<TextInput
					className={"w-48 m-1"}
					placeholder={"Username"}
					onChange={e => setNewUser(e.currentTarget.value)}
				/>
				<CButton {...buttonProps}>Установить новый User</CButton>
			</div>
			<CButton size={"sm"} variant={"primary"} className={"w-[200px]"}>Настройки</CButton>
		</div>

	</main>
}