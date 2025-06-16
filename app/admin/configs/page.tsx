'use client'
import {Typography} from "@/shared/ui/typography";
import {useAllConfigsApi} from "@/api/admin/configs";
import ErrorMessage from "@/shared/message/error";
import Link from "next/link";
import {CButton} from "@/shared/ui/button";
import {GET_ADMIN_CONFIG_INFO_PAGE} from "@/config/links";
import SimpleLoader from "@/shared/ui/loader/Simple";

export default function AdminConfigsPage() {

	const {text, data, status, isLoading} = useAllConfigsApi();

	if (isLoading) {
		return <SimpleLoader height={50} width={50}/>
	}

	if (status !== 200 || !data) {
		return <ErrorMessage text={text || "Неизвестная ошибка"}/>
	}

	return <main className="flex flex-col container">
		<Typography size={"h1"}> Панель администратора - Все типы </Typography>\
		<div className={"flex flex-col gap-2 mt-10"}>
			{data.map((config, index) =>
				<div className={"flex flex-row gap-2"} key={index}>
					<Typography size={"h3"} style={{width: 150}}> {config} </Typography>
					<Link href={GET_ADMIN_CONFIG_INFO_PAGE(config)}><CButton size={"sm"}> Подробнее </CButton></Link>
					<CButton size={"sm"} variant="danger"> Удалить </CButton>
				</div>)}
		</div>
	</main>
}