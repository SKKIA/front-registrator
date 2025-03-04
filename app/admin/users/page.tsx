'use client'
import {Typography} from "@/shared/ui/typography";
import {CButton} from "@/shared/ui/button";
import {IButtonProps} from "@/shared/ui/button/Button";
import {TextInput} from "@/shared/ui/input";
import {ADMIN_USERS_ALL_PAGE, GET_ADMIN_USER_INFO_PAGE} from "@/config/links";
import Link from "next/link";
import {useState} from "react";

export default function AdminUsersPage() {

	const buttonProps = {
		variant: "link", size: "sm", style: {width: 200}
	} as IButtonProps;

	const [usernameToSearch, setUsernameToSearch] = useState("");

	return <main className="flex flex-col container mx-24 pt-[40px]">
		<Typography size={"h1"}> Панель администратора - управление пользователями </Typography>

		<div className="content mt-10 gap-4">
			<div className="flex flex-col gap-2.5">
				<Link href={ADMIN_USERS_ALL_PAGE}><CButton {...buttonProps}>Показать всех</CButton></Link>
			</div>
			<div className="flex flex-row gap-2.5">
				<TextInput
					className={"w-48 m-1"}
					placeholder={"username"}
					onChange={e => setUsernameToSearch(e.currentTarget.value)}
				/>
				<Link href={GET_ADMIN_USER_INFO_PAGE(usernameToSearch)}>
					<CButton {...buttonProps}>Найти по username</CButton>
				</Link>
			</div>
		</div>
	</main>
}