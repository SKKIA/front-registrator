import DatePicker from "react-datepicker";
import './DataRange.css'
import React, {useState} from "react";
import Image from "next/image";

type IDataRangeProps = {
	setRange: (e: [Date | undefined, Date | undefined]) => void
	defaultValue: [Date | undefined, Date | undefined]
}

export function DataRange({setRange, defaultValue}: IDataRangeProps) {

	const [dateRange, setDateRange] = useState<[Date | undefined, Date | undefined]>(defaultValue);
	const [startDate, endDate] = dateRange;

	const setStartDate = (date: Date | null) => {
		const range = [date, dateRange[1]] as [Date | undefined, Date | undefined]
		setDateRange(range);
		setRange(range);
	}
	const setEndDate = (date: Date | null) => {
		const range = [dateRange[0], date] as [Date | undefined, Date | undefined]
		setDateRange(range);
		setRange(range);
	}

	return (
		<div className="DataRange flex w-max flex-wrap justify-between items-center border rounded-lg border-gray-300 px-1 h-8 bg-gray-50">
			<DatePicker
				selected={startDate}
				onChange={(date) => setStartDate(date)}
				selectsStart
				startDate={startDate}
				endDate={endDate}
				placeholderText="Start Date"
				className="w-[120px] h-full text-center bg-gray-50 hover:bg-gray-100"
			/>
			→
			<DatePicker
				selected={endDate}
				onChange={(date) => setEndDate(date)}
				selectsEnd
				startDate={startDate}
				endDate={endDate}
				minDate={startDate}
				placeholderText="End Date"
				className="w-[120px] h-full text-center bg-gray-50 hover:bg-gray-100"
			/>
			<Image
				width={18}
				height={18}
				src="/icons/calendar.svg"
				alt="calendar"
			/>
		</div>
	);
}