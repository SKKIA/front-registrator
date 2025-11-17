import React, {HTMLAttributes, useEffect, useState} from "react";
import Image from "next/image";

export interface ISelectOption {
	value: string;
	label: string;
	icon?: string;
	type?: string;
}

type ISelectInputProps = {
	options: ISelectOption[];
	initValue?: ISelectOption;
	onChange: (option: ISelectOption) => void;
	autoSetOnSelect?: boolean;
	autoCloseInSelect?: boolean;
} & Omit<HTMLAttributes<HTMLDivElement>, 'onChange'>;

/**
 * The SelectInput with options and an optional icon. It accepts an initial value, handles option changes, and can auto-select options.
 * @param options
 * @param initValue
 * @param onChange
 * @param autoSetOnSelect : boolean automatically changes value, false to disable
 * @param autoCloseInSelect : boolean automatically close menu when option changes
 * @param className
 * @param other
 * @constructor
 */
const SelectInput = ({
											 options,
											 initValue = options[0],
											 onChange,
											 autoSetOnSelect = true,
											 autoCloseInSelect = false,
											 className,
											 ...other
										 }: ISelectInputProps) => {
	const [selectIsOpen, setSelectIsOpen] = useState(false);
	const [value, setValue] = useState(initValue);

	useEffect(() => {
		if (!initValue) {
			return;
		}
		if (value?.value !== initValue.value || value?.label !== initValue.label) {
			setValue(initValue);
		}
	}, [initValue, value?.label, value?.value]);

	const handleSelect = (option: ISelectOption) => {
		if (autoSetOnSelect)
			setValue(option);
		if (autoCloseInSelect) {
			setSelectIsOpen(false);
		}
		onChange(option)
	};

	useEffect(() => {
		if (options.filter(t => t.value == value?.value && t.label == value?.label).length == 0) {
			handleSelect(options[0]);
		}
	}, [options]);

	return (
		<div className={className + " relative w-full"} {...other}>
			<div
				onClick={() => setSelectIsOpen(!selectIsOpen)}
				className="w-full min-h-8 h-max  bg-gray-50 rounded-lg border-solid border border-gray-300 cursor-pointer flex items-center hover:bg-gray-100 hover:border-gray-300"
			>
				<p
					className="flex items-center text-gray-900 h-max pl-2 w-full">
					{value.label}
				</p>
				<div className="flex p-2">
					<Image
						width={12}
						height={12}
						src="/icons/select_input_arrow.svg"
						alt="selectArrow"
					/>
				</div>
			</div>

			{selectIsOpen && (
				<div className="absolute mt-0.5 w-full">
					<div
						className="w-full max-h-[300px] overflow-auto border border-solid border-gray-300 py-0.5 absolute z-10 bg-gray-50 rounded-lg shadow-lg">
						{options.map((option: ISelectOption) => (
							<div
								key={option.value}
								onClick={() => handleSelect(option)}
								className="cursor-pointer hover:bg-gray-100 flex items-center py-1 px-2"
							>
								{option.icon && (
									<div className="w-5 h-5 mr-2 relative">
										<Image
											fill
											sizes="100%"
											src={option.icon}
											alt={option.label}
										/>
									</div>
								)}
								{option.label}
							</div>
						))}
					</div>
				</div>
			)}
		</div>
	);
};

export default SelectInput;