import type {Metadata} from 'next'
import React from "react";
import {PAGE_DESCRIPTION} from "@/config/text";


export const metadata: Metadata = {
	title: 'Админка',
	description: PAGE_DESCRIPTION
}

export default function RootLayout({children}: {
	children: React.ReactNode
}) {
	return (
		<div className="flex-grow">
			{children}
		</div>

	)
}
