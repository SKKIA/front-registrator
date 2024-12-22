'use client'
import {IColumn, LineChart} from "../../shared/ui/chart";
import {Meta, StoryObj} from "@storybook/react";

const meta = {
	title: "Example/Chart/LineChart",
	component: LineChart
} satisfies Meta<typeof LineChart>;

export default meta;

type Story = StoryObj<typeof meta>;

const data: IColumn[] = [
	{
		name: 'Page A',
		values: {
			uv: 4000,
			pv: 2400,
			amt: 2400,
		},
	},
	{
		name: 'Page B',
		values: {
			uv: 3000,
			pv: 1398,
			amt: 2210,
		}
	},
	{
		name: 'Page C',
		values: {
			uv: 2000,
			pv: 9800,
			amt: 2290,
		}
	},
	{
		name: 'Page D',
		values: {
			uv: 2780,
			pv: 3908,
			amt: 2000,
		}
	},
	{
		name: 'Page E',
		values: {
			uv: 1890,
			pv: 4800,
			amt: 2181,
		}
	},
	{
		name: 'Page F',
		values: {
			uv: 2390,
			pv: 3800,
			amt: 2500,
		}
	},
	{
		name: 'Page G',
		values: {
			uv: 3490,
			pv: 4300,
			amt: 2100,
		}
	},
];

// export const BarChartStory: Story = {
// 	name: "Default",
// 	args: {data: data, items: [{key: 'uv', color: 'orange'}, {key: 'pv'}], size: {width: '60%', height: 300}}
// };
// const getBigData = () => {
// 	let data: IColumn[] = [];
// 	for (let i = 0; i < 1000; i++) {
// 		data.push(
// 			{
// 				name: i.toString(),
// 				values: {
// 					uv: i + Math.random() * 30,
// 				}
// 			},
// 		)
// 	}
// 	return data;
// }
// export const BigDataChartStory: Story = {
// 	name: "BigData",
// 	args: {data: getBigData(), items: [{key: 'uv', color: 'orange', dot: false}], size: {width: '60%', height: 300}}
// };
//
//
// export const StyledBarChartStory: Story = {
// 	name: "Styled",
// 	args: {
// 		data: data,
// 		items: [{
// 			key: 'uv', color: 'orange',
// 			dot: {
// 				stroke: "green",
// 				strokeWidth: 2
// 			}
// 		},
// 			{key: 'pv'}
// 		],
// 		size: {width: '60%', height: 300}
// 	}
// };
//todo fix no build