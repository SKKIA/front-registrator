import {NEW_CHARTS_SITE} from "@/config/links";
import {CButton} from "@/shared/ui/button";
import Link from "next/link";

/**
 * The NewChartLinkButton component renders a button that links to the new chart page for a specific object.
 * It uses the CButton component styled as a link, and the URL is constructed by appending the object's ID to the base new charts site URL.
 *
 * @param object - The ID of the object for which the new chart page is linked.
 */
export function NewChartLinkButton({object}: { object: string }) {
	return (
		<Link href={NEW_CHARTS_SITE + "/" + object}>
			<CButton className={"w-[300px]"} variant="link">
				Перейти к новым графикам
			</CButton>
		</Link>
	);
}