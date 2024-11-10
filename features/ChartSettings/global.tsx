import {ISelectOption, TextInput} from "@/shared/ui/input";
import SelectInput from "@/shared/ui/input/Select";
import React, {useEffect, useState} from "react";
import Toggle from "@/shared/ui/input/Toggle";
import {IAutoupdate} from "@/types/ChartSettings/ChartSettings";


const Channels = (chCnt: number) => {
	let channels: ISelectOption[] = [];
	for (let i = 0; i < chCnt; i++) {
		channels.push({value: i.toString(), label: `${i + 1} канал`})
	}
	return channels;
}

export const ChannelsSelect = ({onChange, ChannelsCnt, chanelDefault}: {
	onChange: (option: number) => void,
	ChannelsCnt: number,
	chanelDefault?: number
}) => {

	const channels = Channels(ChannelsCnt);

	return (<div className={"w-[150px]"}>
			<SelectInput
				options={channels}
				onChange={o => onChange(parseInt(o.value))}
				autoCloseInSelect
				initValue={channels[chanelDefault || 0]}/>
		</div>
	)
}

export const IntervalsCategorySelect = ({onChange, intervalsCategoryOptions}: {
	onChange: (option: string) => void,
	intervalsCategoryOptions: ISelectOption[]
}) =>
	<div className={"w-[300px]"}>
		<SelectInput options={intervalsCategoryOptions} onChange={o => onChange(o.value)} autoCloseInSelect/>
	</div>

export const IntervalsSelect = ({onChange, intervalsOptions}: {
	onChange: (option: string) => void,
	intervalsOptions: ISelectOption[]
}) =>
	<div className={"w-[300px]"}>
		<SelectInput options={intervalsOptions} onChange={o => onChange(o.value)} autoCloseInSelect/>
	</div>

export const ShowIntervals = ({onChange, init}: {
	onChange: (from: number, to: number) => void,
	init: { form: number, to: number }
}) => {

	const [from, setFrom] = useState(init.form);
	const [to, setTo] = useState(init.to);

	useEffect(() => {
		onChange(from, to)
	}, [from, to])

	return (
		<div className={"ShowIntervals w-full px-10 flex flex-row gap-4 h-max items-center"}>
			Показать интервалы с
			<TextInput
				className="w-[60px] mt-0" type={"number"}
				defaultValue={from} onChange={e => setFrom(parseInt(e.target.value))}
			/>
			по
			<TextInput
				className="w-[60px] mt-0" type={"number"}
				defaultValue={to} onChange={e => setTo(parseInt(e.target.value))}
			/>
		</div>
	)
}

export const Autoupdate = ({autoupdate, setAutoupdate}: {
	autoupdate: IAutoupdate,
	setAutoupdate: (autoupdate: IAutoupdate) => void
}) => {
	const [value, setValue] = useState(autoupdate.timeout);
	const [timeoutToUpdate, setLastUpdateVal] = useState<NodeJS.Timeout>()

	const update = () =>
		setAutoupdate({...autoupdate, timeout: value})


	useEffect(
		() => {
			timeoutToUpdate && clearTimeout(timeoutToUpdate);
			setLastUpdateVal(setTimeout(update, 500))
		},
		[value]);

	return <div className={"Autoupdate w-full px-10 flex flex-row gap-4 h-max items-center"}>
		Автоматическое обновление
		<Toggle defaultState={true} onToggle={e => setAutoupdate({...autoupdate, autoupdate: e})}/>
		каждые
		<TextInput
			className="w-[60px] mt-0 minv" type={"number"} defaultValue={autoupdate.timeout}
			onChange={e => setValue(parseInt(e.target.value || "0"))}
		/>
		сек.
	</div>

}