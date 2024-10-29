'use client'
import {FullObjectInfoCard} from "@/entities/ObjectInfoCards";
import moment from "moment";

export default function Home() {

	return (
		<>
			<FullObjectInfoCard
				object={{
					name: "Имя", id: "1234567890",
					state: {isOnline: true, onlineUpdateTime: moment()},
					ratio: 1, type: "fft",
					memoryResource: "0.66666"
				}}
			/>
			<div className={"h-5"}/>
			<FullObjectInfoCard
				object={{
					name: "Имя", id: "1234567890",
					state: {isOnline: true, onlineUpdateTime: moment().add(-45, "day")},
					ratio: 1, type: "fft",
					memoryResource: "0.66666"
				}}
			/>
		</>
	)
}
