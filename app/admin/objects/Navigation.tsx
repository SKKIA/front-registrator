'use client'
import Link from "next/link";
import {ADMIN_OBJECTS_ADD_PAGE, ADMIN_OBJECTS_ALL_PAGE} from "@/config/links";
import {CButton} from "@/shared/ui/button";
import {TextInput} from "@/shared/ui/input";
import React, {useState} from "react";
import {IButtonProps} from "@/shared/ui/button/Button";

export const Navigation = () => {

	const buttonProps = {
		variant: "link", size: "sm", style: {width: 200}
	} as IButtonProps;

	const [idToSearch, setIdToSearch] = useState("");
	const [macToSearch, setMacToSearch] = useState("")

	return <div className="content mt-10 gap-2.5 flex flex-col">
		<Link href={ADMIN_OBJECTS_ALL_PAGE}><CButton {...buttonProps}>Показать все</CButton></Link>
		<Link href={ADMIN_OBJECTS_ADD_PAGE}><CButton {...buttonProps}>Добавить</CButton></Link>
		<div className="flex flex-row gap-2.5">
			<TextInput
				className={"w-48 m-1"}
				placeholder={"20250101000"}
				onChange={e => setIdToSearch(e.currentTarget.value)}
			/>
			<Link href={idToSearch}> {/*TODO: implement link to search by id */}
				<CButton {...buttonProps}>Найти по id</CButton>
			</Link>
		</div>
		<div className="flex flex-row gap-2.5">
			<TextInput
				className={"w-48 m-1"}
				placeholder={"00:1C:BF:0C:81:2B"}
				onChange={e => setMacToSearch(e.currentTarget.value)}
			/>
			<Link href={macToSearch}> {/*TODO: implement link to search by id */}
				<CButton {...buttonProps}>Найти по mac</CButton>
			</Link>
		</div>
	</div>
		;
};