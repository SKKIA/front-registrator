'use client'
import {Bar, BarChart as LibBarChart, Legend, ResponsiveContainer, Tooltip, TooltipProps, XAxis, YAxis} from 'recharts';
import React from "react";
import {IColumn, IColumnsConfig} from "@/shared/ui/chart/types";
import {ImplicitLabelType} from "recharts/types/component/Label";

export type IBarChartProps = {
	data: IColumn[];
	config: IColumnsConfig[];
	containerClass?: string;
	size?: {
		width?: string | number;
		height?: string | number;
	}
	margin?: {}
	LegendEnabled?: boolean;
	CustomTooltip?: (props: TooltipProps<number, string>) => React.ReactNode;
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
		CustomTooltip,
		bar_label
	}: IBarChartProps
) {
	return (
		<ResponsiveContainer width={size?.width} height={size?.height}>
			<LibBarChart
				data={data}
				margin={margin}
			>
				<XAxis dataKey="name"/>
				<YAxis/>
				<Tooltip content={CustomTooltip && <CustomTooltip/>}/>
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