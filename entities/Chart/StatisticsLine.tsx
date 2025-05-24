import {ILineDataItem, LineChart} from "@/shared/ui/chart";


type IStatisticsLineProps = {
	inputData: ILineDataItem[],
	readonly measurementUnit: string;
}

const StatisticsLine = ({inputData, measurementUnit}: IStatisticsLineProps) =>
	<div className="w-full h-[450px]">
		<LineChart
			data={inputData}
			size={{width: "100%", height: 400}}
			animation={false} measurementUnit={measurementUnit}
		/>
	</div>
export default StatisticsLine;