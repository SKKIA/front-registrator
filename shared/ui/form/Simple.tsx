import {ReactNode} from "react";
import {Typography} from "@/shared/ui/typography";

export const ParamName = ({children}: { children: ReactNode }) =>
	<Typography className="font-semibold text-lg">{children} </Typography>

export const ParamRow = ({label, children}: { label: string, children: ReactNode }) =>
	<div className={`SimpleObjectEdit_${label} sm:inline-flex h-max w-max items-center gap-5 justify-end mt-3`}>
		<ParamName>{label}: </ParamName>
		{children}
	</div>

export const SimpleParamEditContainer = ({children}: { children: ReactNode }) =>
	<div className="SimpleParamEditContainer max-w-[600px] px-3 sm:px-0">{children}</div>