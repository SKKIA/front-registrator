import React, {useState} from "react";
import Image from "next/image";
import {DataRange, ISelectOption} from "@/shared/ui/input";
import {Autoupdate, ChannelsSelect, IntervalsTemp, IntervalsSelect, ShowIntervals} from "@/features/ChartSettings/global";
import {INowBarSettings, IStatisticsLineSettings} from "@/types/ChartSettings/ChartSettings";


export const StatisticsLineSettings = ({UpdateData, channelsCnt, intervalsOptions}: {
	defaultSettings: INowBarSettings;
	UpdateData: (settings: IStatisticsLineSettings) => Promise<void>,
	channelsCnt: number,
	intervalsOptions: ISelectOption[]
}) => {

	const [loadingData, setLoadingData] = useState(false);
	const [chanel, setChanel] = useState(1);
	const [intervals, setIntervals] = useState(IntervalsTemp[0].value);
	const [showIntervals, setShowIntervals] = useState<[number, number]>([0, 0])
	const [autoupdate, setAutoupdate] = useState({autoupdate: true, timeout: 60})
	const [dateInterval, setDateInterval] = useState<[Date | undefined, Date | undefined]>([new Date(), new Date()])

	const updateData = async () => {
		setLoadingData(true);
		await UpdateData({chanel, intervals, showIntervals, autoupdate, dateInterval});
		setLoadingData(false);
	}

	return (
		<div className={"NowBarSettings flex flex-col gap-2.5"}>
			<div className={"NowBarSettingsBasic w-full px-10 flex flex-row justify-between"}>
				<div className="flex flex-row gap-2.5 ">
					<ChannelsSelect onChange={setChanel} ChannelsCnt={channelsCnt}/>
					<IntervalsSelect onChange={setIntervals}  intervalsOptions={intervalsOptions} />
					<DataRange defaultValue={dateInterval} setRange={setDateInterval}/>
				</div>
				<div className="flex flex-row gap-2.5 ">
					<div className={`size-[30px] ${loadingData && "animate-spin"} relative`} onClick={updateData}>
						<Image src={loadingData ? "/icons/update_blue.svg" : "/icons/update_gray.svg"} alt="update" fill/>
					</div>
					<div className={"size-[30px] relative"}>
						<Image src="/icons/settings-gray.svg" alt="settings" fill/>
					</div>
				</div>
			</div>
			<ShowIntervals onChange={(from, to) => setShowIntervals([from, to])} init={{form: 1, to: 128}}/>
			<Autoupdate autoupdate={autoupdate} setAutoupdate={setAutoupdate}/>
		</div>
	)
}