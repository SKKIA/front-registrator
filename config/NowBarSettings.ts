import {INowBarSettings} from "@/types/ChartSettings/ChartSettings";

type ILastUpdateChartObjectConfig = {
	channelsCnt: number,
	defaultSettings: INowBarSettings,
	intervalsOptions: readonly { intervalsCnt: number, key: string, label: string }[],
	columnLabels?: { readonly [intervalsOptionsKey: string]: string[] }
}

const fftSettings: ILastUpdateChartObjectConfig = {
	channelsCnt: 1,
	defaultSettings: {
		chanel: 0,
		intervalsOptionsKey: "16iv",
		autoupdate: {autoupdate: true, timeout: 60},
		showIntervals: [0, 16],
	},
	intervalsOptions: [
		{intervalsCnt: 16, key: "16iv", label: "16 интервалов"},
		{intervalsCnt: 32, key: "32iv", label: "32 интервалов"},
		{intervalsCnt: 64, key: "64iv", label: "64 интервалов"},
		{intervalsCnt: 128, key: "128iv", label: "128 интервалов"},
	]
}

const fft3chSettings: ILastUpdateChartObjectConfig = {
	channelsCnt: 3,
	defaultSettings: {
		chanel: 0,
		intervalsOptionsKey: "16iv",
		autoupdate: {autoupdate: true, timeout: 60},
		showIntervals: [0, 16],
	},
	intervalsOptions: [
		{intervalsCnt: 16, key: "16iv", label: "16 интервалов"},
		{intervalsCnt: 32, key: "32iv", label: "32 интервалов"},
		{intervalsCnt: 64, key: "64iv", label: "64 интервалов"},
		{intervalsCnt: 128, key: "128iv", label: "128 интервалов"},
	]
}


const Checker3chSettings: ILastUpdateChartObjectConfig = {
	channelsCnt: 3,
	defaultSettings: {
		chanel: 0,
		intervalsOptionsKey: "signalRms",
		autoupdate: {autoupdate: true, timeout: 60},
		showIntervals: undefined,
	},
	intervalsOptions: [
		{intervalsCnt: 1, key: "signalRms", label: "среднеквадратичное значение сигнала"},
		{intervalsCnt: 40, key: "intervalRms", label: "среднеквадратичное значение интервала"},
		{intervalsCnt: 41, key: "intervalQuantile", label: "квантиль интервала"},
	]
}

const WaveletSettings: ILastUpdateChartObjectConfig = {
	channelsCnt: 1,
	defaultSettings: {
		chanel: 0,
		intervalsOptionsKey: "7iv",
		autoupdate: {autoupdate: true, timeout: 60},
		showIntervals: undefined,
	},
	intervalsOptions: [
		{intervalsCnt: 7, key: "7iv", label: "7 интервалов"}
	],
	columnLabels: {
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
	"fft": fftSettings,
	"fft-3ch": fft3chSettings,
	"Checker-3ch": Checker3chSettings,
	"wavelet": WaveletSettings
} as { [key: string]: ILastUpdateChartObjectConfig };