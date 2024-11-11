import React, { useState, useRef, useEffect } from 'react';
import './DoubleSlider.css'; // Your own styling

type DoubleSliderProps = {
	min: number;
	max: number;
	step?: number;
	onChange: (values: { minValue: number; maxValue: number }) => void;
};

const DoubleSlider: React.FC<DoubleSliderProps> = ({ min, max, step = 1, onChange }) => {

	useEffect(() => {
		setMinValue(min);
		setMaxValue(max);
	}, [min, max]);

	const [minValue, setMinValue] = useState(min);
	const [maxValue, setMaxValue] = useState(max);

	const minValueRef = useRef<HTMLInputElement>(null);
	const maxValueRef = useRef<HTMLInputElement>(null);

	const handleMinChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const value = Math.min(Number(event.target.value), maxValue - step);
		setMinValue(value);
	};

	const handleMaxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const value = Math.max(Number(event.target.value), minValue + step);
		setMaxValue(value);
	};

	const handleMouseUp = () => {
		onChange({ minValue, maxValue });
	};

	useEffect(() => {
		if (minValueRef.current && maxValueRef.current) {
			const minPercent = ((minValue - min) / (max - min)) * 100;
			const maxPercent = ((maxValue - min) / (max - min)) * 100;

			minValueRef.current.style.background = `linear-gradient(to right, #F5F5F5 ${minPercent}%, #E0E0E0 ${minPercent}%, #E0E0E0 ${maxPercent}%, #F5F5F5 ${maxPercent}%)`;
		}
	}, [minValue, maxValue, min, max]);

	return (
		<div className="double-slider">
			<input
				ref={minValueRef}
				type="range"
				min={min}
				max={max}
				step={step}
				value={minValue}
				onChange={handleMinChange}
				onMouseUp={handleMouseUp}
				onTouchEnd={handleMouseUp}
				className="slider-thumb slider-thumb-left"
			/>
			<input
				ref={maxValueRef}
				type="range"
				min={min}
				max={max}
				step={step}
				value={maxValue}
				onChange={handleMaxChange}
				onMouseUp={handleMouseUp}
				onTouchEnd={handleMouseUp}
				className="slider-thumb slider-thumb-right"
			/>
		</div>
	);
};

export default DoubleSlider;
