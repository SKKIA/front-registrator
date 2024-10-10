'use client'
import {Typography} from "@/shared/ui/typography";
import {userStore} from "@/stores";
import {CButton} from "@/shared/ui/button";
import Link from "next/link";
import {LogOutApi} from "@/shared/api/login";
import {useState} from "react";
import {redirect} from "next/navigation";
import {AUTHORIZATION_SITE} from "@/config/links";

export default function Page() {

	const [redirectToLogin, setRedirectToLogin] = useState(false);

	const LogOut = async () => {
		await LogOutApi();//ещё не сделано на back
		setRedirectToLogin(true);
	}

	if (redirectToLogin) {
		return redirect(AUTHORIZATION_SITE)
	}

	return (
		<main className="h-full w-full flex flex-col mt-20 items-center gap-9 text-center px-3">
			<div className="flex flex-col gap-5">
				<Typography size="h1">Профиль</Typography>
				<Typography className="text-2xl">{userStore.user?.login}</Typography>
			</div>
			<div className="flex flex-col justify-center w-full max-w-[400px] gap-5">
				<Link href="https://skkia.ru/" className="w-full">
					<CButton className="w-full" size="md" variant="link">Перейти к оплате</CButton>
				</Link>
				<Link href="/profile/ChangePassword" className="w-full">
					<CButton className="w-full" size="md" variant="primary">
						Сменить пароль
					</CButton>
				</Link>
				<CButton className="w-full" size="md" variant="danger" onClick={LogOut}>
					Выход
				</CButton>

			</div>
		</main>
	)
}