import {IAutoupdate, INowBarSettings} from "@/types/ChartSettings/ChartSettings";
import useApi from "@/api/useApi";
import {useEffect, useMemo} from "react";

type INowBarSettingsDto = {
    chanel: number;
    intervalsCategoryOptionsKey: string;
    autoupdate: IAutoupdate;
    showIntervals?: [number, number] | "full";
}

type ILastUpdateChartObjectConfigDto = {
    channelsCnt: number,
    defaultSettings: INowBarSettingsDto,
    intervalsOptions: readonly { intervalsCnt: number, key: string, label: string }[],
    columnLabels?: { readonly [intervalsCategoryOptionsKey: string]: string[] }
}

type ILastUpdateChartObjectConfig = {
    channelsCnt: number,
    defaultSettings: INowBarSettings,
    intervalsOptions: readonly { intervalsCnt: number, key: string, label: string }[],
    columnLabels?: { readonly [intervalsCategoryOptionsKey: string]: string[] }
    IntervalsCategoryOptionsKeyToShowIntervals: {
        readonly [intervalsCategoryOptionsKey: string]: [number, number] | undefined
    }
}

const fftSettings: ILastUpdateChartObjectConfigDto = {
    channelsCnt: 1,
    defaultSettings: {
        chanel: 0,
        intervalsCategoryOptionsKey: "16iv",
        autoupdate: {autoupdate: true, timeout: 60},
        showIntervals: "full",
    },
    intervalsOptions: [
        {intervalsCnt: 16, key: "16iv", label: "16 интервалов"},
        {intervalsCnt: 32, key: "32iv", label: "32 интервалов"},
        {intervalsCnt: 64, key: "64iv", label: "64 интервалов"},
        {intervalsCnt: 128, key: "128iv", label: "128 интервалов"},
    ],
    columnLabels: {
        "16iv": [
            "0-1кГц", "1-2кГц", "2-3кГц", "3-4кГц", "4-5кГц", "5-6кГц", "6-7кГц", "7-8кГц",
            "8-9кГц", "9-10кГц", "10-11кГц", "11-12кГц", "12-13кГц", "13-14кГц", "14-15кГц", "15-16кГц",
        ],
        "32iv": [
            '0-1кГц', '1-2кГц', '2-3кГц', '3-4кГц', '4-5кГц', '5-6кГц', '6-7кГц', '7-8кГц',
            '8-9кГц', '9-10кГц', '10-11кГц', '11-12кГц', '12-13кГц', '13-14кГц', '14-15кГц', '15-16кГц',
            '16-17кГц', '17-18кГц', '18-19кГц', '19-20кГц', '20-21кГц', '21-22кГц', '22-23кГц', '23-24кГц',
            '24-25кГц', '25-26кГц', '26-27кГц', '27-28кГц', '28-29кГц', '29-30кГц', '30-31кГц', '31-32кГц'
        ],
        "64iv": [
            '0-1кГц', '1-2кГц', '2-3кГц', '3-4кГц', '4-5кГц', '5-6кГц', '6-7кГц', '7-8кГц',
            '8-9кГц', '9-10кГц', '10-11кГц', '11-12кГц', '12-13кГц', '13-14кГц', '14-15кГц', '15-16кГц',
            '16-17кГц', '17-18кГц', '18-19кГц', '19-20кГц', '20-21кГц', '21-22кГц', '22-23кГц', '23-24кГц',
            '24-25кГц', '25-26кГц', '26-27кГц', '27-28кГц', '28-29кГц', '29-30кГц', '30-31кГц', '31-32кГц',
            '32-33кГц', '33-34кГц', '34-35кГц', '35-36кГц', '36-37кГц', '37-38кГц', '38-39кГц', '39-40кГц',
            '40-41кГц', '41-42кГц', '42-43кГц', '43-44кГц', '44-45кГц', '45-46кГц', '46-47кГц', '47-48кГц',
            '48-49кГц', '49-50кГц', '50-51кГц', '51-52кГц', '52-53кГц', '53-54кГц', '54-55кГц', '55-56кГц',
            '56-57кГц', '57-58кГц', '58-59кГц', '59-60кГц', '60-61кГц', '61-62кГц', '62-63кГц', '63-64кГц'
        ],
        "128iv": [
            '0-1кГц', '1-2кГц', '2-3кГц', '3-4кГц', '4-5кГц', '5-6кГц', '6-7кГц', '7-8кГц',
            '8-9кГц', '9-10кГц', '10-11кГц', '11-12кГц', '12-13кГц', '13-14кГц', '14-15кГц', '15-16кГц',
            '16-17кГц', '17-18кГц', '18-19кГц', '19-20кГц', '20-21кГц', '21-22кГц', '22-23кГц', '23-24кГц',
            '24-25кГц', '25-26кГц', '26-27кГц', '27-28кГц', '28-29кГц', '29-30кГц', '30-31кГц', '31-32кГц',
            '32-33кГц', '33-34кГц', '34-35кГц', '35-36кГц', '36-37кГц', '37-38кГц', '38-39кГц', '39-40кГц',
            '40-41кГц', '41-42кГц', '42-43кГц', '43-44кГц', '44-45кГц', '45-46кГц', '46-47кГц', '47-48кГц',
            '48-49кГц', '49-50кГц', '50-51кГц', '51-52кГц', '52-53кГц', '53-54кГц', '54-55кГц', '55-56кГц',
            '56-57кГц', '57-58кГц', '58-59кГц', '59-60кГц', '60-61кГц', '61-62кГц', '62-63кГц', '63-64кГц',
            '64-65кГц', '65-66кГц', '66-67кГц', '67-68кГц', '68-69кГц', '69-70кГц', '70-71кГц', '71-72кГц',
            '72-73кГц', '73-74кГц', '74-75кГц', '75-76кГц', '76-77кГц', '77-78кГц', '78-79кГц', '79-80кГц',
            '80-81кГц', '81-82кГц', '82-83кГц', '83-84кГц', '84-85кГц', '85-86кГц', '86-87кГц', '87-88кГц',
            '88-89кГц', '89-90кГц', '90-91кГц', '91-92кГц', '92-93кГц', '93-94кГц', '94-95кГц', '95-96кГц',
            '96-97кГц', '97-98кГц', '98-99кГц', '99-100кГц', '100-101кГц', '101-102кГц', '102-103кГц', '103-104кГц',
            '104-105кГц', '105-106кГц', '106-107кГц', '107-108кГц', '108-109кГц', '109-110кГц', '110-111кГц', '111-112кГц',
            '112-113кГц', '113-114кГц', '114-115кГц', '115-116кГц', '116-117кГц', '117-118кГц', '118-119кГц', '119-120кГц',
            '120-121кГц', '121-122кГц', '122-123кГц', '123-124кГц', '124-125кГц', '125-126кГц', '126-127кГц', '127-128кГц'
        ]
    }
}

