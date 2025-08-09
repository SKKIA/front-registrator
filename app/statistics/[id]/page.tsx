'use client'

import {Typography} from "@/shared/ui/typography";
import {ObjectSelectWithStatisticsLink} from "@/features/ObjectSelect/ObjectSelectWithStatisticsLink";
import React, {useEffect, useState} from "react";
import {objectsStore} from "@/stores";
import {redirect, useParams, useRouter} from "next/navigation";
import {AUTHORIZATION_SITE, STATISTICS_SITE} from "@/config/links";
import {FullObjectInfoCard} from "@/entities/ObjectInfoCards";
import {IObject} from "@/types/registrator/Object";
import {ObjectStateForm} from "@/entities/ObjectStateForm/ObjectStateForm";
import {get_checker_state} from "@/api/object_state";
import useObjects from "@/helpers/hooks/useObject";
import {getApi} from "@/api";
import {Chart} from "@/app/statistics/[id]/widgets/Chart";
import { ObjectSelect } from "@/features/ObjectSelect/ObjectSelect";


export type ChartLite = {
    id: string;
    name: string,
    type: "LINEAR" | "BAR" | "PIE" | "AREA" | "SCATTER" | "",
    settings: {
        channel: number[],
        interval: number,
    }
}

export default function Page() {
    const router = useRouter();
    const urlParams = useParams()
    const objectId = urlParams.id as string;

    const [isLoadingObjects, toLogin1, objectIds] = useObjects();
    const [toStatisticsId, setToStatisticsId] = useState<string>();
    const [toLogin, setToLogin] = useState(false);
    const [object, setObject] = useState<IObject>();
    const [objectState, setObjectState] = useState<string>();
    const [isLoadingCharts, setIsLoadingCharts] = useState(true);
    const [charts, setCharts] = useState<ChartLite[]>([]);

    useEffect(() => {
        loadObject();
        loadState();
        loadCharts();
    }, [objectIds])

    const loadCharts = async () => {
        setIsLoadingCharts(true);
        const res = await getApi<ChartLite[]>(
            `user_charts/${objectId}`
        );
        if (res.status === "ok") {
            setCharts(res.data!)
        } else {
            console.log("user_charts error: " + res.message)
        }
        setIsLoadingCharts(false);
    }

    const loadObject = async () => {
        const res = await objectsStore.loadObject(objectId);
        if (res == "unlogin") {
            setToLogin(true);
            return
        }
        setObject(objectsStore.objects.find(t => t.id == objectId)?.data);
    }

    const loadState = async () => {
        const res = await get_checker_state(objectId);
        if (res.status == "unlogin") {
            setToLogin(true);
            return
        }
        setObjectState(res.state);
    }
    const updateState = async (newSate: string) => {
        // TODO
    }

    if (toLogin || toLogin1) return redirect(AUTHORIZATION_SITE)
    if (toStatisticsId) return  redirect(`${STATISTICS_SITE}/${toStatisticsId}`)
    if (isLoadingObjects || objectIds.length === 0) return "loading objects";
    return (
        <main className="flex flex-col w-full px-5 md:px-[100px]">
            <section className={"top-section flex flex-wrap flex-row justify-between items-start py-12"}>
                <div className="flex flex-col w-max">
                    <div className="text-center sm:text-left flex items-center gap-4">
                        <Typography size="h1">Данные</Typography>
                        <button
                            onClick={() => router.push('/statistics/settings')}
                            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm"
                            title="Настройки графиков"
                        >
                            ⚙️ Настройки
                        </button>
                    </div>
                    <div className="mt-14 max-w-[310px]">
                        <ObjectSelect
                            objects={objectIds}
                            onSelect={o =>setToStatisticsId(o)}
                            defaultObjectId={objectId}
                        />
                    </div>
                    {objectState && <ObjectStateForm
                        state={objectState}
                        ObjectStateFormSubmit={updateState}
                    />}
                </div>
                <div>
                    {object && <FullObjectInfoCard object={object}/>}
                </div>
            </section>
            {isLoadingCharts ? (
                <div className="flex flex-col items-center justify-center py-12 bg-white rounded-lg shadow-sm border border-gray-200">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                    <Typography size="p" className="mt-4 text-gray-600">
                        Загрузка графиков...
                    </Typography>
                </div>
            ) : charts.length > 0 ? (
                <div className="grid grid-cols-1 gap-6">
                    {charts.map(chart => (
                        <div key={chart.id} className="bg-white rounded-xl shadow-sm p-4 border border-gray-200">
                            <Chart chart={chart} objectId={objectId} />
                        </div>
                    ))}
                </div>
            ) : (
                <div className="bg-white rounded-lg shadow-sm p-8 text-center border border-gray-200">
                    <Typography size="h1" className="text-gray-500">
                        Нет доступных графиков для отображения
                    </Typography>
                </div>
            )}
        </main>
    )
}

