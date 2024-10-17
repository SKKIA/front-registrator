import type {Metadata} from 'next'
import React from "react";
import Header from "@/widgets/Header/Header";
import {Footer} from "@/entities/footer/Footer";
import {PAGE_DESCRIPTION} from "@/config/text";


export const metadata: Metadata = {
	title: 'Статистика',
	description: PAGE_DESCRIPTION
}

export default function RootLayout({children}: {
	children: React.ReactNode
}) {
	return (
		<div className="md:h-screen flex flex-col justify-between">
			<Header/>
			{children}
			<Footer/>
		</div>
	)
}
