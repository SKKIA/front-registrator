'use client'

import {Typography} from "@/shared/ui/typography";
import {PasswordInput, TextInput} from "@/shared/ui/input";
import {useState} from "react";
import {CButton} from "@/shared/ui/button";
import Link from "next/link";
import {REGISTRATION_SITE} from "@/config/links";

function LoginWidget() {

	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");

	return (
		<form className={"w-[300px] flex flex-col text-center gap-5"}>
			<Typography size="h1">Вход</Typography>
			<div className={"flex flex-col gap-2 text-left"}>
				<TextInput labelText="Логин" className=" " onChange={e => setUsername(e.target.value)}/>
				<PasswordInput labelText="Пароль" className=" " onChange={e => setPassword(e.target.value)}/>
			</div>
			<CButton onClick={() => console.log(username, password)}>Войти</CButton>
			<Link href={REGISTRATION_SITE}>
				<Typography size='p'>Зарегистрироваться</Typography>
			</Link>
		</form>
	)
}

function RegisterWidget() {

	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");
	const [passwordConfirm, setPasswordConfirm] = useState("");
	const [firstObjectId, setFirstObjectId] = useState("");

	return (
		<form className={"w-[300px] flex flex-col text-center gap-5"}>
			<Typography size="h1">Регистрация</Typography>
			<div className={"flex flex-col gap-2 text-left"}>
				<TextInput labelText="Логин" className=" " onChange={e => setUsername(e.target.value)}/>
				<PasswordInput labelText="Пароль" className=" " onChange={e => setPassword(e.target.value)}/>
				<PasswordInput labelText="Подтверждение пароля" className=" " onChange={e => setPasswordConfirm(e.target.value)}/>
				<TextInput labelText="ID устройства" className=" " onChange={e => setFirstObjectId(e.target.value)}/>
			</div>
			<CButton onClick={() => console.log(username, password)}>Войти</CButton>
			<Link href={REGISTRATION_SITE}>
				<Typography size='p'>Зарегистрироваться</Typography>
			</Link>
		</form>
	)
}

export default function Page() {
	return <>
		<LoginWidget/>
		<RegisterWidget/>
	</>
}