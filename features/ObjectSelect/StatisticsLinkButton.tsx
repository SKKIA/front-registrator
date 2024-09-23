import {STATISTICS_SITE} from "@/config/links";
import {CButton} from "@/shared/ui/button";
import Link from "next/link";

/**
 * The StatisticsLinkButton component renders a button that links to the statistics page for a specific object.
 * It uses the CButton component styled as a link, and the URL is constructed by appending the object's ID to the base statistics site URL.
 *
 * @param object - The ID of the object for which the statistics page is linked.
 */
export function StatisticsLinkButton({object}: { object: string }) {
	return (
		<Link href={STATISTICS_SITE + "/" + object}>
			<CButton className={"w-[270px]"} variant="link">
				Перейти к статистике
			</CButton>
		</Link>
	);
}