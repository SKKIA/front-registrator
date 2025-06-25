'use client'

import {Typography} from "@/shared/ui/typography";
import {TextInput} from "@/shared/ui/input";
import {useState} from "react";
import {CButton} from "@/shared/ui/button";

export default function AdminObjectInfoPage() {

	const [id, setId] = useState<string>();
	const [mac, setMac] = useState<string>();
	const [type, setType] = useState<string>();
	const [user, setUser] = useState<string>();

	const onSubmit = () => {

	}

	return (
		<main>
			<Typography size="h1"> Новый объект</Typography>
			<div className={"flex flex-col gap-1 w-[200px]"}>
				<TextInput labelText={"Id"} onChange={e => setId(e.target.value)}/>
				<TextInput labelText={"Mac"} onChange={e => setMac(e.target.value)}/>
				<TextInput labelText={"Type"} onChange={e => setType(e.target.value)}/>
				<TextInput labelText={"User(не обязательно)"} onChange={e => setUser(e.target.value)}/>
				<CButton> Добавить </CButton>
			</div>
		</main>
	)
}