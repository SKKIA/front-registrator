import {IStatisticsLineSettings} from "@/types/ChartSettings/ChartSettings";

export type IStatisticsLineChartObjectConfig = {
	channelsCnt: number,
	defaultSettings: IStatisticsLineSettings,
	intervalsOptions: readonly { intervalsCnt: number, key: string, label: string }[],
	partitionLabels: { readonly [intervalsCategoryOptionsKey: string]: string[] }
}

const WaveletSettings: IStatisticsLineChartObjectConfig = {
	channelsCnt: 1,
	defaultSettings: {
		chanel: 0,
		intervalsCategoryOptionsKey: "7iv",
		intervalsOptionsKey: "СКЗ Общего уровня",
		dateInterval: [undefined, undefined],//todo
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

export const StatisticsLineChartObjectConfigsDict = {
	"wavelet": WaveletSettings,
} as { [key: string]: IStatisticsLineChartObjectConfig };