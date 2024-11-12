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
