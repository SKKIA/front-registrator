'use client'
import {NowBarSettings} from "@/features/ChartSettings/NowBarSettings";
import {LastUpdateChartObjectConfigsDict, useNowBarSettings} from "@/config/NowBarSettings";
import {objectsStore} from "@/stores";
import {Typography} from "@/shared/ui/typography";
import {INowBarSettings} from "@/types/ChartSettings/ChartSettings";
import React, {useEffect, useState} from "react";
import {NowBar} from "@/entities/Chart";
import {GetLastUpdateDataApi} from "@/api/lastUpdateChartData";
import ErrorMessage from "@/shared/message/error";
import useInterval from "@/shared/useHook/useInterval";

export default function LastUpdateChart({objectId}: { objectId: string }) {
    // All hooks called unconditionally at the top
    const object = objectsStore.objects.find((object) => object.id === objectId);
    const config = useNowBarSettings(object?.data?.type);

    // Safely initialize settings
    const defaultSettings = object?.data
        ? LastUpdateChartObjectConfigsDict[object.data.type]?.defaultSettings
        : undefined;
    const [settings, setSettings] = useState<INowBarSettings | undefined>(defaultSettings);
    const [columnsData, setColumnsData] = useState<number[]>([]);
    const [errorMessage, setErrorMessage] = useState<string>();

    // Initialize settings on mount
    useEffect(() => {
        if (object?.data && !settings) {
            const newSettings = LastUpdateChartObjectConfigsDict[object.data.type]?.defaultSettings;
            setSettings(newSettings);
        }
    }, [object, settings]);

    // Auto-update interval
    const stopIntervalAutoupdate = useInterval(
        () => settings && loadData(settings),
        settings && settings.autoupdate.timeout * 1000
    );

    const loadData = async (_settings: INowBarSettings) => {
        if (!object?.data) return;

        const res = await GetLastUpdateDataApi(
            object.data,
            _settings.intervalsCategoryOptionsKey,
            _settings.chanel
        );

        if (res.status !== "ok" || !res.data) {
            setErrorMessage(res.message);
            return;
        }

        let data = res.data.map(t => t * object.data!.ratio);
        if (_settings.showIntervals) {
            data = data.slice(_settings.showIntervals[0], _settings.showIntervals[1]);
        }
        setColumnsData(data);
    };

    const updateAutoupdate = (_settings: INowBarSettings) => {
        setErrorMessage(undefined);
        if (!_settings.autoupdate.autoupdate) return;

        if (_settings.autoupdate.timeout < 5) {
            setErrorMessage("Автоматическое обновление не может быть меньше чем в 5 секунд");
        }
    };

    const updateSettings = async (_settings: INowBarSettings) => {
        setSettings(_settings);
        updateAutoupdate(_settings);
        await loadData(_settings);
    };

    // Load initial data
    useEffect(() => {
        if (settings) {
            loadData(settings);
        }
        return () => stopIntervalAutoupdate();
    }, [settings]);

    // Early returns only AFTER all hooks
    if (!object || !object.data) {
        return <Typography size={"h1"}>Объект не загружен - ошибка</Typography>;
    }

    if (!config || config.isLoading) {
        return <Typography size={"h1"}>Загрузка конфигурации...</Typography>;
    }

    if (config.status !== 200) {
        return (
            <Typography size={"h1"}>
                Тип объекта - {object.data.type} - не найден в конфигурации
            </Typography>
        );
    }

    const columnLabels = settings?.intervalsCategoryOptionsKey && settings.showIntervals
        ? LastUpdateChartObjectConfigsDict[object.data.type]?.columnLabels?.[settings.intervalsCategoryOptionsKey]
            .slice(settings.showIntervals[0], settings.showIntervals[1])
        : undefined;

    return (
        <div className={"LastUpdateChart flex flex-col items-center w-full gap-7"}>
            <Typography size={"h2"}>Спектр сигнала с датчика (последнее измерение)</Typography>
            {settings && (
                <NowBarSettings
                    UpdateData={updateSettings}
                    defaultSettings={settings}
                    channelsCnt={LastUpdateChartObjectConfigsDict[object.data.type]?.channelsCnt || 1}
                    intervalsCategoryOptions={
                        LastUpdateChartObjectConfigsDict[object.data.type]?.intervalsOptions.map(t => ({
                            value: t.key,
                            label: t.label
                        })) || []
                    }
                    intervalsCategoryOptionsKeyToShowIntervals={
                        LastUpdateChartObjectConfigsDict[object.data.type]?.IntervalsCategoryOptionsKeyToShowIntervals
                    }
                />
            )}
            {errorMessage && <ErrorMessage text={errorMessage}/>}
            <NowBar
                data={columnsData}
                measurementUnit={object.data.measurementUnit}
                columnLabels={columnLabels}
            />
        </div>
    )
}