'use client'

import {IStatisticsLineSettings} from "@/types/ChartSettings/ChartSettings";
import SelectInput from "@/shared/ui/input/Select";
import {useState} from "react";
import {StatisticsLineSettings} from "@/features/ChartSettings/StatisticsLineSettings";
import {getPartitionLabelsForStatisticsLine, IStatisticsLineChartObjectConfig} from "@/config/StatisticsDataSettings";
import moment from "moment";


const WaveletSettings: IStatisticsLineChartObjectConfig = {
	channelsCnt: 1,
	defaultSettings: {
		chanel: 0,
		intervalsCategoryOptionsKey: "7iv",
		intervalsOptionsKey: "СКЗ Общего уровня",
		getDateInterval: () => [moment().subtract(1, 'day'), moment()],
	},
	intervalsOptions: [
		{intervalsCnt: 7, key: "7iv", label: "7 интервалов"}
	],
	partitionLabels: {
		"7iv": [
			{key: "ОУ", label: 'СКЗ Общего уровня'},
			{key: "a7", label: 'СКЗ a7'},
			{key: "d7", label: 'СКЗ d7'},
			{key: "d6", label: 'СКЗ d6'},
			{key: "d5", label: 'СКЗ d5'},
			{key: "d4", label: 'СКЗ d4'},
			{key: "d3", label: 'СКЗ d3'},
			{key: "d2", label: 'СКЗ d2'},
			{key: "d1", label: 'СКЗ d1'},
		]
	}
}


const chartSettingsDict = {
	"wavelet": WaveletSettings,
} as { [key: string]: IStatisticsLineChartObjectConfig };

export default function Home() {

	const UpdateData = async (e: IStatisticsLineSettings) => {
		console.log(e)
		await new Promise(resolve => setTimeout(resolve, 1000));
	}
	const [type, setType] = useState("wavelet")
	const settings = chartSettingsDict[type].defaultSettings;

	return (
		<main>
			<SelectInput
				options={[
					{value: "wavelet", label: "wavelet"},
				]}
				onChange={e => setType(e.value)}/>
			<StatisticsLineSettings
				UpdateData={UpdateData}
				defaultSettings={settings}
				channelsCnt={chartSettingsDict[type].channelsCnt}
				intervalsCategoryOptions={chartSettingsDict[type].intervalsOptions.map(t =>
					({value: t.key, label: t.label}))}
				intervalsOptions={getPartitionLabelsForStatisticsLine(type, settings.intervalsCategoryOptionsKey).map(t =>
					({value: t.key, label: t.label}))}
			/>
		</main>
	)

}


