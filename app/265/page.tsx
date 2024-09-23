'use client'

import {ObjectSelectWithStatisticsLink} from "@/features/ObjectSelect/ObjectSelectWithStatisticsLink";

export default function Home() {
	return (
		<ObjectSelectWithStatisticsLink
			objects={["100000000", "100000001", "100000002", "100000003"]}
			onSelect={console.log}
		/>
	)
}
