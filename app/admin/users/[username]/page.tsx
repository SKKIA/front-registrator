'use client'
import {useParams} from "next/navigation";

export default function AdminUserInfoPage() {
	const urlParams = useParams()
	const username = urlParams.username as string;

	return <main className="flex flex-col container mx-24 pt-[40px]">
		{username}
	</main>
}