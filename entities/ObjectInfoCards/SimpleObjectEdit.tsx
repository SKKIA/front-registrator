import {TextInput} from "@/shared/ui/input";
import React, {useEffect, useState} from "react";
import {ParamRow, SimpleParamEditContainer} from "@/shared/ui/form/Simple";

export type ISimpleObjectEditParams = {
	name: string;
	type: string;
	periodCollectDate: number; // seconds
	ratio: number;
	measurementUnit: string;
}

export type ISimpleObjectEditProps = {
	setValue: (e: ISimpleObjectEditParams) => void
} & ISimpleObjectEditParams


export function SimpleObjectEdit(
	{setValue, name, type, periodCollectDate, ratio, measurementUnit}: ISimpleObjectEditProps) {

	const [_name, setName] = useState(name);
	const [_type, setType] = useState(type);
	const [_period, setPeriod] = useState(periodCollectDate);
	const [_ratio, setRatio] = useState(ratio);
	const [_measurementUnit, setMeasurementUnit] = useState(measurementUnit);

	useEffect(() => {
		setValue({name: _name, type: _type, periodCollectDate: _period, ratio: _ratio, measurementUnit: _measurementUnit})
	}, [_name, _type, _period, _ratio, setValue, _measurementUnit]);

	return (
		<SimpleParamEditContainer>
			<ParamRow label={"Название"}>
				<TextInput className={"sm:w-[250px]"} value={_name}
									 onChange={e => setName(e.target.value)}/>
			</ParamRow>
			<ParamRow label={"Тип оборудования"}>
				<TextInput className={"sm:w-[250px]"} value={_type}
									 onChange={e => setType(e.target.value)}/>
			</ParamRow>
			<ParamRow label={"Периодичность сбора данных, сек"}>
				<TextInput className={"sm:w-[250px]"} value={_period}
									 onChange={e => setPeriod(parseInt(e.target.value))}/>
			</ParamRow>
			<ParamRow label={"Коэффициент"}>
				<TextInput className={"sm:w-[250px]"} value={_ratio}
									 onChange={e => setRatio(parseInt(e.target.value))}/>
			</ParamRow>
			<ParamRow label={"Единицы измерения"}>
				<TextInput className={"sm:w-[250px]"} value={_measurementUnit}
									 onChange={e => setMeasurementUnit(e.target.value)}/>
			</ParamRow>
		</SimpleParamEditContainer>
	);
}