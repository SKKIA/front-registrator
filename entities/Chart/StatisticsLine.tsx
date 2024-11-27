import {IColumn, LineChart} from "@/shared/ui/chart";
import {GlobalColorsConfig} from "@/config/colors";
import {useEffect, useState} from "react";
import DoubleSlider from "@/shared/ui/input/DoubleSlider";
import {ContentType} from "recharts/types/component/Tooltip";


const ToThousand = (big_data: IColumn[]) => {
	if (big_data.length <= 1000) return big_data;

	const inOne = big_data.length / 1000;
	let data: IColumn[] = [];

	let last = -1;
	let sum = 0;
	let name = big_data[0].name
	for (let i = 0; i < big_data.length; i++) {
		sum += (big_data[i].values["main"] as number);
		if (i - last >= inOne) {
			data.push({
				name: name,
				values: {"main": sum / (i - last)}
			});
			sum = 0;
			last = i;
			name = big_data[i].name;
		}
	}
	if (sum != 0) {
		data.push({
			name: name,
			values: {"main": sum / (big_data.length - last)}
		});
	}
	return data;
}

type IStatisticsLineProps = {
	inputData: IColumn[],
	readonly measurementUnit: string;
}

/** Используй имя main */
export function StatisticsLine({inputData, measurementUnit}: IStatisticsLineProps) {
	const [data, setData] = useState(ToThousand(inputData));
	const [DoubleSliderMinMax, setDoubleSliderMinMax] = useState<[number, number]>([0, inputData.length - 1]);
	const [DoubleSliderValue, setDoubleSliderValue] = useState<[number, number]>([0, inputData.length - 1]);

	const onChangeRange = (s: number, e: number) => {
		const newData = ToThousand(inputData.slice(s, e));
		setData(newData);
	}

	useEffect(() => {
		setDoubleSliderValue([0, inputData.length - 1]);
		setDoubleSliderMinMax([0, inputData.length - 1]);
	}, [inputData]);

	useEffect(() => {
		onChangeRange(DoubleSliderValue[0], DoubleSliderValue[1])
	}, [DoubleSliderValue]);


	const CustomTooltip: ContentType<string, number> = ({active, payload, label}) => {
		if (active && payload && payload.length) {
			const nextItem = data.at(data.findIndex(t => t.name == payload[0].payload.name) + 1);
			const nextDate = nextItem ? nextItem.name : payload[0].payload.name;
			return (
				<div className="custom-tooltip w-max h-max bg-gray-50 border border-main p-3">
					<p
						className="text-main">{`${payload[0].payload.name} - ${nextDate}`}</p>
					<p className="font-light">{`${payload[0].value} ${measurementUnit}`}</p>
				</div>
			);
		}
		return null;
	};

	return (
		<div style={{margin: "10px", width: "100%"}}>
			<div style={{width: "100%", padding: "0 50px"}}>
				<DoubleSlider
					min={DoubleSliderMinMax[0]} max={DoubleSliderMinMax[1]} step={1}
					onChange={e => setDoubleSliderValue([e.minValue, e.maxValue])}/>
			</div>
			<LineChart
				needTooltip
				customTooltip={CustomTooltip}
				data={data}
				size={{width: '100%', height: 500}}
				items={[{key: "main", color: GlobalColorsConfig["chat:main"], type: "linear"}]}
				animation={true}
			/>
		</div>
	);
}