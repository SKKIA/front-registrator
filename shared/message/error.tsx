import {Typography} from "@/shared/ui/typography";

export default function ErrorMessage(props: { text: string, "data-testid"?: string }) {
	return (
		<div className={"text-red-800 bg-red-200 w-full border-red-400 border-2 rounded"}>
			<Typography data-testid={props["data-testid"]}>{props.text}</Typography>
		</div>
	)
}