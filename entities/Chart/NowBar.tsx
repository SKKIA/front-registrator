'use client'
import {BarChart, IColumn, IColumnsConfig} from "@/shared/ui/chart";
import {GlobalColorsConfig} from "@/config/colors";
import React, {useEffect, useState} from "react";
import {Props} from "recharts/types/component/Label";
import {ContentType} from "recharts/types/component/Tooltip";

const barLabel = (props: Props) => {
	const value = props.value as number;
	const width = props.width as number;
	const height = props.height as number;
	if ((props.value as number) == 0 || height < 50) return <></>
	return (
		<text x={width / 2 + (props.x as number)} y={height / 2 + (props.y as number)}
					style={{WebkitWritingMode: "vertical-lr", dominantBaseline: "middle", textAnchor: "middle"}}
					fontSize={14} fill="white">
			{value.toFixed(2)}
		</text>
	)
}

type INowBarProps = {
	readonly data: number[];
	readonly measurementUnit: string;
	readonly columnLabels?: string[];
}

function useData(data: number[], columnLabels?: string[]): [IColumn[], IColumnsConfig[]] {
	const [dataState, setDataState] = useState<IColumn[]>([]);
	const [itemState, setItemState] = useState<IColumnsConfig[]>([]);

	useEffect(() => {
		let _data: IColumn[] = [];
		let _config: IColumnsConfig[] = [{key: "data", name: "Потребление", color: GlobalColorsConfig["chat:main"]}];

		for (let i = 0; i < data.length; i++) {
			const bar = {} as { [keys: string]: number }
			bar["data"] = data[i];
			if (columnLabels) {
				_data.push({name: columnLabels[i], values: bar})
			} else {
				_data.push({name: `${i + 1} интервал`, values: bar})
			}
		}

		setDataState(_data);
		setItemState(_config);
	}, [data]);

	return [dataState, itemState];
}

export function NowBar({data, measurementUnit, columnLabels}: INowBarProps) {

	const [dataColumn, config] = useData(data, columnLabels);

	const CustomTooltip: ContentType<string, number> = ({active, payload, label}) => {
		if (active && payload && payload.length && payload[0].value) {
			return (
				<div className="custom-tooltip w-max h-max bg-gray-50 border border-main p-3">
					<p className="text-main">{payload[0].payload.name}</p>
					<p className="font-light">{`${parseInt(payload[0].value).toFixed(4)} ${measurementUnit}`}</p>
				</div>
			);
		}
		return null;
	};

	return (
		<BarChart data={dataColumn} config={config} size={{width: '100%', height: 450}}
							customTooltip={CustomTooltip}
							bar_label={barLabel}
		/>
	);
}