const fft3chSettings: ILastUpdateChartObjectConfigDto = {
    channelsCnt: 3,
    defaultSettings: {
        chanel: 0,
        intervalsCategoryOptionsKey: "16iv",
        autoupdate: {autoupdate: true, timeout: 60},
        showIntervals: "full",
    },
    intervalsOptions: [
        {intervalsCnt: 16, key: "16iv", label: "16 интервалов"},
        {intervalsCnt: 32, key: "32iv", label: "32 интервалов"},
        {intervalsCnt: 64, key: "64iv", label: "64 интервалов"},
        {intervalsCnt: 128, key: "128iv", label: "128 интервалов"},
    ],
    columnLabels: {
        "16iv": [
            "0-1кГц", "1-2кГц", "2-3кГц", "3-4кГц", "4-5кГц", "5-6кГц", "6-7кГц", "7-8кГц",
            "8-9кГц", "9-10кГц", "10-11кГц", "11-12кГц", "12-13кГц", "13-14кГц", "14-15кГц", "15-16кГц",
        ],
        "32iv": [
            '0-1кГц', '1-2кГц', '2-3кГц', '3-4кГц', '4-5кГц', '5-6кГц', '6-7кГц', '7-8кГц',
            '8-9кГц', '9-10кГц', '10-11кГц', '11-12кГц', '12-13кГц', '13-14кГц', '14-15кГц', '15-16кГц',
            '16-17кГц', '17-18кГц', '18-19кГц', '19-20кГц', '20-21кГц', '21-22кГц', '22-23кГц', '23-24кГц',
            '24-25кГц', '25-26кГц', '26-27кГц', '27-28кГц', '28-29кГц', '29-30кГц', '30-31кГц', '31-32кГц'
        ],
        "64iv": [
            '0-1кГц', '1-2кГц', '2-3кГц', '3-4кГц', '4-5кГц', '5-6кГц', '6-7кГц', '7-8кГц',
            '8-9кГц', '9-10кГц', '10-11кГц', '11-12кГц', '12-13кГц', '13-14кГц', '14-15кГц', '15-16кГц',
            '16-17кГц', '17-18кГц', '18-19кГц', '19-20кГц', '20-21кГц', '21-22кГц', '22-23кГц', '23-24кГц',
            '24-25кГц', '25-26кГц', '26-27кГц', '27-28кГц', '28-29кГц', '29-30кГц', '30-31кГц', '31-32кГц',
            '32-33кГц', '33-34кГц', '34-35кГц', '35-36кГц', '36-37кГц', '37-38кГц', '38-39кГц', '39-40кГц',
            '40-41кГц', '41-42кГц', '42-43кГц', '43-44кГц', '44-45кГц', '45-46кГц', '46-47кГц', '47-48кГц',
            '48-49кГц', '49-50кГц', '50-51кГц', '51-52кГц', '52-53кГц', '53-54кГц', '54-55кГц', '55-56кГц',
            '56-57кГц', '57-58кГц', '58-59кГц', '59-60кГц', '60-61кГц', '61-62кГц', '62-63кГц', '63-64кГц'
        ],
        "128iv": [
            '0-1кГц', '1-2кГц', '2-3кГц', '3-4кГц', '4-5кГц', '5-6кГц', '6-7кГц', '7-8кГц',
            '8-9кГц', '9-10кГц', '10-11кГц', '11-12кГц', '12-13кГц', '13-14кГц', '14-15кГц', '15-16кГц',
            '16-17кГц', '17-18кГц', '18-19кГц', '19-20кГц', '20-21кГц', '21-22кГц', '22-23кГц', '23-24кГц',
            '24-25кГц', '25-26кГц', '26-27кГц', '27-28кГц', '28-29кГц', '29-30кГц', '30-31кГц', '31-32кГц',
            '32-33кГц', '33-34кГц', '34-35кГц', '35-36кГц', '36-37кГц', '37-38кГц', '38-39кГц', '39-40кГц',
            '40-41кГц', '41-42кГц', '42-43кГц', '43-44кГц', '44-45кГц', '45-46кГц', '46-47кГц', '47-48кГц',
            '48-49кГц', '49-50кГц', '50-51кГц', '51-52кГц', '52-53кГц', '53-54кГц', '54-55кГц', '55-56кГц',
            '56-57кГц', '57-58кГц', '58-59кГц', '59-60кГц', '60-61кГц', '61-62кГц', '62-63кГц', '63-64кГц',
            '64-65кГц', '65-66кГц', '66-67кГц', '67-68кГц', '68-69кГц', '69-70кГц', '70-71кГц', '71-72кГц',
            '72-73кГц', '73-74кГц', '74-75кГц', '75-76кГц', '76-77кГц', '77-78кГц', '78-79кГц', '79-80кГц',
            '80-81кГц', '81-82кГц', '82-83кГц', '83-84кГц', '84-85кГц', '85-86кГц', '86-87кГц', '87-88кГц',
            '88-89кГц', '89-90кГц', '90-91кГц', '91-92кГц', '92-93кГц', '93-94кГц', '94-95кГц', '95-96кГц',
            '96-97кГц', '97-98кГц', '98-99кГц', '99-100кГц', '100-101кГц', '101-102кГц', '102-103кГц', '103-104кГц',
            '104-105кГц', '105-106кГц', '106-107кГц', '107-108кГц', '108-109кГц', '109-110кГц', '110-111кГц', '111-112кГц',
            '112-113кГц', '113-114кГц', '114-115кГц', '115-116кГц', '116-117кГц', '117-118кГц', '118-119кГц', '119-120кГц',
            '120-121кГц', '121-122кГц', '122-123кГц', '123-124кГц', '124-125кГц', '125-126кГц', '126-127кГц', '127-128кГц'
        ]
    }
}

