import {STATISTICS_SITE} from "@/config/links";
import {encodePathSegment} from "@/api";
import {CButton} from "@/shared/ui/button";
import Link from "next/link";

/**
 * The StatisticsLinkButton component renders a button that links to the statistics page for a specific object.
 * It uses the CButton component styled as a link, and the URL is constructed by appending the object's ID to the base statistics site URL.
 *
 * @param object - The ID of the object for which the statistics page is linked.
 */
export function StatisticsLinkButton({object}: { object: string }) {
	const encodedObject = encodePathSegment(object);
	return (
		<Link href={STATISTICS_SITE + "/" + encodedObject}>
			<CButton className={"w-[300px]"} variant="link">
				Перейти к статистике
			</CButton>
		</Link>
	);
}