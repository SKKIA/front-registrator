import {IAutoupdate} from "@/features/ChartSettings/global";
import {Moment} from "moment";
import {RelativeDate} from "@/types/RelativeDate/RelativeDate";

export type IAutoupdate = { autoupdate: boolean, timeout: number }

export type INowBarSettings = {
	chanel: number;
	intervalsCategoryOptionsKey: string;
	autoupdate: IAutoupdate;
	showIntervals?: [number, number];
}

export type IStatisticsLineSettingsDTO = {
	chanel: number;
	intervalsCategoryOptionsKey: string;
	intervalsOptionsKey: string;
	dateInterval: [RelativeDate, RelativeDate];
}

export type IStatisticsLineSettings = {
	chanel: number;
	intervalsCategoryOptionsKey: string;
	intervalsOptionsKey: string;
	getDateInterval: () => [Moment, Moment];
}


export type ValDeviceType =
	| 'signalRms'
	| 'intervalRms'
	| 'intervalQuantile'
	| 'CHECKER'
	| 'COMBINED'
	| 'sd_card_state'
	| 'interval_count'
	| 'interval_width_hz'
	| 'decompositionLevels'
	| 'approximationRms'
	| 'decompositionRms'
	| 'signalQuantile'
	| 'approximationQuantile'
	| 'decompositionQuantile';



export type ChartSetting = {
	active: boolean
	chartName?: string | undefined | null
	chartType: ValDeviceType
	configurationJson: string
	deviceId?: string | undefined | null
	id: string
	measurementUnit?: string | undefined | null
	userId: string
	xaxisLabel?: string | undefined | null
	yaxisLabel?: string | undefined | null
}

export type ChartSettings = ChartSetting[]