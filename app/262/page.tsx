'use client'

import {NowBar} from "@/entities/Chart";
import {useMemo} from "react";

export default function Home() {

	const data = useMemo(() => {
		let data = [] as number[];
		for (let i = 0; i < 1024; i++) {
			data.push(Math.random());
		}
		return data
	}, [])

	return (
		<>
			<NowBar data={data.slice(0, 16)} measurementUnit="Вт"/>
			<NowBar data={data.slice(0, 32)} measurementUnit="Вт"/>
			<NowBar data={data.slice(0, 64)} measurementUnit="Вт"/>
			<NowBar data={data.slice(0, 128)} measurementUnit="Вт"/>
			<NowBar data={data.slice(0, 256)} measurementUnit="Вт"/>
			<NowBar data={data.slice(0, 512)} measurementUnit="Вт"/>
			<NowBar data={data} measurementUnit="Вт"/>
		</>
	)
}