const Checker3chSettings: ILastUpdateChartObjectConfigDto = {
    channelsCnt: 3,
    defaultSettings: {
        chanel: 0,
        intervalsCategoryOptionsKey: "signalRms",
        autoupdate: {autoupdate: true, timeout: 60},
        showIntervals: undefined,
    },
    intervalsOptions: [
        {intervalsCnt: 1, key: "signalRms", label: "signalRms"},
        {intervalsCnt: 40, key: "intervalRms", label: "intervalRms"},
        {intervalsCnt: 41, key: "intervalQuantile", label: "intervalQuantile"},
    ]
}

const CheckerSettings: ILastUpdateChartObjectConfigDto = {
    channelsCnt: 1,
    defaultSettings: {
        chanel: 0,
        intervalsCategoryOptionsKey: "signalRms",
        autoupdate: {autoupdate: true, timeout: 60},
        showIntervals: undefined,
    },
    intervalsOptions: [
        {intervalsCnt: 1, key: "signalRms", label: "signalRms"},
        {intervalsCnt: 40, key: "intervalRms", label: "intervalRms"},
        {intervalsCnt: 41, key: "intervalQuantile", label: "intervalQuantile"},
    ]
}

const WaveletSettings: ILastUpdateChartObjectConfigDto = {
    channelsCnt: 1,
    defaultSettings: {
        chanel: 0,
        intervalsCategoryOptionsKey: "signalRms",
        autoupdate: {autoupdate: true, timeout: 60},
        showIntervals: undefined,
    },
    intervalsOptions: [
        {intervalsCnt: 7, key: "signalRms", label: "7 интервалов"}
    ],
    columnLabels: {
        "signalRms": [
            'СКЗ a7',
            'СКЗ d7',
            'СКЗ d6',
            'СКЗ d5',
            'СКЗ d4',
            'СКЗ d3',
            'СКЗ d2',
            'СКЗ d1',
        ]
    }
}

