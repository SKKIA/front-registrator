'use client'
import {useEffect} from 'react'
import {observer} from 'mobx-react-lite'
import {useRouter} from 'next/navigation'
import {userStore} from '@/stores'
import {HeaderAdmin} from '@/widgets/Header/Header'
import {Footer} from '@/entities/footer/Footer'
import SimpleLoader from "@/shared/ui/loader/Simple";
import {AUTHORIZATION_SITE} from "@/config/links";

const AdminLayoutContent = observer(({children}: { children: React.ReactNode }) => {
	const router = useRouter()

	useEffect(() => {
		if (!userStore.isLoading && (!userStore.isAuthenticated || !userStore.isAdmin)) {
			router.replace(AUTHORIZATION_SITE);
		}
	}, [userStore.isLoading, userStore.isAuthenticated, userStore.isAdmin, router])

	if (userStore.isLoading) {
		return <SimpleLoader width={40} height={40}/>
	}

	if (!userStore.isAuthenticated || !userStore.isAdmin) {
		return null
	}

	return (
		<div className="h-screen flex flex-col">
			<HeaderAdmin/>
			<div className="px-[100px] pt-[40px] flex-1">{children}</div>
			<Footer/>
		</div>
	)
})

export default AdminLayoutContent;