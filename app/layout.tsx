import type {Metadata} from 'next'
import {Open_Sans} from 'next/font/google'
import './globals.css'
import {PAGE_DESCRIPTION} from "@/config/text";
import {ReactNode} from "react";

const openSans = Open_Sans({subsets: ['latin']})

export const metadata: Metadata = {
	title: 'Главная',
	description: PAGE_DESCRIPTION,
}

export default function RootLayout(
	{children}: { children: ReactNode }
) {
	return (
		<html lang="en" className={"flex align-center justify-center"}>
		<body className={openSans.className} style={{maxWidth: 1920}}>{children}</body>
		</html>
	)
}
