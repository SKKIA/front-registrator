import {IStatisticsLineSettings} from "@/types/ChartSettings/ChartSettings";

type ILastUpdateChartObjectConfig = {
	channelsCnt: number,
	defaultSettings: IStatisticsLineSettings,
	intervalsOptions: readonly { intervalsCnt: number, key: string, label: string }[],
	partitionLabels?: { readonly [intervalsOptionsKey: string]: string[] }
}

const WaveletSettings: ILastUpdateChartObjectConfig = {
	channelsCnt: 1,
	defaultSettings: {
		chanel: 0,
		intervalsOptionsKey: "7iv",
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

export const LastUpdateChartObjectConfigsDict = {
	"wavelet": WaveletSettings,
} as { [key: string]: ILastUpdateChartObjectConfig };