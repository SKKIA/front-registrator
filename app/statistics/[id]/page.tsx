'use client'

import {Typography} from "@/shared/ui/typography";
import {ObjectSelectWithStatisticsLink} from "@/features/ObjectSelect/ObjectSelectWithStatisticsLink";
import React, {useEffect, useState} from "react";
import {objectsStore} from "@/stores";
import {redirect, useParams} from "next/navigation";
import {AUTHORIZATION_SITE} from "@/config/links";
import {FullObjectInfoCard} from "@/entities/ObjectInfoCards";
import {IObject} from "@/types/registrator/Object";
import {ObjectStateForm} from "@/entities/ObjectStateForm/ObjectStateForm";
import {get_checker_state} from "@/api/object_state";
import useObjects from "@/helpers/hooks/useObject";
import {getApi} from "@/api";
import {Chart} from "@/app/statistics/[id]/widgets/Chart";


export type ChartLite = {
    id: string;
    name: string,
    type: "LINEAR" | "",
    settings: {
        channel: number[],
        interval: number,
    }
}

export default function Page() {

    const urlParams = useParams()
    const objectId = urlParams.id as string;

    const [isLoadingObjects, toLogin1, objectIds] = useObjects();
    const [toLogin, setToLogin] = useState(false);
    const [object, setObject] = useState<IObject>();
    const [objectState, setObjectState] = useState<string>();
    const [charts, setCharts] = useState<ChartLite[]>([]);

    useEffect(() => {
        loadObject();
        loadState();
        loadCharts();
    }, [objectIds])

    const loadCharts = async () => {
        const res = await getApi<ChartLite[]>(
            `user_charts/${objectId}`
        );
        if (res.status === "ok") {
            setCharts(res.data!)
        } else {
            console.log("user_charts error: " + res.message)
        }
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
    if (isLoadingObjects || objectIds.length === 0) return "loading objects";
    return (
        <main className="flex flex-col w-full">
            <section className={"top-section flex flex-wrap flex-row justify-between items-start border-b " +
                "border-main/30 py-12 px-5 md:px-[100px]"}>
                <div className="flex flex-col w-max">
                    <div className="text-center sm:text-left">
                        <Typography size="h1">Данные</Typography>
                    </div>
                    <div className="mt-14 max-w-[310px]">
                        <ObjectSelectWithStatisticsLink
                            objects={objectIds}
                            onSelect={() => void 0}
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
            <div className="charts flex flex-col w-full px-5 sm:px-12 md:px-[100px]">
                {charts.length > 0 ? charts.map(chart =>
                    <Chart chart={chart} objectId={objectId} key={chart.id}/>
                ) : <Typography size="h1">Грузим графики - обычно это долго</Typography>}
            </div>
        </main>
    )
}

