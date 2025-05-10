import type {Metadata} from 'next'
import React from "react";
import {HeaderAdmin} from "@/widgets/Header/Header";
import {Footer} from "@/entities/footer/Footer";
import {PAGE_DESCRIPTION} from "@/config/text";
import {CheckAdminPermission} from "@/app/admin/CheckAdminPermission";


export const metadata: Metadata = {
	title: 'Админка',
	description: PAGE_DESCRIPTION
}

export default function RootLayout({children}: {
	children: React.ReactNode
}) {
	return (
		<div className="h-screen flex flex-col">
			<CheckAdminPermission />
			<HeaderAdmin/>
			<div className={"px-[100px] pt-[40px]"}>
				{children}
			</div>
			<Footer/>
		</div>

	)
}
