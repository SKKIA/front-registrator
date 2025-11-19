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
    disableCompression?: boolean;
}

export type IStatisticsLineSettings = {
    chanel: number;
    intervalsCategoryOptionsKey: string;
    intervalsOptionsKey: string;
    getDateInterval: () => [Moment, Moment];
    disableCompression?: boolean;
}


type ChartSettingsUnitNumber = {
    type: "number",
    value: number,
}
type ChartSettingsUnitSting = {
    type: "string",
    value: string,
}
type ChartSettingsUnitOptions = {
    type: "options",
    value: string,
    possibleValues: string[],
}

export type ChartSettingsUnit = (ChartSettingsUnitNumber | ChartSettingsUnitSting | ChartSettingsUnitOptions) & {
    editable: boolean,
    label: string,
    id: string,
};

export type ChartSetting = { chart: string; chartDisplayName?: string; owner: string | "admin", settings: ChartSettingsUnit[] };

export type ChartSettings = ChartSetting[]