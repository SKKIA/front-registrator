'use client'
import Link from "next/link";
import {ADMIN_OBJECTS_ADD_PAGE, ADMIN_OBJECTS_ALL_PAGE, GET_ADMIN_OBJECT_INFO_PAGE} from "@/config/links";
import {CButton} from "@/shared/ui/button";
import {TextInput} from "@/shared/ui/input";
import React, {useEffect, useMemo, useState} from "react";
import {IButtonProps} from "@/shared/ui/button/Button";
import {GetIdByMacApi} from "@/api/admin/objects";
import ErrorMessage from "@/shared/message/error";
import {debounce} from "lodash";

export const Navigation = () => {

	const buttonProps = {
		variant: "link", size: "sm", style: {width: 200}
	} as IButtonProps;

	const [idToSearch, setIdToSearch] = useState("");
	const [macToSearch, setMacToSearch] = useState("");
	const [idByMacToSearch, setIdByMacToSearch] = useState("");
	const [idByMacToSearchErrorMessage, setIdByMacToSearchErrorMessage] = useState<string>();

	const loadIdByMac = async (macToSearch: string) => {
		if (!macToSearch) {
			return;
		}
		const res = await GetIdByMacApi(macToSearch);
		if (res.status != "ok" || !res.id) {
			setIdByMacToSearchErrorMessage(res.message || "GetIdByMacApi: Что то пошло не так");
			return
		}
		setIdByMacToSearchErrorMessage(undefined);
		console.log(res)
		setIdByMacToSearch(res.id);
	}

	const debouncedLoadIdByMac = useMemo(() =>
			debounce((mac) => loadIdByMac(mac), 1000),
		[]);

	useEffect(() => {
		debouncedLoadIdByMac(macToSearch);
	}, [macToSearch])

	return <div className="content mt-10 gap-2.5 flex flex-col">
		<Link href={ADMIN_OBJECTS_ALL_PAGE}><CButton {...buttonProps}>Показать все</CButton></Link>
		<Link href={ADMIN_OBJECTS_ADD_PAGE}><CButton {...buttonProps}>Добавить</CButton></Link>
		<div className="flex flex-row gap-2.5">
			<TextInput
				className={"w-48 m-1"}
				placeholder={"20250101000"}
				onChange={e => setIdToSearch(e.currentTarget.value)}
			/>
			<Link href={GET_ADMIN_OBJECT_INFO_PAGE(idToSearch)}>
				<CButton {...buttonProps}>Найти по id</CButton>
			</Link>
		</div>
		{idByMacToSearchErrorMessage && <ErrorMessage text={idByMacToSearchErrorMessage}/>}
		<div className="flex flex-row gap-2.5">
			<TextInput
				className={"w-48 m-1"}
				placeholder={"00:1C:BF:0C:81:2B"}
				onChange={e => setMacToSearch(e.currentTarget.value)}
			/>
			<Link href={GET_ADMIN_OBJECT_INFO_PAGE(idByMacToSearch)}>
				<CButton {...buttonProps}>Найти по mac</CButton>
			</Link>
		</div>
	</div>
		;
};