import useApi from "@/api/useApi";
import {useEffect} from "react";
import {ChartSettings} from "@/types/ChartSettings/ChartSettings";



export default function useUserChartSettings() {
    const api = useApi<ChartSettings>(
        'statistics-settings/user/configurations',
        'GET',
        'json',
        undefined,
    );

    useEffect(() => {
        api.execute();
        return api.cancel
    }, []);

    return api;
}