import {IStatisticsLineSettings} from "@/types/ChartSettings/ChartSettings";

export type IStatisticsLineChartObjectConfig = {
	channelsCnt: number,
	defaultSettings: IStatisticsLineSettings,
	intervalsOptions: readonly { intervalsCnt: number, key: string, label: string }[],
	partitionLabels: { readonly [intervalsCategoryOptionsKey: string]: { key: string, label: string }[] }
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


export const StatisticsLineChartObjectConfigsDict = {
	"wavelet": WaveletSettings,
} as { [key: string]: IStatisticsLineChartObjectConfig };

export const getPartitionLabelsForStatisticsLine = (type: string, intervalsCategoryOptionsKey: string) =>
	StatisticsLineChartObjectConfigsDict[type].partitionLabels[intervalsCategoryOptionsKey];
