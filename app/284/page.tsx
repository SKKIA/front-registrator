'use client'


import {TextInput} from "@/shared/ui/input";
import {useState} from "react";
import {CButton} from "@/shared/ui/button";
import {userStore} from "@/stores";

export default function Home() {

	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");

	const Submit = async () => {
		await userStore.loadUser(username, password);
	}


	return (
		<div>
			логин
			<TextInput onChange={e => setUsername(e.target.value)}/>
			пароль
			<TextInput onChange={e => setPassword(e.target.value)}/>
			<CButton
				onClick={e => {
					e.preventDefault();
					Submit();
				}}
			>
				Сохранить
			</CButton>
			user: {userStore.user?.login}
			<br/>
			для проверки можно перезагрузить страницу или браузер или комп, пользователю ставиться флаг isAuthenticated - если
			метод авторизации ответил 200 и сохраняется на 5 минут
			<br/>
			Нужны реальные логин и пароль (например 1234)
			<br/>
			<CButton onClick={() => console.log(JSON.stringify(userStore.user))}>log user</CButton>
		</div>
	)
}
