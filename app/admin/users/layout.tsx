import type {Metadata} from 'next'
import {PAGE_DESCRIPTION} from "@/config/text";
import {Typography} from "@/shared/ui/typography";
import React from "react";
import {Navigation} from "@/app/admin/users/Navigation";


export const metadata: Metadata = {
	title: 'Админка',
	description: PAGE_DESCRIPTION
}

export default function RootLayout({children}: {
	children: React.ReactNode
}) {
	return (
		<div>
			<Typography size={"h1"}>Панель администратора - управление пользователями</Typography>
			<Navigation/>
			<div className="h-10"/>
			{children}
		</div>

	)
}
