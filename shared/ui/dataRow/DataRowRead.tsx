import {Typography} from "@/shared/ui/typography";

export default function DataRowRead({label, value}: { label: string, value: string }) {
	return (
		<div className="DataRow flex h-8 items-center gap-1">
			<Typography size={'p'} bold>{label}:</Typography>
			<Typography size={'p'}>{value}</Typography>
		</div>
	)
}