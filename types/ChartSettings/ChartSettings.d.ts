import {IAutoupdate} from "@/features/ChartSettings/global";

export type IAutoupdate = { autoupdate: boolean, timeout: number }

export type INowBarSettings = {
	chanel: number;
	intervalsCategoryOptionsKey: string;
	autoupdate: IAutoupdate;
	showIntervals?: [number, number];
}

export type IStatisticsLineSettings = {
	chanel: number;
	intervalsCategoryOptionsKey: string;
	intervalsOptionsKey: string;
	dateInterval: [Date | undefined, Date | undefined];
}
