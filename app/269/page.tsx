'use client'

import {NowBarSettings} from "@/features/ChartSettings/NowBarSettings";
import {INowBarSettings} from "@/types/ChartSettings/ChartSettings";
import SelectInput from "@/shared/ui/input/Select";
import {useState} from "react";
import {LastUpdateChartObjectConfigsDict} from "@/config/NowBarSettings";



export default function Home() {

	const UpdateData = async (e: INowBarSettings) => {
		console.log(e)
		await new Promise(resolve => setTimeout(resolve, 1000));
	}
	const [type, setType] = useState("fft")

	return (
		<main>
			<SelectInput
				options={[
					{value: "fft", label: "fft"},
					{value: "fft-3ch", label: "fft-3ch"},
					{value: "wavelet", label: "wavelet"},
					{value: "Checker-3ch", label: "Checker-3ch"}
				]}
				autoCloseInSelect
				onChange={e => setType(e.value)}/>
			<NowBarSettings
				UpdateData={UpdateData}
				defaultSettings={LastUpdateChartObjectConfigsDict[type].defaultSettings}
				channelsCnt={LastUpdateChartObjectConfigsDict[type].channelsCnt}
				intervalsCategoryOptions={JSON.parse(JSON.stringify(LastUpdateChartObjectConfigsDict[type].intervalsOptions.map(t => {
					return {value: t.key, label: t.label}
				})))}
				intervalsCategoryOptionsKeyToShowIntervals={LastUpdateChartObjectConfigsDict[type].IntervalsCategoryOptionsKeyToShowIntervals}
			/>
		</main>
	)

}


