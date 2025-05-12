import type { Metadata } from 'next'
import { Suspense } from 'react'
import AdminLayoutContent from './AdminLayoutContent'
import {PAGE_DESCRIPTION} from "@/config/text";

export const metadata: Metadata = {
	title: 'Админка',
	description: PAGE_DESCRIPTION
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<Suspense fallback={<div>Загрузка...</div>}>
			<AdminLayoutContent>{children}</AdminLayoutContent>
		</Suspense>
	)
}