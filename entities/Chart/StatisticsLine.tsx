import {ILineDataItem, LineChart} from "@/shared/ui/chart";


type IStatisticsLineProps = {
	inputData: ILineDataItem[],
	readonly measurementUnit: string;
}

const StatisticsLine = ({inputData, measurementUnit}: IStatisticsLineProps) =>
	<LineChart
		data={inputData}
		size={{width: "100%", height: 400}}
		animation={true} measurementUnit={measurementUnit}
	/>
export default StatisticsLine;