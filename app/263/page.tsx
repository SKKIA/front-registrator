'use client'
import {StatisticsLine} from "@/entities/Chart/StatisticsLine";
import {IColumn} from "@/shared/ui/chart";
import moment from "moment";

const getBigData = () => {
	let data: IColumn[] = [];
	let now = moment();
	for (let i = 0; i < 1000000; i++) {
		data.push(
			{
				name: now.format("YYYY-MM-DD HH:mm:ss"),
				values: {
					main: i + Math.random() * 100000,
				}
			},
		)
		now.add(1, "s")
	}
	return data;
}

export default function Home() {

	return (
		<>
			<StatisticsLine inputData={getBigData()} measurementUnit={"Вт"}/>
		</>
	)
}
