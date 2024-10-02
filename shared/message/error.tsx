import {Typography} from "@/shared/ui/typography";

export default function ErrorMessage({text}: { text: string }) {
	return (
		<div className={"text-red-800 bg-red-200 w-full border-red-400 border-2 rounded"}>
			<Typography>{text}</Typography>
		</div>
	)
}