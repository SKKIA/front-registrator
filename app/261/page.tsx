'use client'
import {FullObjectInfoCard} from "@/entities/ObjectInfoCards";
import moment from "moment";

export default function Home() {

	return (
		<>
			<FullObjectInfoCard
				name={"Имя"} id={"1234567890"}
				state={{isOnline: true, onlineUpdateTime: moment()}}
				ratio={1}
				memoryResource={"0.66666"}

			/>
			<div className={"h-5"} />
			<FullObjectInfoCard
				name={"Имя"} id={"1234567890"}
				state={{isOnline: false, onlineUpdateTime: moment().add(-45, "day")}}
				ratio={1}
				memoryResource={"0.66666"}
			/>
		</>
	)
}