export const convertNowBarSettingsDto = (dto: ILastUpdateChartObjectConfigDto): ILastUpdateChartObjectConfig => {
    const showIntervals = dto.defaultSettings.showIntervals;
    const IntervalsCategoryOptionsKeyToShowIntervals = {} as { [key: string]: [number, number] | undefined }
    for (let index = 0; index < dto.intervalsOptions.length; index++) {
        const elem = dto.intervalsOptions[index];
        console.log(elem)
        IntervalsCategoryOptionsKeyToShowIntervals[elem.key] = showIntervals == "full" ? [0, elem.intervalsCnt] : showIntervals;
    }
    return {
        ...dto,
        defaultSettings: {
            ...dto.defaultSettings,
            showIntervals: IntervalsCategoryOptionsKeyToShowIntervals[dto.defaultSettings.intervalsCategoryOptionsKey]
        },
        IntervalsCategoryOptionsKeyToShowIntervals: IntervalsCategoryOptionsKeyToShowIntervals
    };
}

export const LastUpdateChartObjectConfigsDict = {
    "_fft": convertNowBarSettingsDto(fftSettings),
    "_fft-3ch": convertNowBarSettingsDto(fft3chSettings),
    "fft": convertNowBarSettingsDto(CheckerSettings),
    "Checker-3ch": convertNowBarSettingsDto(Checker3chSettings),
    "wavelet": convertNowBarSettingsDto(WaveletSettings)
} as { [key: string]: ILastUpdateChartObjectConfig };


function capitalize(val: string) {
    return String(val).charAt(0).toUpperCase() + String(val).slice(1);
}

export const useNowBarSettings = (typeName?: string) => {
    // Always call hooks unconditionally
    const capitalizedTypeName = typeName ? capitalize(typeName) : undefined;

    const params = useMemo(() =>
            capitalizedTypeName
                ? new Map<string, string>([["typeName", capitalizedTypeName]])
                : undefined,
        [capitalizedTypeName]
    );

    const api = useApi<ILastUpdateChartObjectConfigDto>(
        capitalizedTypeName ? 'api/config' : '',
        'GET',
        'json',
        params,
        null,
        {BACK_API_SITE: "https://localhost:3000/"}
    );

    useEffect(() => {
        if (capitalizedTypeName) {
            api.execute();
        }

        return () => {
            api.cancel();
        };
    }, [capitalizedTypeName, api.execute]);

    return {...api, data: api.data && convertNowBarSettingsDto(api.data)};
}