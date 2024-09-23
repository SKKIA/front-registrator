'use client'
import {
	Brush,
	CartesianGrid,
	Line,
	LineChart as LibLineChart,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from 'recharts';
import React, {ReactElement} from "react";
import {IColumn} from "@/shared/ui/chart/types";
import {CurveType} from "recharts/types/shape/Curve";
import {ContentType} from "recharts/types/component/Tooltip";
import {NameType, ValueType} from "recharts/types/component/DefaultTooltipContent";

type LineItem = {
	key: string, color?: string,
	dot?: Boolean | Object | ReactElement | Function
	type?: CurveType
}
export type ILineChartProps<TValue extends ValueType, TName extends NameType> = {
	data: IColumn[];
	items: LineItem[];
	containerClass?: string;
	size?: {
		width?: string | number;
		height?: string | number;
	}
	margin?: {}
	brushColor?: string
	animation?: boolean
	needBrush?: boolean;
	needTooltip?: boolean;
	customTooltip?: ContentType<TValue, TName>
}

export function LineChart(
	{
		data, items, size,
		margin = {
			top: 20,
			right: 30,
			left: 20,
			bottom: 5,
		},
		brushColor,
		animation = true,
		needBrush = false,
		needTooltip = false,
		customTooltip
	}: ILineChartProps<string, number>
) {
	return (
		<ResponsiveContainer width={size?.width} height={size?.height}>
			<LibLineChart
				data={data}
				syncId="anyId"
				margin={margin}
			>
				{items.map((item) => {
					return <Line name={item.key} key={item.key} type={item.type ? item.type : "monotone"}
											 dataKey={`values.${item.key}`}
											 stroke={item.color ? item.color : "#000"}
											 dot={item.dot ? item.dot : false}
											 isAnimationActive={animation}
					/>
				})}
				{needTooltip && (customTooltip?<Tooltip content={customTooltip}/>:<Tooltip />)}
				<XAxis dataKey="name"/>
				<CartesianGrid strokeDasharray="3 3"/>
				{needBrush && <Brush dataKey='name' stroke={brushColor} height={30}/>}
				<YAxis/>
			</LibLineChart>
		</ResponsiveContainer>
	);
}