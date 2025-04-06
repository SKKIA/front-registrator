'use client'
import {useParams} from "next/navigation";

export default function AdminObjectInfoPage() {
	const urlParams = useParams()
	const configName = urlParams.configName as string;

	return <main className="flex flex-col container gap-10">
	</main>
}