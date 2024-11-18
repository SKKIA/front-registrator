import {Typography} from "@/shared/ui/typography";

export default function WarningMessage({text}: { text: string }) {
	return (
		<div className={"text-yellow-800 bg-yellow-200 w-full border-yellow-800 border-2 rounded"}>
			<Typography>{text}</Typography>
		</div>
	)
}