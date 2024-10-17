'use client'

import {IStatisticsLineSettings} from "@/types/ChartSettings/ChartSettings";
import SelectInput from "@/shared/ui/input/Select";
import {useState} from "react";
import {StatisticsLineSettings} from "@/features/ChartSettings/StatisticsLineSettings";

type ITypeConfig = {
	channelsCnt: number,
	defaultSettings: IStatisticsLineSettings
	intervalsOptions: { intervalsCnt: number, key: string, label: string }[]
}

const fftSettings: ITypeConfig = {
	channelsCnt: 1,
	defaultSettings: {
		chanel: 0,
		intervals: "16iv",
		autoupdate: {autoupdate: true, timeout: 60},
		showIntervals: [0, 128], //todo
		dateInterval: [new Date(), new Date()]
	},
	intervalsOptions: [
		{intervalsCnt: 16, key: "16iv", label: "16 интервалов"},
		{intervalsCnt: 32, key: "32iv", label: "32 интервалов"},
		{intervalsCnt: 64, key: "64iv", label: "64 интервалов"},
		{intervalsCnt: 128, key: "128iv", label: "128 интервалов"},
	]
}

const fft3chSettings: ITypeConfig = {
	channelsCnt: 3,
	defaultSettings: {
		chanel: 0,
		intervals: "16iv",
		autoupdate: {autoupdate: true, timeout: 60},
		showIntervals: [0, 128], //todo
		dateInterval: [new Date(), new Date()]
	},
	intervalsOptions: [
		{intervalsCnt: 16, key: "16iv", label: "16 интервалов"},
		{intervalsCnt: 32, key: "32iv", label: "32 интервалов"},
		{intervalsCnt: 64, key: "64iv", label: "64 интервалов"},
		{intervalsCnt: 128, key: "128iv", label: "128 интервалов"},
	]
}


const Checker3chSettings: ITypeConfig = {
	channelsCnt: 3,
	defaultSettings: {
		chanel: 0,
		intervals: "16iv",
		autoupdate: {autoupdate: true, timeout: 60},
		showIntervals: [0, 128], //todo
		dateInterval: [new Date(), new Date()]
	},
	intervalsOptions: [
		{intervalsCnt: 1, key: "signalRms", label: "среднеквадратичное значение сигнала"},
		{intervalsCnt: 40, key: "intervalRms", label: "среднеквадратичное значение интервала"},
		{intervalsCnt: 41, key: "intervalQuantile", label: "квантиль интервала"},
	]
}

const WaveletSettings: ITypeConfig = {
	channelsCnt: 1,
	defaultSettings: {
		chanel: 0,
		intervals: "16iv",
		autoupdate: {autoupdate: true, timeout: 60},
		showIntervals: [0, 128], //todo
		dateInterval: [new Date(), new Date()]
	},
	intervalsOptions: [
		{intervalsCnt: 7, key: "7iv", label: "7 интервалов"}
	]
}

const chartSettingsDict = {
	"fft": fftSettings,
	"fft-3ch": fft3chSettings,
	"Checker-3ch": Checker3chSettings,
	"wavelet": WaveletSettings
} as { [key: string]: ITypeConfig };

export default function Home() {

	const UpdateData = async (e: IStatisticsLineSettings) => {
		console.log(e)
		await new Promise(resolve => setTimeout(resolve, 1000));
	}
	const [type, setType] = useState("fft")
	const settings = chartSettingsDict[type];

	return (
		<main>
			<SelectInput
				options={[
					{value: "fft", label: "fft"},
					{value: "fft-3ch", label: "fft-3ch"},
					{value: "wavelet", label: "wavelet"},
					{value: "Checker-3ch", label: "Checker-3ch"}
				]}
				onChange={e => setType(e.value)}/>
			<StatisticsLineSettings
				UpdateData={UpdateData}
				defaultSettings={settings.defaultSettings}
				channelsCnt={settings.channelsCnt}
				intervalsOptions={chartSettingsDict[type].intervalsOptions.map(t => {
					return {value: t.key, label: t.label}
				})}
			/>
		</main>
	)

}


