import {Typography} from "@/shared/ui/typography";

export default function SuccessMessage({text}: { text: string }) {
	return (
		<div className={"text-green-800 bg-green-50-200 w-full border-green-400 border-2 rounded"}>
			<Typography>{text}</Typography>
		</div>
	)
}