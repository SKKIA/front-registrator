'use client'
import {Typography} from "@/shared/ui/typography";
import {CButton} from "@/shared/ui/button";
import {IButtonProps} from "@/shared/ui/button/Button";
import Link from "next/link";
import {ADMIN_CONFIGS_PAGE, ADMIN_OBJECTS_ADD_PAGE, ADMIN_OBJECTS_PAGE, ADMIN_USERS_PAGE} from "@/config/links";
import CustomTable from "@/shared/table/deviceTable";

export default function AdminMainPage() {

	const buttonProps = {
		variant: "link", size: "sm", style: {width: 200}
	} as IButtonProps;

	return <main className="flex flex-col container mx-24 pt-[40px]">
		<Typography size={"h1"}> Список регистраторов </Typography>
		<h2 style={{ color: '#ABB5C6' }}>Список регистраторов, подключенных к единой базе</h2>
		<div className="content mt-10">
			<CustomTable />
		</div>
	</main>
}