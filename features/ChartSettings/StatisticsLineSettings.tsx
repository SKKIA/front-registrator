import React, {useEffect, useState} from "react";
import {DataRange, ISelectOption} from "@/shared/ui/input";
import {ChannelsSelect, IntervalsCategorySelect, IntervalsSelect} from "@/features/ChartSettings/global";
import {IStatisticsLineSettings} from "@/types/ChartSettings/ChartSettings";
import moment from "moment";
import Toggle from "@/shared/ui/input/Toggle";


export const StatisticsLineSettings = (
	{
		defaultSettings, UpdateData, channelsCnt,
		intervalsCategoryOptions, intervalsOptions
	}: {
		defaultSettings: IStatisticsLineSettings;
		UpdateData: (settings: IStatisticsLineSettings) => Promise<void>,
		channelsCnt: number,
		intervalsCategoryOptions: ISelectOption[]
		intervalsOptions: ISelectOption[]
	}) => {

	const [loadingData, setLoadingData] = useState(false);
	const [chanel, setChanel] = useState(defaultSettings.chanel);
	const [intervalsCategoryOptionsKey, setIntervalsCategoryOptionsKey] = useState(defaultSettings.intervalsCategoryOptionsKey);
	const [intervalsOptionsKey, setIntervalsOptionsKey] = useState(defaultSettings.intervalsOptionsKey);
	const [dateInterval, setDateInterval] = useState<[Date | undefined, Date | undefined]>(
		[defaultSettings.getDateInterval()[0].toDate(), defaultSettings.getDateInterval()[1].toDate()]
	)
	const [disableCompression, setDisableCompression] = useState<boolean>(!!defaultSettings.disableCompression);

	const updateData = async () => {
		setLoadingData(true);
		await UpdateData({
			chanel: chanel,
			intervalsCategoryOptionsKey: intervalsCategoryOptionsKey,
			intervalsOptionsKey: intervalsOptionsKey,
			getDateInterval: () => [moment(dateInterval[0]), moment(dateInterval[1])],
			disableCompression: disableCompression
		});
		setLoadingData(false);
	}

	useEffect(() => {
		if (!loadingData) updateData();
	}, [loadingData, chanel, intervalsCategoryOptionsKey, intervalsOptionsKey, dateInterval, disableCompression]);

	return (
		<div className={"StatisticsLineSettings flex flex-col flex-wrap gap-2.5 w-full"}>
			<div className={"StatisticsLineSettingsBasic px-10 flex flex-row justify-between w-full"}>
				<div className="flex flex-row flex-wrap gap-2.5 w-full">
					{channelsCnt != 1 &&
              <ChannelsSelect onChange={setChanel} ChannelsCnt={channelsCnt} chanelDefault={chanel}/>
					}
					<IntervalsCategorySelect
						intervalsCategoryOptions={intervalsCategoryOptions}
						onChange={setIntervalsCategoryOptionsKey}
					/>
					<IntervalsSelect
						intervalsOptions={intervalsOptions}
						onChange={setIntervalsOptionsKey}
					/>
					<DataRange defaultValue={dateInterval} setRange={setDateInterval}/>
					<div className="flex items-center gap-3 pl-4">
						<div className="flex flex-col">
							<span className="text-xs uppercase text-gray-500">Компрессия</span>
							<span className="text-sm">Показывать все точки</span>
						</div>
						<Toggle
							key={`compression-toggle-${disableCompression}`}
							defaultState={disableCompression}
							onToggle={setDisableCompression}
						/>
					</div>
				</div>
			</div>
		</div>
	)
}