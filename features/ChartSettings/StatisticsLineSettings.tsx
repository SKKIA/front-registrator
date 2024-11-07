import React, {useEffect, useState} from "react";
import {DataRange, ISelectOption} from "@/shared/ui/input";
import {ChannelsSelect, IntervalsSelect} from "@/features/ChartSettings/global";
import {IStatisticsLineSettings} from "@/types/ChartSettings/ChartSettings";


export const StatisticsLineSettings = ({defaultSettings, UpdateData, channelsCnt, intervalsOptions}: {
	defaultSettings: IStatisticsLineSettings;
	UpdateData: (settings: IStatisticsLineSettings) => Promise<void>,
	channelsCnt: number,
	intervalsOptions: ISelectOption[]
}) => {

	const [loadingData, setLoadingData] = useState(false);
	const [chanel, setChanel] = useState(defaultSettings.chanel);
	const [intervalsOptionsKey, setIntervalsOptionsKey] = useState(defaultSettings.intervalsOptionsKey);
	const [dateInterval, setDateInterval] = useState<[Date | undefined, Date | undefined]>([new Date(), new Date()])

	const updateData = async () => {
		setLoadingData(true);
		await UpdateData({chanel, intervalsOptionsKey, dateInterval});
		setLoadingData(false);
	}

	useEffect(() => {
		if (!loadingData) updateData();
	}, [loadingData, chanel, intervalsOptionsKey, dateInterval]);

	return (
		<div className={"StatisticsLineSettings flex flex-col gap-2.5"}>
			<div className={"StatisticsLineSettingsBasic w-full px-10 flex flex-row justify-between"}>
				<div className="flex flex-row gap-2.5 ">
					{channelsCnt != 1 &&
              <ChannelsSelect onChange={setChanel} ChannelsCnt={channelsCnt} chanelDefault={chanel}/>
					}
					<IntervalsSelect intervalsOptions={intervalsOptions} onChange={setIntervalsOptionsKey}/>
					<DataRange defaultValue={dateInterval} setRange={setDateInterval}/>
				</div>
			</div>
		</div>
	)
}