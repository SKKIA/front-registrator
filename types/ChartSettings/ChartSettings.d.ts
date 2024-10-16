import {IAutoupdate} from "@/features/ChartSettings/global";

export type IAutoupdate = { autoupdate: boolean, timeout: number }

export type INowBarSettings = {
	chanel: number;
	intervalsOptionsKey: string
	autoupdate: IAutoupdate
	showIntervals?: [number, number]
}

export type IStatisticsLineSettings = {
	chanel: number;
	intervals: string
	autoupdate: IAutoupdate
	showIntervals: [number, number]
	dateInterval: [Date | undefined, Date | undefined]
}
