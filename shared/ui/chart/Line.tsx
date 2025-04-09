'use client'
import React, {useLayoutEffect, useRef} from "react";
import * as am5 from "@amcharts/amcharts5";
import * as am5xy from "@amcharts/amcharts5/xy";
import am5themes_Animated from "@amcharts/amcharts5/themes/Animated";
import {ILineDataItem} from "@/shared/ui/chart/types";
import {GlobalColorsConfig} from "@/config/colors";
import {formatMeasurement} from "@/helpers/formatMeasurement";


export type ILineChartProps = {
	data: ILineDataItem[];
	size?: {
		width?: string | number;
		height?: string | number;
	};
	animation?: boolean;
	measurementUnit?: string;
};

export function LineChart(
	{
		data,
		size,
		animation = true,
		measurementUnit
	}: ILineChartProps
) {
	const chartRef = useRef<HTMLDivElement>(null);

	useLayoutEffect(() => {
		const root = am5.Root.new(chartRef.current!);

		root.setThemes([am5themes_Animated.new(root)]);
		root.dateFormatter.set("dateFormat", "yyyy-MM-dd HH:mm:ss");

		const chart = root.container.children.push(
			am5xy.XYChart.new(root, {
				panX: false,
				panY: false,
				wheelX: 'panX',
				wheelY: 'zoomX',
				layout: root.verticalLayout,
			})
		);

		const xAxis = chart.xAxes.push(
			am5xy.DateAxis.new(root, {
				min: data.at(0) ? data.at(0)!.utsDate : 0,
				max: data.at(-1) ? data.at(-1)!.utsDate : 0,
				baseInterval: {
					timeUnit: 'second',
					count: 5,
				},
				renderer: am5xy.AxisRendererX.new(root, {}),
				tooltip: am5.Tooltip.new(root, {}),
			})
		);

		const yAxis = chart.yAxes.push(
			am5xy.ValueAxis.new(root, {
				renderer: am5xy.AxisRendererY.new(root, {}),
			})
		);

		const cursor = chart.set(
			'cursor',
			am5xy.XYCursor.new(root, {
				behavior: 'none',
			})
		);
		cursor.lineY.set('visible', false);

		// Add scrollbar
		// https://www.amcharts.com/docs/v5/charts/xy-chart/scrollbars/
		chart.set(
			'scrollbarX',
			am5.Scrollbar.new(root, {
				orientation: 'horizontal',
			})
		)


		const series = chart.series.push(
			am5xy.LineSeries.new(root, {
				name: "main",
				xAxis: xAxis,
				yAxis: yAxis,
				valueXField: "utsDate",
				valueYField: `value`,
				stroke: am5.color(GlobalColorsConfig["chat:main"]),
				tooltip: am5.Tooltip.new(root, {}),
			})
		);

		series.get("tooltip")!.label.adapters.add("text", function () {
			const tooltipDataItem = series.get("tooltipDataItem");
			const strValue = measurementUnit
				? formatMeasurement(tooltipDataItem?.get("valueY")!, measurementUnit)
				: tooltipDataItem?.get("valueY");
			return `[bold]{valueX.formatDate()}[/]\n${strValue}`
		});

		if (animation) {
			series.appear(1000);
		}

		xAxis.data.setAll(data);
		series.data.setAll(data)

		return () => {
			root.dispose();
		};
	}, [data, animation]);

	return <div ref={chartRef} style={{width: size?.width, height: size?.height}}/>;
}