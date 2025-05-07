'use client'
import {Typography} from "@/shared/ui/typography";
import {CButton} from "@/shared/ui/button";
import {IButtonProps} from "@/shared/ui/button/Button";
import Link from "next/link";
import {ADMIN_CONFIGS_PAGE, ADMIN_OBJECTS_ADD_PAGE, ADMIN_OBJECTS_PAGE, ADMIN_USERS_PAGE} from "@/config/links";

// Define additional routes
const ADMIN_USERS_MANAGEMENT_PAGE = "/admin/users/management";
const ADMIN_OBJECTS_MANAGEMENT_PAGE = "/admin/objects/management";
const ADMIN_LOGS_PAGE = "/admin/logs";

export default function AdminMainPage() {

	const buttonProps = {
		variant: "link", size: "sm", style: {width: 200}
	} as IButtonProps;

	return <main className="flex flex-col container">
		<Typography size={"h1"}> Панель администратора </Typography>

		<div className="content mt-10">
			<div className="flex flex-col gap-2.5">
				<Typography size={"h2"}>Пользователи</Typography>
				<Link href={ADMIN_USERS_PAGE}><CButton {...buttonProps}>Просмотр</CButton></Link>
				<Link href={ADMIN_USERS_MANAGEMENT_PAGE}><CButton {...buttonProps}>Расширенное управление</CButton></Link>
			</div>
			<div className="flex flex-col gap-2.5">
				<Typography size={"h2"}>Объекты</Typography>
				<Link href={ADMIN_OBJECTS_PAGE}><CButton {...buttonProps}>Просмотр</CButton></Link>
				<Link href={ADMIN_OBJECTS_MANAGEMENT_PAGE}><CButton {...buttonProps}>Расширенное управление</CButton></Link>
				<Link href={ADMIN_OBJECTS_ADD_PAGE}><CButton {...buttonProps}>Добавить</CButton></Link>
			</div>
			<div className="flex flex-col gap-2.5">
				<Typography size={"h2"}>Конфиги</Typography>
				<Link href={ADMIN_CONFIGS_PAGE}><CButton {...buttonProps}>Управлять</CButton></Link>
			</div>
			<div className="flex flex-col gap-2.5">
				<Typography size={"h2"}>Мониторинг</Typography>
				<Link href={ADMIN_LOGS_PAGE}><CButton {...buttonProps}>Системные логи</CButton></Link>
			</div>
		</div>
	</main>
}
