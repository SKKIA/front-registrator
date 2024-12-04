'use client'
import {Bar, BarChart as LibBarChart, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis} from 'recharts';
import React from "react";
import {IColumn, IColumnsConfig} from "@/shared/ui/chart/types";
import {ContentType} from "recharts/types/component/Tooltip";
import {ImplicitLabelType} from "recharts/types/component/Label";
import {NameType, ValueType} from "recharts/types/component/DefaultTooltipContent";

export type IBarChartProps<TValue extends ValueType, TName extends NameType> = {
	data: IColumn[];
	config: IColumnsConfig[];
	containerClass?: string;
	size?: {
		width?: string | number;
		height?: string | number;
	}
	margin?: {}
	LegendEnabled?: boolean;
	customTooltip?: ContentType<TValue, TName>
	bar_label?: ImplicitLabelType
}

export function BarChart(
	{
		data, config, size,
		margin = {
			top: 20,
			right: 30,
			left: 20,
			bottom: 5,
		},
		LegendEnabled,
		customTooltip,
		bar_label
	}: IBarChartProps<string, number>
) {
	return (
		<ResponsiveContainer width={size?.width} height={size?.height}>
			<LibBarChart
				data={data}
				margin={margin}
			>

				<XAxis dataKey="name"/>
				<YAxis/>
				<Tooltip {...customTooltip} />
				{LegendEnabled && <Legend/>}
				{config.map((item) => {
					return <Bar name={item.name} key={item.key}
											dataKey={`values.${item.key}`}
											stackId={'main'}
											fill={item.color || "#000"}
											label={bar_label}
											isAnimationActive={data.length <= 256}
					/>
				})}
			</LibBarChart>
		</ResponsiveContainer>
	);
}