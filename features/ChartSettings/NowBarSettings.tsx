import React, {useEffect, useState} from "react";
import Image from "next/image";
import {Autoupdate, ChannelsSelect, IntervalsSelect, ShowIntervals} from "@/features/ChartSettings/global";
import {INowBarSettings} from "@/types/ChartSettings/ChartSettings";
import {ISelectOption} from "@/shared/ui/input";


export const NowBarSettings = ({UpdateData, channelsCnt, defaultSettings, intervalsOptions}: {
	defaultSettings: INowBarSettings;
	UpdateData: (settings: INowBarSettings) => Promise<void>,
	channelsCnt: number,
	intervalsOptions: ISelectOption[]
}) => {

	const [loadingData, setLoadingData] = useState(false);
	const [chanel, setChanel] = useState(defaultSettings.chanel);
	const [intervalsOptionsKey, setIntervalsOptionsKey] = useState(defaultSettings.intervalsOptionsKey);
	const [showIntervals, setShowIntervals] = useState(defaultSettings.showIntervals);
	const [autoupdate, setAutoupdate] = useState(defaultSettings.autoupdate);

	useEffect(() => {
		setChanel(defaultSettings.chanel);
		setIntervalsOptionsKey(defaultSettings.intervalsOptionsKey);
		setShowIntervals(defaultSettings.showIntervals);
		setAutoupdate(defaultSettings.autoupdate);
	}, [defaultSettings])

	const updateData = async () => {
		setLoadingData(true);
		await UpdateData({chanel, intervalsOptionsKey, showIntervals, autoupdate});
		setLoadingData(false);
	}

	return (
		<div className={"NowBarSettings flex flex-col gap-2.5"}>
			<div className={"NowBarSettingsBasic w-full px-10 flex flex-row justify-between"}>
				<div className="flex flex-row gap-2.5 ">
					<ChannelsSelect onChange={setChanel} ChannelsCnt={channelsCnt} chanelDefault={chanel}/>
					<IntervalsSelect intervalsOptions={intervalsOptions} onChange={setIntervalsOptionsKey}/>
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
			{showIntervals &&
          <ShowIntervals
              onChange={(from, to) => setShowIntervals([from, to])}
              init={{form: showIntervals[0], to: showIntervals[1]}}
          />
			}
			<Autoupdate autoupdate={autoupdate} setAutoupdate={setAutoupdate}/>
		</div>
	)
}