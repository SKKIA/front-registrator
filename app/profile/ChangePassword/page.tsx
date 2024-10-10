'use client'
import {Typography} from "@/shared/ui/typography";
import {PasswordInput} from "@/shared/ui/input/Password";
import {useState} from "react";
import {CButton} from "@/shared/ui/button";
import ErrorMessage from "@/shared/message/error";
import {userStore} from "@/stores";
import {ChangePasswordApi} from "@/shared/api/login";
import SuccessMessage from "@/shared/message/success";

export default function Page() {

	const [oldPassword, setOldPassword] = useState<string>("");
	const [newPassword, setNewPassword] = useState<string>("");
	const [newPasswordRepeat, setNewPasswordRepeat] = useState<string>("");
	const [errorMessage, setErrorMessage] = useState<string>();
	const [successMessage, setSuccessMessage] = useState<string>();

	const submit = async () => {
		if (newPassword != newPasswordRepeat) {
			setErrorMessage("Пароли не совпадают");
			return;
		}
		const LoginRes = await userStore.loadUser(userStore.user?.login || "", oldPassword);
		if (LoginRes.status == "unlogin") {
			setErrorMessage("Неверный старый пароль")
			return
		}
		if (LoginRes.status == "error") {
			setErrorMessage("Произошла ошибка: " + LoginRes.message)
			return
		}
		const ChPassRes = await ChangePasswordApi(newPassword);
		if (ChPassRes.status != "ok") {
			setErrorMessage("Что то пошло не так " + LoginRes.message)
			return
		}
		setSuccessMessage("Пароль успешно изменён")
		setErrorMessage(undefined)

	}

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
				{errorMessage && <ErrorMessage text={errorMessage}/>}
				{successMessage && <SuccessMessage text={successMessage}/>}
			</div>
			<div className="flex flex-col justify-center w-full max-w-[400px] gap-5">
				<CButton size="md" onClick={submit}>Изменить</CButton>
			</div>
		</main>
	)
}