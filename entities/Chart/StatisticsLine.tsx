import {ILineDataItem, LineChart} from "@/shared/ui/chart";


type IStatisticsLineProps = {
	inputData: ILineDataItem[],
	readonly measurementUnit: string;
}

export default function StatisticsLine({inputData, measurementUnit}: IStatisticsLineProps) {

	new Date()
	return (
		<LineChart
			data={inputData}
			size={{width: "100%", height: 400}}
			animation={true}
			measurementUnit = {measurementUnit}
		/>
	);
}