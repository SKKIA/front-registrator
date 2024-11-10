import React, {useEffect, useState} from "react";
import Image from "next/image";
import {Autoupdate, ChannelsSelect, IntervalsCategorySelect, ShowIntervals} from "@/features/ChartSettings/global";
import {IAutoupdate, INowBarSettings} from "@/types/ChartSettings/ChartSettings";
import {ISelectOption} from "@/shared/ui/input";


export const NowBarSettings = ({UpdateData, channelsCnt, defaultSettings, intervalsCategoryOptions}: {
	defaultSettings: INowBarSettings;
	UpdateData: (settings: INowBarSettings) => Promise<void>,
	channelsCnt: number,
	intervalsCategoryOptions: ISelectOption[]
}) => {

	const [loadingData, setLoadingData] = useState(false);
	const [isShowAdvancedSettings, setIsShowAdvancedSettings] = useState(false);
	const [chanel, setChanel] = useState(defaultSettings.chanel);
	const [intervalsOptionsKey, setIntervalsOptionsKey] = useState(defaultSettings.intervalsCategoryOptionsKey);
	const [showIntervals, setShowIntervals] = useState(defaultSettings.showIntervals);
	const [autoupdate, setAutoupdate] = useState(defaultSettings.autoupdate);

	useEffect(() => {
		setChanel(defaultSettings.chanel);
		setIntervalsOptionsKey(defaultSettings.intervalsCategoryOptionsKey);
		setShowIntervals(defaultSettings.showIntervals);
		setAutoupdate(defaultSettings.autoupdate);
	}, [defaultSettings])

	useEffect(() => {
		updateData()
	}, [chanel, intervalsOptionsKey, showIntervals, autoupdate]);

	const updateData = async () => {
		setLoadingData(true);
		await UpdateData({
			chanel: chanel,
			intervalsCategoryOptionsKey: intervalsOptionsKey,
			showIntervals: showIntervals,
			autoupdate: autoupdate
		});
		setLoadingData(false);
	}

	return (
		<div className={"NowBarSettings flex flex-col gap-2.5 w-full"}>
			<div className={"NowBarSettingsBasic w-full px-10 flex flex-row justify-between"}>
				<div className="flex flex-row gap-2.5 ">
					{channelsCnt != 1 &&
              <ChannelsSelect onChange={setChanel} ChannelsCnt={channelsCnt} chanelDefault={chanel}/>
					}
					<IntervalsCategorySelect intervalsCategoryOptions={intervalsCategoryOptions} onChange={setIntervalsOptionsKey}/>
				</div>
				<div className="flex flex-row gap-2.5 ">
					<div className={`size-[30px] ${loadingData && "animate-spin"} relative`} onClick={updateData}>
						<Image src={loadingData ? "/icons/update_blue.svg" : "/icons/update_gray.svg"} alt="update" fill/>
					</div>
					<div className={"size-[30px] relative"}
							 onClick={() => setIsShowAdvancedSettings(!isShowAdvancedSettings)}>
						<Image alt="settings" fill
									 src={isShowAdvancedSettings
										 ? "/icons/settings-blue.svg"
										 : "/icons/settings-gray.svg"
									 }
						/>
					</div>
				</div>
			</div>
			{isShowAdvancedSettings && <AdvancedSettings
          showIntervals={showIntervals}
          setShowIntervals={setShowIntervals}
          autoupdate={autoupdate}
          setAutoupdate={setAutoupdate}/>
			}
		</div>
	)
}

const AdvancedSettings = ({showIntervals, setShowIntervals, autoupdate, setAutoupdate}: {
	showIntervals?: [number, number];
	setShowIntervals: React.Dispatch<React.SetStateAction<[number, number] | undefined>>;
	autoupdate: IAutoupdate;
	setAutoupdate: React.Dispatch<React.SetStateAction<IAutoupdate>>
}) => {
	return <>
		{showIntervals &&
        <ShowIntervals
            onChange={(from, to) => setShowIntervals([from, to])}
            init={{form: showIntervals[0], to: showIntervals[1]}}
        />
		}
		<Autoupdate autoupdate={autoupdate} setAutoupdate={setAutoupdate}/>
	</>
}