import React, {useState} from "react";

interface ToggleProps {
	defaultState?: boolean;
	onToggle?: (state: boolean) => void;
}

const Toggle: React.FC<ToggleProps> = ({defaultState = false, onToggle}) => {
	const [isOn, setIsOn] = useState(defaultState);

	const handleToggle = () => {
		const newState = !isOn;
		setIsOn(newState);
		if (onToggle) {
			onToggle(newState);
		}
	};

	return (
		<div
			className={`w-8 h-5 flex items-center rounded-full p-0.5 cursor-pointer transition-colors duration-300s border border-gray-300 ${
				isOn ? "bg-main" : "bg-white"
			}`}
			onClick={handleToggle}
		>
			<div
				className={`size-[14px] bg-white rounded-full border border-gray-300 transform transition-transform duration-300 ${
					isOn ? "translate-x-3" : "translate-x-0"
				}`}
			/>
		</div>
	);
};

export default Toggle;
