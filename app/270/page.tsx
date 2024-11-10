'use client'

import {IStatisticsLineSettings} from "@/types/ChartSettings/ChartSettings";
import SelectInput from "@/shared/ui/input/Select";
import {useState} from "react";
import {StatisticsLineSettings} from "@/features/ChartSettings/StatisticsLineSettings";
import {IStatisticsLineChartObjectConfig} from "@/config/StatisticsDataSettings";


const WaveletSettings: IStatisticsLineChartObjectConfig = {
	channelsCnt: 1,
	defaultSettings: {
		chanel: 0,
		intervalsCategoryOptionsKey: "7iv",
		intervalsOptionsKey: "СКЗ Общего уровня",
		dateInterval: [undefined, undefined],
	},
	intervalsOptions: [
		{intervalsCnt: 7, key: "7iv", label: "7 интервалов"}
	],
	partitionLabels: {
		"7iv": [
			'СКЗ Общего уровня',
			'СКЗ a7',
			'СКЗ d7',
			'СКЗ d6',
			'СКЗ d5',
			'СКЗ d4',
			'СКЗ d3',
			'СКЗ d2',
			'СКЗ d1',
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
				intervalsOptions={chartSettingsDict[type].partitionLabels[settings.intervalsCategoryOptionsKey].map(t =>
					({value: t, label: t}))}
			/>
		</main>
	)

}


