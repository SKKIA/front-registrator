import React, {useEffect, useLayoutEffect, useRef} from "react";
import * as am5 from "@amcharts/amcharts5";
import * as am5xy from "@amcharts/amcharts5/xy";
import am5themes_Animated from "@amcharts/amcharts5/themes/Animated";
import {ILineDataItem} from "@/shared/ui/chart/types";
import {GlobalColorsConfig} from "@/config/colors";
import {formatMeasurement} from "@/helpers/formatMeasurement";

type IStatisticsLineProps = {
	inputData: ILineDataItem[];
	readonly measurementUnit?: string;
}

const StatisticsLine = ({inputData, measurementUnit}: IStatisticsLineProps) => {
	const containerRef = useRef<HTMLDivElement>(null);
	const rootRef = useRef<am5.Root | null>(null);
	const seriesRef = useRef<am5xy.LineSeries | null>(null);
	const xAxisRef = useRef<am5xy.DateAxis<am5xy.AxisRenderer> | null>(null);
	const measurementRef = useRef<string | undefined>(measurementUnit);

	useEffect(() => {
		measurementRef.current = measurementUnit;
	}, [measurementUnit]);

	useLayoutEffect(() => {
		if (!containerRef.current) {
			return;
		}

		const root = am5.Root.new(containerRef.current);
		rootRef.current = root;

		root.setThemes([am5themes_Animated.new(root)]);
		root.dateFormatter.setAll({
			dateFormat: "yyyy-MM-dd HH:mm:ss",
			intlLocales: "ru-RU"
		});

		const chart = root.container.children.push(
			am5xy.XYChart.new(root, {
				panX: true,
				panY: false,
				wheelX: "panX",
				wheelY: "zoomX",
				layout: root.verticalLayout
			})
		);

		const xRenderer = am5xy.AxisRendererX.new(root, {
			minGridDistance: 60
		});
		xRenderer.grid.template.setAll({
			strokeOpacity: 0.1
		});
		const xAxis = chart.xAxes.push(
			am5xy.DateAxis.new(root, {
				baseInterval: {timeUnit: "minute", count: 1},
				renderer: xRenderer,
				tooltip: am5.Tooltip.new(root, {
					pointerOrientation: "horizontal"
				})
			})
		);
		xAxisRef.current = xAxis;

		const yRenderer = am5xy.AxisRendererY.new(root, {
			minGridDistance: 40
		});
		yRenderer.grid.template.setAll({
			strokeOpacity: 0.1
		});
		const yAxis = chart.yAxes.push(
			am5xy.ValueAxis.new(root, {
				renderer: yRenderer
			})
		);

		const series = chart.series.push(
			am5xy.LineSeries.new(root, {
				name: "main",
				xAxis,
				yAxis,
				valueXField: "utsDate",
				valueYField: "value",
				stroke: am5.color(GlobalColorsConfig["chat:main"]),
				tooltip: am5.Tooltip.new(root, {})
			})
		);
		series.strokes.template.setAll({
			strokeWidth: 2
		});
		series.fills.template.setAll({
			visible: true,
			fillOpacity: 0.08,
			fill: am5.color(GlobalColorsConfig["chat:main"])
		});
		series.set("calculateAggregates", true);
		seriesRef.current = series;

		const tooltip = series.get("tooltip");
		if (tooltip) {
			tooltip.label.adapters.add("text", () => {
				const dataItem = series.get("tooltipDataItem");
				if (!dataItem) {
					return "";
				}
				const value = dataItem.get("valueY");
				if (value === undefined || value === null) {
					return "";
				}
				const formattedValue = measurementRef.current
					? formatMeasurement(value, measurementRef.current)
					: value.toString();
				return `[bold]{valueX.formatDate()}[/]\n${formattedValue}`;
			});
		}

		const cursor = chart.set(
			"cursor",
			am5xy.XYCursor.new(root, {
				behavior: "none"
			})
		);
		cursor.lineY.set("visible", false);

		chart.set(
			"scrollbarX",
			am5.Scrollbar.new(root, {
				orientation: "horizontal"
			})
		);

		chart.appear(600, 100);
		series.appear(600);

		return () => {
			seriesRef.current = null;
			xAxisRef.current = null;
			rootRef.current = null;
			root.dispose();
		};
	}, []);

	useEffect(() => {
		const root = rootRef.current;
		const series = seriesRef.current;
		const xAxis = xAxisRef.current;
		if (!root || !series || !xAxis) {
			return;
		}

		const sortedData = [...inputData].sort((a, b) => a.utsDate - b.utsDate);
		xAxis.data.setAll(sortedData);
		series.data.setAll(sortedData);

		if (sortedData.length > 1) {
			const first = sortedData[0].utsDate;
			const last = sortedData[sortedData.length - 1].utsDate;
			xAxis.zoomToValues(first, last);
		}
	}, [inputData]);

	return (
		<div
			ref={containerRef}
			style={{width: "100%", height: 400, marginBottom: 30}}
		/>
	);
};

export default StatisticsLine;