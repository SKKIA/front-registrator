'use client'

import React, {SVGProps} from 'react';
import {Cell, Pie, PieChart} from 'recharts';


const SimpleBagelChart = ({data, centerText, textStyle}: {
	data: { name: string, value: number, color: string }[],
	centerText?: string | undefined;
	textStyle?: SVGProps<SVGTextElement> | undefined;
}) => {
	return (
		<PieChart width={200} height={200} syncId = "">
			<Pie data={data} dataKey="value" cx="50%" cy="50%" innerRadius={80} outerRadius={100} fill="#8884d8">
				{data.map((entry, index) => (
					<Cell key={`cell-${index}`} fill={entry.color} id={`cell-${index}`}/>
				))}
			</Pie>
			<text x="50%" y="60%" textAnchor="middle" id={"text_center"} {...textStyle}>{centerText}</text>
		</PieChart>
	);
}
export default SimpleBagelChart;