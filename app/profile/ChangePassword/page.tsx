'use client'
import {Typography} from "@/shared/ui/typography";
import {PasswordInput} from "@/shared/ui/input/Password";
import {useState} from "react";
import {CButton} from "@/shared/ui/button";

export default function Page() {

	const [oldPassword, setOldPassword] = useState<string>("");
	const [newPassword, setNewPassword] = useState<string>("");
	const [newPasswordRepeat, setNewPasswordRepeat] = useState<string>("");

	return (
		<main className="h-full w-full flex flex-col mt-20 items-center gap-9 text-center px-3">
			<Typography size="h2">Сменить пароль</Typography>
			<div className="flex flex-col justify-center w-full max-w-[400px] gap-5 text-left">
				<PasswordInput labelText={"Старый пароль"}
											 onChange={(e) => setOldPassword(e.target.value)}/>
				<PasswordInput labelText={"Новый пароль"}
											 onChange={(e) => setNewPassword(e.target.value)}/>
				<PasswordInput labelText={"Подтверждение пароля"}
											 onChange={(e) => setNewPasswordRepeat(e.target.value)}/>
			</div>
			<div className="flex flex-col justify-center w-full max-w-[400px] gap-5">
				<CButton size="md" onClick={() => alert("TODO")}>Изменить</CButton>
			</div>
		</main>
	)
}