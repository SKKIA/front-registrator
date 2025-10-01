import type {Metadata} from 'next'
import React from "react";
import {Footer} from "@/entities/footer/Footer";
import {PAGE_DESCRIPTION} from "@/config/text";


export const metadata: Metadata = {
	title: 'Админка',
	description: PAGE_DESCRIPTION
}

export default function RootLayout({children}: {
	children: React.ReactNode
}) {
	return (
		<div className="h-screen flex flex-col">
			{children}
		</div>

	)
}
